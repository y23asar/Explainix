// test.js
// This file is used to test the AI script generator module
// Run this file to check if GPT-4o is returning the correct output
// Command to run: node test.js

require("dotenv").config();
const { generateScript } = require("./ai");

async function runTest() {
  console.log("Testing Script Generator...");
  console.log("Topic: black holes");
  console.log("Format: video");
  console.log("----------------------------------");

  const script = await generateScript("black holes", "video");

  console.log("Output from GPT-4o:");
  console.log(JSON.stringify(script, null, 2));
}

runTest().catch((err) => {
  console.error("Test failed:", err.message);
  process.exit(1);
});
