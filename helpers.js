const fs = require("fs");

const fileToGenerativePart = (file) => ({
  inlineData: {
    data: fs.readFileSync(file.path).toString("base64"),
    mimeType: file.mimetype,
  },
});

module.exports = { fileToGenerativePart };
