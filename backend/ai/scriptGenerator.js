// scriptGenerator.js
// This file talks to GPT-4o and gets back the structured script
// It uses the prompt built by prompts.js and sends it to GPT-4o

const OpenAI = require("openai");
const { buildScriptPrompt } = require("./prompts");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateScript(topic, format = "video", difficultyLevel = "intermediate") {
  const prompt = buildScriptPrompt(topic, format, difficultyLevel);

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: "You are an educational content creator. Always respond with valid JSON only.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const raw = response.choices[0].message.content;
  const script = JSON.parse(raw);

  return script;
}

module.exports = { generateScript };
