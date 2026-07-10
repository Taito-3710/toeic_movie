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

// シャドーイング①②の文ごとの間隔
const SHADOWING_GAP_SECONDS = 1.5;

const subtitleDataPath = path.join(projectRoot, "src", "subtitleTemplateData.ts");
const audioDir = path.join(projectRoot, "public", "audio");
const tempDir = path.join(audioDir, "_temp_wav");
const audioDurationsPath = path.join(projectRoot, "src", "audioDurations.ts");

const takaModel = path.join(projectRoot, "models", "en_US-danny-low.onnx");
const yoshiModel = path.join(projectRoot, "models", "en_US-ryan-medium.onnx");

fs.mkdirSync(audioDir, { recursive: true });
fs.mkdirSync(tempDir, { recursive: true });

const checkFile = (filePath, label) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`${label} not found: ${filePath}`);
  }
};

checkFile(PIPER_COMMAND, "piper.exe");
checkFile(subtitleDataPath, "subtitleTemplateData.ts");
checkFile(takaModel, "TAKA model");
checkFile(yoshiModel, "YOSHI model");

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
    [
      "--model",
      modelPath,
      "--output_file",
      outputWavPath,
    ],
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

// 以前作った余分な音声が残っていたら削除
const extraAudioFiles = [
  "narration-topic.mp3",
  "narration-q1.mp3",
  "narration-q2.mp3",
];

for (const fileName of extraAudioFiles) {
  const filePath = path.join(audioDir, fileName);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

const subtitleFile = fs.readFileSync(subtitleDataPath, "utf-8");

const blockRegex =
  /\{[\s\S]*?speaker:\s*"(?<speaker>TAKA|YOSHI)"[\s\S]*?english:\s*"(?<english>(?:\\.|[^"\\])*)"[\s\S]*?\}/g;

const lines = [];

for (const match of subtitleFile.matchAll(blockRegex)) {
  const speaker = match.groups.speaker;
  const englishRaw = match.groups.english;
  const english = JSON.parse(`"${englishRaw}"`);

  lines.push({
    speaker,
    english: normalizeTextForTts(english),
  });
}

if (lines.length === 0) {
  throw new Error("No subtitle lines found.");
}

const audioDurations = {};

console.log(`Found ${lines.length} subtitle lines.`);
console.log(`Shadowing gap seconds: ${SHADOWING_GAP_SECONDS}`);
console.log("TAKA model: en_US-danny-low");
console.log("YOSHI model: en_US-ryan-medium");

const shadowingGapWavPath = path.join(
  tempDir,
  `gap-shadowing-${SHADOWING_GAP_SECONDS}.wav`
);

await createGapWav(shadowingGapWavPath, SHADOWING_GAP_SECONDS);

// 1. 英語字幕・英日字幕用の文ごとの音声
// public/audio/en-01.mp3 ～ en-14.mp3 を生成
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const fileNumber = String(i + 1).padStart(2, "0");

  const rawWavPath = path.join(tempDir, `raw-en-${fileNumber}.wav`);
  const normalizedWavPath = path.join(tempDir, `en-${fileNumber}.wav`);
  const outputMp3Path = path.join(audioDir, `en-${fileNumber}.mp3`);

  const audioSrc = `audio/en-${fileNumber}.mp3`;
  const modelPath = line.speaker === "TAKA" ? takaModel : yoshiModel;

  console.log(`${fileNumber}: ${line.speaker} - ${line.english}`);

  await generateWavWithPiper(line.english, modelPath, rawWavPath);
  await normalizeWav(rawWavPath, normalizedWavPath);
  await convertWavToMp3(normalizedWavPath, outputMp3Path);

  const durationSeconds = await getAudioDurationSeconds(outputMp3Path);
  audioDurations[audioSrc] = Number(durationSeconds.toFixed(3));
}

// 2. シャドーイング①②共通音声
// public/audio/shadowing-english.mp3 を生成
const shadowingWavs = [];

for (let i = 0; i < lines.length; i++) {
  const fileNumber = String(i + 1).padStart(2, "0");
  const wavPath = path.join(tempDir, `en-${fileNumber}.wav`);

  shadowingWavs.push(wavPath);

  if (i !== lines.length - 1) {
    shadowingWavs.push(shadowingGapWavPath);
  }
}

const shadowingMp3Path = path.join(audioDir, "shadowing-english.mp3");

console.log("Creating shadowing-english.mp3...");
await concatWavsToMp3(
  shadowingWavs,
  shadowingMp3Path,
  "shadowing-english"
);

audioDurations["audio/shadowing-english.mp3"] = Number(
  (await getAudioDurationSeconds(shadowingMp3Path)).toFixed(3)
);

// 3. audioDurations.ts はRemotion側で必要なので更新する
const durationFileContent = `export const audioDurations = ${JSON.stringify(
  audioDurations,
  null,
  2
)} as const;

export type AudioSrc = keyof typeof audioDurations;
`;

fs.writeFileSync(audioDurationsPath, durationFileContent, "utf-8");

// 作業用wavを削除
fs.rmSync(tempDir, { recursive: true, force: true });

console.log("Done.");
console.log("Output audio files:");
console.log("- public/audio/en-01.mp3 ... public/audio/en-14.mp3");
console.log("- public/audio/shadowing-english.mp3");
console.log("- src/audioDurations.ts updated");
console.log("- temporary wav files removed");