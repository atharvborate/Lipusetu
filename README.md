# LipiSetu

LipiSetu is a web workspace for exploring historical Modi-script documents and Marathi text. It provides transcription and translation views, historical vocabulary, document history, and optional AI-assisted image analysis.

## Features

- Upload a document image or enter Modi/Devanagari text.
- View transcription and meaning line by line, alongside a document-level translation.
- Use optional Gemini Vision analysis for uploaded images, or the local OCR path.
- Browse historical samples and a glossary of archival terms.
- Review, save, and export transcription results; Marathi text can also be read aloud.
- Store account preferences and transcription history in the browser.

## Tech stack

- React and TypeScript
- Vite
- Tailwind CSS
- Tesseract.js for local OCR
- Google Gemini API for optional image analysis
- IndexedDB and browser storage for local data

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL after it starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Gemini Vision

Gemini Vision is optional. Add your own Gemini API key in the AI Vision settings in the app to use it for image analysis. Without a key, image processing uses the local OCR path. Do not commit API keys or other credentials to the repository.

When Gemini Vision is used, the document image is sent to Google's Gemini API for processing. Review Google's current terms and privacy information before sending sensitive documents.

## Data and accuracy

History and preferences are stored in the browser on the device where the app is used; they are not synchronized to a server by this project. Clearing browser data may remove them.

OCR and AI-generated transcriptions can contain mistakes, especially with damaged, faint, or unusual handwriting. Verify names, dates, amounts, legal wording, and other important details against the original document. Do not treat generated output as an authoritative legal translation.
