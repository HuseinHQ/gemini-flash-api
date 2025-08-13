const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});
const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const generate = (contents) =>
  ai.models.generateContent({
    model,
    contents,
  });

module.exports = { ai, model, generate };
