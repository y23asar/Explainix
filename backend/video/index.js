// backend/video/index.js
// Stack: Runway Gen-4.5 (text-to-video) + FFmpeg (loop + trim to 14s)

const RunwayML     = require("@runwayml/sdk");
const axios        = require("axios");
const fs           = require("fs");
const path         = require("path");
const { execSync } = require("child_process");

// Ensure FFmpeg is found
process.env.PATH = process.env.PATH + ";C:\\ffmpeg\\ffmpeg-8.1.1-essentials_build\\bin";

const runway = new RunwayML.default({ apiKey: process.env.RUNWAY_API_KEY });

const CHARACTER_PROMPTS = {
  shinchan:  "animated cartoon boy with black hair, white shirt and blue shorts, cheerful expression, talking and gesturing while explaining a concept, bright colorful classroom background, smooth 2D animation style",
  doraemon:  "animated blue round robot cartoon character, big expressive eyes, talking and gesturing while explaining a concept, colorful background, smooth 2D animation style",
  naruto:    "animated young ninja boy in orange outfit, spiky blonde hair, talking and gesturing enthusiastically while explaining a concept, colorful anime style background, smooth animation",
  batman:    "animated dark superhero in black costume and mask, talking and explaining with confident pose, animated cartoon style, dark city skyline background, smooth animation",
  pikachu:   "animated small yellow creature with round body, pointy ears, red cheeks, talking and gesturing while explaining a concept, bright colorful background, smooth 2D animation style",
  spongebob: "animated yellow square cartoon sea creature, big blue eyes, buck teeth, brown pants, talking and gesturing enthusiastically while explaining a concept, colorful underwater background, smooth animation",
  tom:       "animated grey cartoon cat, full body movement, explaining with hand gestures, classic 2D cartoon style, colorful background, smooth animation",
  mickey:    "animated black cartoon mouse with round ears, red shorts, white gloves, talking and gesturing while explaining a concept, colorful background, smooth 2D animation style",
  ironman:   "animated superhero in red and gold mechanical armor suit, talking and gesturing while explaining a concept, dynamic pose, animated cartoon style, smooth animation",
  spiderman: "animated superhero in red and blue suit with web pattern, talking and gesturing while explaining a concept, city background, cartoon style, smooth animation",
  goku:      "animated martial artist with spiky black hair, orange outfit, blue belt, talking and gesturing energetically while explaining a concept, anime style background, smooth animation",
  minion:    "animated small yellow oval shaped creature wearing denim overalls and goggles, talking and gesturing excitedly while explaining a concept, colorful background, smooth animation",
  simba:     "animated young lion cub with big expressive eyes, talking and gesturing while explaining a concept, colorful savanna background, smooth 2D animation style",
  olaf:      "animated friendly snowman with stick arms, carrot nose, talking and gesturing cheerfully while explaining a concept, snowy colorful background, smooth animation",
  default:   "animated friendly teacher cartoon character with warm smile, talking and gesturing clearly while explaining a concept, bright modern classroom background, smooth 2D animation style",
};

// ── Step 1: Generate video via Runway Gen-4.5 ─────────────────────────────────
async function generateRunwayVideo(character, sceneText) {
  if (!process.env.RUNWAY_API_KEY) throw new Error("RUNWAY_API_KEY missing in .env");

  const base = CHARACTER_PROMPTS[character?.toLowerCase()] || CHARACTER_PROMPTS.default;
  const sceneClean = (sceneText || "").slice(0, 60).replace(/[^\w\s,.-]/g, "");
  const prompt = `${base}, explaining about ${sceneClean}, educational animation, safe for all ages`;

  console.log(`[Runway] Generating video — character: ${character}`);
  console.log(`[Runway] Prompt: ${prompt.slice(0, 120)}...`);

  const task = await runway.textToVideo.create({
    model: "gen4.5",
    promptText: prompt,
    ratio:      "720:1280",
    duration:   5,
  });

  console.log(`[Runway] Task submitted: ${task.id}`);

  let result = task;
  while (result.status !== "SUCCEEDED" && result.status !== "FAILED") {
    await new Promise(r => setTimeout(r, 5000));
    result = await runway.tasks.retrieve(task.id);
    console.log(`[Runway] Status: ${result.status}`);
  }

  if (result.status === "FAILED") {
    throw new Error(`Runway task failed: ${result.failure || "unknown error"}`);
  }

  const videoUrl = result.output?.[0];
  if (!videoUrl) throw new Error(`Runway returned no video URL`);

  console.log(`[Runway] ✅ Video URL: ${videoUrl}`);
  return videoUrl;
}

// ── Step 2: Get audio duration via ffprobe ────────────────────────────────────
function getAudioDuration(audioPath) {
  try {
    const probe = execSync(
      `ffprobe -v error -show_entries format=duration -of csv=p=0 "${audioPath}"`,
      { stdio: "pipe" }
    ).toString().trim();
    return parseFloat(probe) || 0;
  } catch {
    return 0;
  }
}

// ── Step 3: Split voice audio into N equal chunks ─────────────────────────────
function splitAudio(audioPath, count, outDir) {
  const chunks = [];

  const totalDuration = getAudioDuration(audioPath) || 14 * count;
  const chunkDuration = totalDuration / count;

  console.log(`[Audio] Total duration: ${totalDuration.toFixed(2)}s | Each chunk: ${chunkDuration.toFixed(2)}s`);

  for (let i = 0; i < count; i++) {
    const out = path.join(outDir, `chunk_${Date.now()}_${i}.mp3`);
    const start = i * chunkDuration;

    execSync([
      "ffmpeg -y",
      `-i "${audioPath}"`,
      `-ss ${start.toFixed(3)}`,
      `-t ${chunkDuration.toFixed(3)}`,
      "-acodec libmp3lame",
      `-af "apad=pad_dur=${Math.ceil(chunkDuration)}"`,
      `"${out}"`,
    ].join(" "), { stdio: "pipe" });

    chunks.push(out);
    console.log(`[Audio] ✅ Chunk ${i + 1}/${count} saved`);
  }

  return chunks;
}

// ── Step 4: Download + loop 5s clip + merge audio = exactly 14s reel ──────────
async function trimTo14s(inputUrl, audioChunkPath, outputPath) {
  const tmpVideo = outputPath.replace(".mp4", "_raw.mp4");

  const res = await axios({ url: inputUrl, responseType: "arraybuffer" });
  fs.writeFileSync(tmpVideo, Buffer.from(res.data));

  // Get chunk duration to match video length exactly
  const chunkDuration = getAudioDuration(audioChunkPath) || 14;

  const cmd = [
    "ffmpeg -y",
    `-stream_loop -1 -i "${tmpVideo}"`,
    `-i "${audioChunkPath}"`,
    `-t ${chunkDuration.toFixed(3)}`,
    "-c:v libx264 -c:a aac -ar 44100",
    "-shortest",
    `"${outputPath}"`,
  ].join(" ");

  execSync(cmd, { stdio: "pipe" });
  fs.unlinkSync(tmpVideo);
  console.log(`[FFmpeg] ✅ Reel saved: ${path.basename(outputPath)}`);
}

// ── Main Export ───────────────────────────────────────────────────────────────
async function generateVideo(scenes, audioUrl, voiceScript, count = 4, character = "default") {
  const reelCount = count === 8 ? 8 : 4;

  const videoDir = path.join(__dirname, "../public/video");
  const audioDir = path.join(__dirname, "../public/audio");
  if (!fs.existsSync(videoDir)) fs.mkdirSync(videoDir, { recursive: true });
  if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });

  const audioFile = audioUrl.split("/audio/")[1];
  const audioPath = path.join(audioDir, audioFile);

  if (!fs.existsSync(audioPath)) throw new Error(`Audio file not found: ${audioPath}`);

  // Distribute scenes evenly — each reel gets its own scene content
  const scripts = Array.from({ length: reelCount }, (_, i) => {
    if (scenes && scenes[i] && scenes[i].content) {
      return scenes[i].content;
    }
    // fallback: split voiceScript evenly if scenes run out
    const sentences = voiceScript.split(/(?<=[.!?])\s+/).filter(Boolean);
    const size = Math.ceil(sentences.length / reelCount);
    return sentences.slice(i * size, (i + 1) * size).join(" ") || voiceScript;
  });

  console.log(`[Video] Splitting audio into ${reelCount} equal chunks...`);
  const chunks = splitAudio(audioPath, reelCount, audioDir);

  console.log(`[Video] Character: ${character} | Reels: ${reelCount} | 14s each`);

  const videoUrls = [];

  for (let i = 0; i < reelCount; i++) {
    console.log(`\n━━━ Reel ${i + 1}/${reelCount} ━━━`);
    console.log(`[Video] Scene content: "${scripts[i]?.slice(0, 60)}..."`);

    const rawUrl = await generateRunwayVideo(character, scripts[i]);

    const ts  = Date.now();
    const out = path.join(videoDir, `reel_${character}_${ts}_${i}.mp4`);
    await trimTo14s(rawUrl, chunks[i], out);

    const publicUrl = `http://localhost:${process.env.PORT || 5000}/video/reel_${character}_${ts}_${i}.mp4`;
    videoUrls.push(publicUrl);
    console.log(`[Video] ✅ Reel ${i + 1}/${reelCount} done: ${publicUrl}`);
  }

  console.log(`\n🎬 All ${reelCount} reels complete!`);
  return { videoUrls };
}

module.exports = { generateVideo };