// backend/voice/index.js
// Uses OpenAI TTS with character-matched voices
// Voices: alloy | echo | fable | onyx | nova | shimmer

const OpenAI = require("openai");
const fs     = require("fs");
const path   = require("path");

const openai    = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const AUDIO_DIR = path.join(__dirname, "../public/audio");

// ── Character → Voice mapping ─────────────────────────────────────────────────
// OpenAI TTS voices:
// onyx   → deep serious male
// echo   → energetic young male
// fable  → playful friendly (works great for cartoon characters)
// alloy  → warm neutral male
// nova   → friendly female narrator
// shimmer→ soft high-pitched (cute characters)

const CHARACTER_VOICES = {
  // Deep serious male
  batman:    "onyx",
  ironman:   "onyx",
  goku:      "onyx",

  // Energetic young male
  naruto:    "echo",
  spiderman: "echo",

  // Playful friendly
  shinchan:  "fable",
  spongebob: "fable",
  mickey:    "fable",
  minion:    "fable",
  olaf:      "fable",

  // Warm neutral
  doraemon:  "alloy",
  tom:       "alloy",
  simba:     "alloy",

  // High cute voice
  pikachu:   "shimmer",

  // Default narrator
  default:   "nova",
};

// ── Voice speed per character ─────────────────────────────────────────────────
// Energetic characters speak faster, calm ones slower
const CHARACTER_SPEED = {
  naruto:    1.15,   // fast and energetic
  goku:      1.1,    // energetic
  shinchan:  1.1,    // playful fast
  spongebob: 1.1,    // excited
  minion:    1.2,    // very fast excited
  batman:    0.9,    // slow serious
  ironman:   0.95,   // confident
  default:   1.0,    // normal
};

function getVoiceForCharacter(character) {
  const key = (character || "default").toLowerCase().trim();
  return CHARACTER_VOICES[key] || CHARACTER_VOICES.default;
}

function getSpeedForCharacter(character) {
  const key = (character || "default").toLowerCase().trim();
  return CHARACTER_SPEED[key] || CHARACTER_SPEED.default;
}

// ── Main Export ───────────────────────────────────────────────────────────────
/**
 * generateVoice(voiceScript, character)
 * Returns: { audioUrl: string }
 */
async function generateVoice(voiceScript, character = "default") {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not set in .env");
  }

  if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
  }

  const voice    = getVoiceForCharacter(character);
  const speed    = getSpeedForCharacter(character);
  const fileName = `voice_${Date.now()}.mp3`;
  const filePath = path.join(AUDIO_DIR, fileName);

  console.log(`[Voice] Character: ${character} → Voice: ${voice} | Speed: ${speed}`);
  console.log(`[Voice] Generating audio via OpenAI TTS...`);

  const response = await openai.audio.speech.create({
    model: "tts-1",   // use "tts-1-hd" for higher quality
    voice,
    input: voiceScript,
    speed,
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(filePath, buffer);

  console.log(`[Voice] Audio saved: ${fileName}`);

  return {
    audioUrl: `http://localhost:${process.env.PORT || 5000}/audio/${fileName}`,
  };
}

module.exports = { generateVoice };