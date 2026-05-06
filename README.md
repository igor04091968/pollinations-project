# ATS Pollinations Integration Project

Project created using registered Pollinations account: **igor04091968**

## Credentials

- **API Key**: `sk_1stkYk10HRAK7KIvlXKFsXGmGsoVXM6j` (Secret Key)
- **Type**: secret
- **Pollen Balance**: 500 (as of last check)

## Quick Start

```bash
# Install dependencies
npm install

# Check auth status
npm run pollinations:status

# List available models
npm run pollinations:models

# Generate image
npm run gen:image

# Generate text
npm run gen:text
```

## Environment Variables

Create `.env` file (already created):
```
POLLINATIONS_API_KEY=sk_1stkYk10HRAK7KIvlXKFsXGmGsoVXM6j
```

## Project Structure

```
pollinations-project/
├── src/
│   ├── index.js              # Main entry
│   ├── generate-image.js     # Image generation examples
│   ├── generate-text.js      # Text generation examples
│   └── generate-audio.js     # Audio generation examples
├── config/
│   └── pollinations.json    # Pollinations config
├── output/                  # Generated files
├── .env                    # API key (already set up)
├── package.json
└── README.md
```

## Available Models

### Image Models
- `flux` (default) - Fast high-quality generation
- `gptimage` - GPT Image 1 Mini
- `gptimage-large` - GPT Image 1
- `zimage` - Z-Image Turbo
- `wan-image` - Wan 2.7 Image
- `klein` - FLUX.2 Klein 4B

### Text Models
- `openai` - OpenAI models
- `claude` - Anthropic Claude
- `gemini` - Google Gemini
- `llama` - Meta Llama 3.3 70B

### Audio Models
- `tts-1` - ElevenLabs TTS
- Various voices: `alloy`, `echo`, `fable`, `onyx`, `nova`, `shimmer`

## Examples

Check `src/` directory for ready-to-use examples.

## Links

- **Dashboard**: https://enter.pollinations.ai
- **API Docs**: https://gen.pollinations.ai/docs
- **GitHub**: https://github.com/pollinations/pollinations
