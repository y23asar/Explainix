// prompts.js
// This file builds the instruction we send to GPT-4o
// Think of it as filling out a form before sending it to GPT-4o

function buildScriptPrompt(topic, format) {
  return `
You are an educational content creator.
Generate a structured explanation script for the topic below.

Topic: "${topic}"
Format: ${format}

Return a JSON object with this exact structure:
{
  "title": "A catchy title",
  "topic": "${topic}",
  "format": "${format}",
  "scenes": [
    { "scene": 1, "type": "Hook",        "content": "Grab attention with a surprising fact or question" },
    { "scene": 2, "type": "Explanation", "content": "Clear and simple explanation" },
    { "scene": 3, "type": "Example",     "content": "A real-world relatable example" },
    { "scene": 4, "type": "Conclusion",  "content": "Key takeaway" }
  ],
  "voiceScript": "All scenes combined into one flowing paragraph for narration"
}

Rules:
- Simple language for students
- Each scene: 2 to 3 sentences
- Return only valid JSON, no extra text
  `;
}

module.exports = { buildScriptPrompt };
