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
        content: "You are an expert educational content creator. Always respond with valid JSON only. Never truncate your response — always complete the full JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 4000,
  });

  const raw = response.choices[0].message.content;
  const script = JSON.parse(raw);

  return script;
}

module.exports = { generateScript };