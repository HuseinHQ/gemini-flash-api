# Gemini Flash API

A powerful Express.js API that integrates with Google's Gemini AI to provide text generation, image analysis, document processing, and audio transcription capabilities.

## Features

- **Text Generation**: Generate text responses from prompts
- **Image Analysis**: Analyze and describe images using AI
- **Document Processing**: Summarize and analyze documents
- **Audio Transcription**: Transcribe and analyze audio files
- **Multi-modal AI**: Leverage Google Gemini's advanced AI capabilities

## Prerequisites

- Node.js (version 20.0.0 or higher)
- Google Gemini API key
- npm or yarn package manager

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd gemini-flash-api
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
PORT=3001
GEMINI_API_KEY=your_google_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

4. Start the server:

```bash
npm start
```

The server will be running on `http://localhost:3001`

## API Endpoints

### 1. Text Generation

**POST** `/generate-text`

Generate text responses from prompts.

**Request Body:**

```json
{
  "prompt": "Your text prompt here"
}
```

**Example:**

```bash
curl -X POST http://localhost:3001/generate-text \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a short story about a robot"}'
```

### 2. Image Analysis

**POST** `/generate-from-image`

Analyze and describe uploaded images.

**Form Data:**

- `image` (file): Image file to analyze
- `prompt` (text): Optional prompt (default: "Describe this image")

**Example:**

```bash
curl -X POST http://localhost:3001/generate-from-image \
  -F "image=@path/to/your/image.jpg" \
  -F "prompt=What objects can you see in this image?"
```

### 3. Document Processing

**POST** `/generate-from-document`

Process and analyze documents (PDF, DOC, TXT, etc.).

**Form Data:**

- `document` (file): Document file to process
- `prompt` (text): Optional prompt (default: "Summarize this document:")

**Example:**

```bash
curl -X POST http://localhost:3001/generate-from-document \
  -F "document=@path/to/your/document.pdf" \
  -F "prompt=Extract the key points from this document"
```

### 4. Audio Processing

**POST** `/generate-from-audio`

Transcribe and analyze audio files.

**Form Data:**

- `audio` (file): Audio file to process
- `prompt` (text): Optional prompt (default: "Transcribe or analyze the following audio:")

**Example:**

```bash
curl -X POST http://localhost:3001/generate-from-audio \
  -F "audio=@path/to/your/audio.mp3" \
  -F "prompt=Transcribe this audio and provide a summary"
```

## Response Format

All endpoints return JSON responses:

**Success Response:**

```json
{
  "output": "Generated AI response text here..."
}
```

**Error Response:**

```json
{
  "error": "Error message here"
}
```

## Configuration

### Gemini Model Parameters

You can customize the AI behavior by modifying the Gemini configuration:

- **Temperature** (0-2): Controls creativity/randomness of outputs

  - 0 = More deterministic and focused
  - 2 = More creative and varied

- **Top-K**: Limits the number of top tokens considered
- **Top-P**: Controls nucleus sampling (e.g., "list the best foods" might return only top 3)

### Environment Variables

| Variable         | Description           | Default          |
| ---------------- | --------------------- | ---------------- |
| `PORT`           | Server port           | 3001             |
| `GEMINI_API_KEY` | Google Gemini API key | Required         |
| `GEMINI_MODEL`   | Gemini model to use   | gemini-2.5-flash |

## File Structure

```
gemini-flash-api/
├── config/
│   └── gemini.js          # Gemini AI configuration
├── uploads/               # Temporary file uploads (auto-cleaned)
├── helpers.js             # Utility functions
├── index.js              # Main application file
├── package.json          # Project dependencies
├── .env                  # Environment variables
├── .gitignore           # Git ignore rules
└── README.md            # Project documentation
```

## Dependencies

- **@google/genai**: Google Gemini AI SDK
- **express**: Web framework for Node.js
- **multer**: Middleware for handling multipart/form-data
- **dotenv**: Environment variable loader

## Security Notes

- API keys are stored in environment variables
- Uploaded files are automatically deleted after processing
- Error handling includes proper cleanup of temporary files

## Getting Your Gemini API Key

1. Visit the [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key and add it to your `.env` file

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License

## Support

For issues and questions, please open an issue in the repository or contact the maintainers.

---

**Note**: This API processes files temporarily and automatically cleans them up after processing. No files are permanently stored on the server.
