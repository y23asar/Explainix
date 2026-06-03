const DIFFICULTY_INSTRUCTIONS = {
  simplified: `
Complexity level: SIMPLIFIED
- Use very simple vocabulary (Grade 5–6 reading level)
- Write short sentences, maximum 10 words each
- Avoid all technical jargon — use plain everyday language
- Each scene: exactly 2 short sentences. Fits in 14 seconds when spoken aloud`,

  intermediate: `
Complexity level: INTERMEDIATE
- Use clear language suitable for high school students
- Each scene: exactly 2-3 short sentences. Fits in 14 seconds when spoken aloud`,

  advanced: `
Complexity level: ADVANCED
- Use precise academic and technical vocabulary
- Each scene: exactly 2-3 punchy sentences. Fits in 14 seconds when spoken aloud`,
};

function buildScriptPrompt(topic, format, difficultyLevel = "intermediate") {
  const difficultyBlock =
    DIFFICULTY_INSTRUCTIONS[difficultyLevel] || DIFFICULTY_INSTRUCTIONS.intermediate;

  return `
You are an expert educational short-form video script writer for TikTok and Instagram Reels.
Generate a crisp, punchy script. Each scene = exactly one reel = exactly 14 seconds of spoken content.
Every scene MUST have enough content to fill 14 seconds — not too short, not too long.

Topic: "${topic}"
Format: ${format}
${difficultyBlock}

CRITICAL RULE: Each scene "content" must be 2-3 complete sentences that together take exactly 14 seconds to speak at normal pace. Never write only 1 sentence. Never write more than 3 sentences.

Return a JSON object with this exact structure:
{
  "title": "A catchy engaging title under 8 words",
  "topic": "${topic}",
  "format": "${format}",
  "scenes": [
    {
      "scene": 1,
      "type": "Hook",
      "content": "Write exactly 2-3 sentences here. This must take 14 seconds to speak. Make it punchy and attention-grabbing.",
      "visualDescription": "One sentence describing the visual for video generation.",
      "duration": 14
    },
    {
      "scene": 2,
      "type": "Background",
      "content": "Write exactly 2-3 sentences here. This must take 14 seconds to speak. Give essential historical context.",
      "visualDescription": "One sentence describing the visual for video generation.",
      "duration": 14
    },
    {
      "scene": 3,
      "type": "CoreExplanation",
      "content": "Write exactly 2-3 sentences here. This must take 14 seconds to speak. Explain the core mechanism clearly.",
      "visualDescription": "One sentence describing the visual for video generation.",
      "duration": 14
    },
    {
      "scene": 4,
      "type": "RealWorldExample",
      "content": "Write exactly 2-3 sentences here. This must take 14 seconds to speak. Give a concrete relatable example.",
      "visualDescription": "One sentence describing the visual for video generation.",
      "duration": 14
    },
    {
      "scene": 5,
      "type": "DeepDive",
      "content": "Write exactly 2-3 sentences here. This must take 14 seconds to speak. Share a surprising fact or insight.",
      "visualDescription": "One sentence describing the visual for video generation.",
      "duration": 14
    },
    {
      "scene": 6,
      "type": "Conclusion",
      "content": "Write exactly 2-3 sentences here. This must take 14 seconds to speak. Give a strong memorable takeaway.",
      "visualDescription": "One sentence describing the visual for video generation.",
      "duration": 14
    }
  ],
  "voiceScript": "All 6 scenes combined into one flowing narration. Must be between 150-200 words. TikTok documentary style — fast, engaging, no filler.",
  "videoPrompts": [
    "AI video prompt for reel 1 (scene 1). One sentence: visual style, setting, colors, movement.",
    "AI video prompt for reel 2 (scene 2). One sentence: visual style, setting, colors, movement.",
    "AI video prompt for reel 3 (scene 3). One sentence: visual style, setting, colors, movement.",
    "AI video prompt for reel 4 (scene 4). One sentence: visual style, setting, colors, movement."
  ],
  "keyFacts": [
    "Surprising fact 1 — one short sentence",
    "Surprising fact 2 — one short sentence",
    "Surprising fact 3 — one short sentence",
    "Surprising fact 4 — one short sentence",
    "Surprising fact 5 — one short sentence"
  ],
  "quizQuestions": [
    {
      "question": "Short question based on the content",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct": 0,
      "explanation": "One sentence explaining why this is correct"
    },
    {
      "question": "Short question based on the content",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct": 1,
      "explanation": "One sentence explaining why this is correct"
    },
    {
      "question": "Short question based on the content",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct": 2,
      "explanation": "One sentence explaining why this is correct"
    },
    {
      "question": "Short question based on the content",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct": 3,
      "explanation": "One sentence explaining why this is correct"
    },
    {
      "question": "Short question based on the content",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct": 0,
      "explanation": "One sentence explaining why this is correct"
    },
    {
      "question": "Short question based on the content",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct": 1,
      "explanation": "One sentence explaining why this is correct"
    }
  ]
}

Rules:
- EVERY scene content must be exactly 2-3 sentences — never 1 sentence, never more than 3
- Each scene must fill exactly 14 seconds of spoken audio — write enough words for that
- voiceScript is scenes 1-6 combined, 150-200 words total
- keyFacts must have exactly 5 items
- quizQuestions must have exactly 6 items
- Return only valid JSON, no extra text, no markdown
  `;
}

module.exports = { buildScriptPrompt };