require("dotenv").config();
const { generate } = require("./config/gemini");
const express = require("express");
const multer = require("multer");
const fs = require("fs");
const { fileToGenerativePart } = require("./helpers");

const app = express();
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/generate-text", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await generate(prompt);

    console.log(response);
    res.send({ output: response.text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    fs.unlinkSync(req.file.path);
  }
});

app.post("/generate-from-image", upload.single("image"), async (req, res) => {
  const prompt = req.body.prompt || "Describe this image";
  const image = fileToGenerativePart(req.file);

  try {
    const result = await generate([prompt, image]);
    res.json({ output: result.text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    fs.unlinkSync(req.file.path);
  }
});

app.post(
  "/generate-from-document",
  upload.single("document"),
  async (req, res) => {
    const prompt = req.body.prompt || "Summarize this document:";
    const document = fileToGenerativePart(req.file);

    try {
      const result = await generate([prompt, document]);
      res.json({ output: result.text });
    } catch (error) {
      res.status(500).json({ error: error.message });
    } finally {
      fs.unlinkSync(req.file.path);
    }
  }
);

app.post("/generate-from-audio", upload.single("audio"), async (req, res) => {
  const prompt =
    req.body.prompt || "Transcrive or analyze the following audio:";
  const audio = fileToGenerativePart(req.file);

  try {
    const result = await generate([prompt, audio]);
    res.json({ output: result.text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    fs.unlinkSync(req.file.path);
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
