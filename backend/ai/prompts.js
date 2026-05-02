// Complexity instructions injected into the GPT-4o prompt based on the user's
// current adaptive difficulty level (Feature 3).
const DIFFICULTY_INSTRUCTIONS = {
  simplified: `
Complexity level: SIMPLIFIED
- Use very simple vocabulary (Grade 5–6 reading level)
- Write short sentences, maximum 12 words each
- Avoid all technical jargon — use plain everyday language
- Include a relatable real-life analogy in the Example scene
- The Hook should be a simple "Did you know?" question`,

  intermediate: `
Complexity level: INTERMEDIATE
- Use clear language suitable for high school students
- Balance simple terms with appropriate domain vocabulary
- Each scene: 2 to 3 sentences
- Include one real-world application in the Example scene`,

  advanced: `
Complexity level: ADVANCED
- Use precise academic and technical vocabulary without over-explaining
- Include nuance, edge cases, or counterintuitive facts
- The Explanation scene must cover the mechanism, not just the definition
- The Conclusion should pose a follow-up research question
- Assume the student has foundational knowledge of the subject area`,
};

function buildScriptPrompt(topic, format, difficultyLevel = "intermediate") {
  const difficultyBlock = DIFFICULTY_INSTRUCTIONS[difficultyLevel] || DIFFICULTY_INSTRUCTIONS.intermediate;

  return `
You are an educational content creator.
Generate a structured explanation script for the topic below.

Topic: "${topic}"
Format: ${format}
${difficultyBlock}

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
- Apply the complexity level above strictly
- Return only valid JSON, no extra text
  `;
}

module.exports = { buildScriptPrompt };
