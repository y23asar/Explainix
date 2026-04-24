// index.js
// This is the single entry point for the entire AI module
// Any file outside this folder should import from here only

const { generateScript } = require("./scriptGenerator");

module.exports = { generateScript };
