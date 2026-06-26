import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const projectRoot = process.cwd();

const PIPER_COMMAND = path.join(
  projectRoot,
  ".venv-piper",
  "Scripts",
  "piper.exe"
);

const FFMPEG_COMMAND = "ffmpeg";
const FFPROBE_COMMAND = "ffprobe";

const QUIZ_GAP_SECONDS = 1.5;

const narrationDataPath = path.join(projectRoot, "src", "narrationData.ts");
const audioDir = path.join(projectRoot, "public", "audio");
const tempDir = path.join(audioDir, "_temp_quiz_wav");
const audioDurationsPath = path.join(projectRoot, "src", "audioDurations.ts");

const narratorModel = path.join(
  projectRoot,
  "models",
  "en_US-lessac-medium.onnx"
);

fs.mkdirSync(audioDir, { recursive: true });
fs.mkdirSync(tempDir, { recursive: true });

const checkFile = (filePath, label) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`${label} not found: ${filePath}`);
  }
};

checkFile(PIPER_COMMAND, "piper.exe");
checkFile(narrationDataPath, "narrationData.ts");
checkFile(narratorModel, "Narrator model");

const runCommand = (command, args, inputText = null) => {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: ["pipe", "inherit", "inherit"],
      shell: false,
    });

    if (inputText !== null) {
      child.stdin.write(inputText);
    }

    child.stdin.end();

    child.on("error", reject);

    child.on("close", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${command} failed with code ${code}`));
      }
    });
  });
};

const getCommandOutput = (command, args) => {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: ["ignore", "pipe", "inherit"],
      shell: false,
    });

    let output = "";

    child.stdout.on("data", (data) => {
      output += data.toString();
    });

    child.on("error", reject);

    child.on("close", (code) => {
      if (code === 0) {
        resolve(output.trim());
      } else {
        reject(new Error(`${command} failed with code ${code}`));
      }
    });
  });
};

const normalizeTextForTts = (text) => {
  return text
    .replaceAll("’", "'")
    .replaceAll("‘", "'")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("…", "...")
    .replaceAll("—", "-");
};

const escapeForConcatFile = (filePath) => {
  return filePath.replaceAll("\\", "/").replaceAll("'", "'\\''");
};

const generateWavWithPiper = async (text, modelPath, outputWavPath) => {
  await runCommand(
    PIPER_COMMAND,
    ["--model", modelPath, "--output_file", outputWavPath],
    normalizeTextForTts(text)
  );
};

const normalizeWav = async (inputWavPath, outputWavPath) => {
  await runCommand(FFMPEG_COMMAND, [
    "-y",
    "-i",
    inputWavPath,
    "-ar",
    "44100",
    "-ac",
    "1",
    "-c:a",
    "pcm_s16le",
    outputWavPath,
  ]);
};

const convertWavToMp3 = async (inputWavPath, outputMp3Path) => {
  await runCommand(FFMPEG_COMMAND, [
    "-y",
    "-i",
    inputWavPath,
    "-ar",
    "44100",
    "-ac",
    "1",
    "-b:a",
    "192k",
    outputMp3Path,
  ]);
};

const getAudioDurationSeconds = async (audioPath) => {
  const output = await getCommandOutput(FFPROBE_COMMAND, [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    audioPath,
  ]);

  const seconds = Number(output);

  if (!Number.isFinite(seconds)) {
    throw new Error(`Could not get duration: ${audioPath}`);
  }

  return seconds;
};

const createGapWav = async (outputWavPath, seconds) => {
  await runCommand(FFMPEG_COMMAND, [
    "-y",
    "-f",
    "lavfi",
    "-i",
    "anullsrc=r=44100:cl=mono",
    "-t",
    String(seconds),
    "-c:a",
    "pcm_s16le",
    outputWavPath,
  ]);
};

const concatWavsToMp3 = async (wavPaths, outputMp3Path, listName) => {
  const concatListPath = path.join(tempDir, `${listName}.txt`);
  const concatWavPath = path.join(tempDir, `${listName}-combined.wav`);

  const concatLines = wavPaths.map((wavPath) => {
    return `file '${escapeForConcatFile(wavPath)}'`;
  });

  fs.writeFileSync(concatListPath, concatLines.join("\n"), "utf-8");

  await runCommand(FFMPEG_COMMAND, [
    "-y",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    concatListPath,
    "-ar",
    "44100",
    "-ac",
    "1",
    "-c:a",
    "pcm_s16le",
    concatWavPath,
  ]);

  await convertWavToMp3(concatWavPath, outputMp3Path);
};

const splitIntoSentences = (text) => {
  const normalized = normalizeTextForTts(text);

  const parts =
    normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((part) => {
      return part.trim();
    }) ?? [];

  return parts.filter(Boolean);
};

const readQuizNarrations = () => {
  const narrationFile = fs.readFileSync(narrationDataPath, "utf-8");

  const quizObjectRegex =
    /\{[\s\S]*?questionNumber:\s*(?<questionNumber>\d+)[\s\S]*?audioSrc:\s*"(?<audioSrc>(?:\\.|[^"\\])*)"[\s\S]*?text:\s*"(?<text>(?:\\.|[^"\\])*)"[\s\S]*?\}/g;

  const quizzes = [];

  for (const match of narrationFile.matchAll(quizObjectRegex)) {
    quizzes.push({
      questionNumber: Number(match.groups.questionNumber),
      audioSrc: JSON.parse(`"${match.groups.audioSrc}"`),
      text: normalizeTextForTts(JSON.parse(`"${match.groups.text}"`)),
    });
  }

  return quizzes;
};

const updateAudioDurations = (updates) => {
  const durations = {};

  if (fs.existsSync(audioDurationsPath)) {
    const current = fs.readFileSync(audioDurationsPath, "utf-8");

    for (const match of current.matchAll(/"([^"]+)":\s*([0-9.]+)/g)) {
      durations[match[1]] = Number(match[2]);
    }
  }

  for (const [audioSrc, duration] of Object.entries(updates)) {
    durations[audioSrc] = duration;
  }

  const sortedEntries = Object.entries(durations).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  const lines = [];
  lines.push("export const audioDurations = {");

  for (const [audioSrc, duration] of sortedEntries) {
    lines.push(`  "${audioSrc}": ${duration},`);
  }

  lines.push("} as const;");
  lines.push("");
  lines.push("export type AudioSrc = keyof typeof audioDurations;");

  fs.writeFileSync(audioDurationsPath, lines.join("\n"), "utf-8");
};

const quizzes = readQuizNarrations();

if (quizzes.length === 0) {
  throw new Error("quizNarrationData not found.");
}

console.log(`Found ${quizzes.length} quiz narrations.`);
console.log(`Quiz gap seconds: ${QUIZ_GAP_SECONDS}`);
console.log("Narrator model: en_US-lessac-medium");

const gapWavPath = path.join(tempDir, `gap-quiz-${QUIZ_GAP_SECONDS}.wav`);
await createGapWav(gapWavPath, QUIZ_GAP_SECONDS);

const durationUpdates = {};

for (const quiz of quizzes) {
  const sentences = splitIntoSentences(quiz.text);

  if (sentences.length === 0) {
    throw new Error(`No text found for Question ${quiz.questionNumber}.`);
  }

  console.log(`Question ${quiz.questionNumber}`);
  console.log(sentences);

  const sentenceWavs = [];

  for (let i = 0; i < sentences.length; i++) {
    const sentenceNumber = String(i + 1).padStart(2, "0");

    const rawWavPath = path.join(
      tempDir,
      `raw-q${quiz.questionNumber}-${sentenceNumber}.wav`
    );

    const normalizedWavPath = path.join(
      tempDir,
      `q${quiz.questionNumber}-${sentenceNumber}.wav`
    );

    await generateWavWithPiper(sentences[i], narratorModel, rawWavPath);
    await normalizeWav(rawWavPath, normalizedWavPath);

    sentenceWavs.push(normalizedWavPath);
  }

  const oneRoundWavs = [];

  for (let i = 0; i < sentenceWavs.length; i++) {
    oneRoundWavs.push(sentenceWavs[i]);

    if (i !== sentenceWavs.length - 1) {
      oneRoundWavs.push(gapWavPath);
    }
  }

  const finalWavs = [
    ...oneRoundWavs,
    gapWavPath,
    ...oneRoundWavs,
  ];

  const outputMp3Path = path.join(
    projectRoot,
    "public",
    quiz.audioSrc.replaceAll("/", path.sep)
  );

  console.log(`Creating ${quiz.audioSrc}...`);

  await concatWavsToMp3(
    finalWavs,
    outputMp3Path,
    `quiz-q${quiz.questionNumber}`
  );

  const durationSeconds = Number(
    (await getAudioDurationSeconds(outputMp3Path)).toFixed(3)
  );

  durationUpdates[quiz.audioSrc] = durationSeconds;
}

updateAudioDurations(durationUpdates);

fs.rmSync(tempDir, { recursive: true, force: true });

console.log("Done.");
console.log("- public/audio/narration-q1.mp3");
console.log("- public/audio/narration-q2.mp3");
console.log("- src/audioDurations.ts updated");