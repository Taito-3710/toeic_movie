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

const TOPIC_GAP_SECONDS = 1.5;

const narrationDataPath = path.join(projectRoot, "src", "narrationData.ts");
const audioDir = path.join(projectRoot, "public", "audio");
const tempDir = path.join(audioDir, "_temp_topic_wav");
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

const concatWavsToMp3 = async (wavPaths, outputMp3Path) => {
  const concatListPath = path.join(tempDir, "topic-list.txt");
  const concatWavPath = path.join(tempDir, "topic-combined.wav");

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

const readTopicNarrationLines = () => {
  const narrationFile = fs.readFileSync(narrationDataPath, "utf-8");

  const match = narrationFile.match(
    /export\s+const\s+topicNarrationLines\s*=\s*\[([\s\S]*?)\]\s*as\s+const/
  );

  if (!match) {
    throw new Error("topicNarrationLines not found.");
  }

  return [...match[1].matchAll(/"((?:\\.|[^"\\])*)"/g)].map((item) => {
    return normalizeTextForTts(JSON.parse(`"${item[1]}"`));
  });
};

const updateAudioDurations = (durationSeconds) => {
  const audioSrc = "audio/narration-topic.mp3";

  if (!fs.existsSync(audioDurationsPath)) {
    const content = `export const audioDurations = {
  "${audioSrc}": ${durationSeconds}
} as const;

export type AudioSrc = keyof typeof audioDurations;
`;

    fs.writeFileSync(audioDurationsPath, content, "utf-8");
    return;
  }

  let content = fs.readFileSync(audioDurationsPath, "utf-8");

  const lineRegex = /"audio\/narration-topic\.mp3":\s*[0-9.]+/;

  if (lineRegex.test(content)) {
    content = content.replace(
      lineRegex,
      `"${audioSrc}": ${durationSeconds}`
    );
  } else {
    content = content.replace(
      /export const audioDurations = \{/,
      `export const audioDurations = {\n  "${audioSrc}": ${durationSeconds},`
    );
  }

  fs.writeFileSync(audioDurationsPath, content, "utf-8");
};

const topicNarrationLines = readTopicNarrationLines();

if (topicNarrationLines.length === 0) {
  throw new Error("No topic narration lines found.");
}

console.log(`Found ${topicNarrationLines.length} topic narration lines.`);
console.log(`Topic gap seconds: ${TOPIC_GAP_SECONDS}`);
console.log("Narrator model: en_US-lessac-medium");

const gapWavPath = path.join(tempDir, `gap-topic-${TOPIC_GAP_SECONDS}.wav`);
await createGapWav(gapWavPath, TOPIC_GAP_SECONDS);

const topicWavs = [];

for (let i = 0; i < topicNarrationLines.length; i++) {
  const fileNumber = String(i + 1).padStart(2, "0");

  const rawWavPath = path.join(tempDir, `raw-topic-${fileNumber}.wav`);
  const normalizedWavPath = path.join(tempDir, `topic-${fileNumber}.wav`);

  console.log(`${fileNumber}: ${topicNarrationLines[i]}`);

  await generateWavWithPiper(
    topicNarrationLines[i],
    narratorModel,
    rawWavPath
  );

  await normalizeWav(rawWavPath, normalizedWavPath);

  topicWavs.push(normalizedWavPath);

  if (i !== topicNarrationLines.length - 1) {
    topicWavs.push(gapWavPath);
  }
}

const topicMp3Path = path.join(audioDir, "narration-topic.mp3");

console.log("Creating narration-topic.mp3...");

await concatWavsToMp3(topicWavs, topicMp3Path);

const durationSeconds = Number(
  (await getAudioDurationSeconds(topicMp3Path)).toFixed(3)
);

updateAudioDurations(durationSeconds);

fs.rmSync(tempDir, { recursive: true, force: true });

console.log("Done.");
console.log("- public/audio/narration-topic.mp3");
console.log(`- audio/narration-topic.mp3: ${durationSeconds}s`);
console.log("- src/audioDurations.ts updated");