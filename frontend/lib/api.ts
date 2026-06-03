const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function generateScript(
  topic: string,
  format = "video",
  character = "default",
  reelCount = 4
) {
  const res = await fetch(`${BASE_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, format, character, reelCount }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to generate");
  }

  return res.json();
}