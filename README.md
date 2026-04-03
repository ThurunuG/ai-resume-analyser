# Resumind

Resumind is an AI-powered resume analyzer that helps users upload a PDF resume, compare it against a target role, and receive structured feedback with an ATS-focused scorecard.

Built with React Router, TypeScript, Tailwind CSS, and Puter.js, the app handles authentication, file storage, key-value persistence, and AI-powered resume analysis in one workflow.

## Features

- Upload PDF resumes with drag-and-drop support
- Sign in before accessing resume history and analysis pages
- Convert uploaded resumes into preview images for in-app review
- Generate AI feedback tailored to a job title and job description
- Review scores for overall quality, ATS readiness, tone and style, content, structure, and skills
- Persist past resume analyses so users can revisit earlier submissions
- Open the original uploaded PDF directly from the review page

## How It Works

1. The user signs in through Puter authentication.
2. A resume PDF is uploaded from the `Upload Resume` page.
3. The PDF is converted into an image preview in the browser.
4. The app stores the PDF path, preview path, and submission metadata using Puter storage and KV.
5. The uploaded resume is sent to the AI analysis flow along with the job title and job description.
6. The model returns a structured JSON response that includes scores and actionable improvement tips.
7. The completed analysis is saved and shown on the resume details page.

## Tech Stack

- React 19
- React Router 7
- TypeScript
- Vite
- Tailwind CSS 4
- Zustand
- React Dropzone
- PDF.js
- Puter.js for auth, storage, and AI access

## Project Structure

```text
app/
  components/    Reusable UI such as score cards, uploader, navbar, and detail panels
  lib/           Puter store, PDF-to-image conversion, and utility helpers
  routes/        Route screens for home, auth, upload, resume details, and wipe
constants/       Prompt formatting and sample response structures
public/          Static assets, icons, background images, and PDF worker
types/           Shared TypeScript type declarations
```

## Getting Started

### Prerequisites

Make sure you have:

- Node.js 18 or later
- npm
- A Puter environment available to the app at runtime

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

The app will start on the local Vite/React Router development server, typically at `http://localhost:5173`.

### Type Checking

```bash
npm run typecheck
```

### Production Build

```bash
npm run build
npm run start
```

## Routes

- `/` - Dashboard showing previously analyzed resumes
- `/auth` - Authentication screen
- `/upload` - Resume upload and analysis form
- `/resume/:id` - Detailed review page for a single resume
- `/wipe` - Utility route for clearing saved data

## AI Feedback Format

The app expects the analysis response in JSON and stores these sections:

- `overallScore`
- `ATS`
- `toneAndStyle`
- `content`
- `structure`
- `skills`

Each category includes a score and improvement guidance so the UI can render summaries, badges, and detailed recommendations.

## Notes

- Resume upload currently accepts PDF files only.
- File size is limited to 20 MB in the uploader.
- Authentication, file storage, KV storage, and AI inference depend on Puter.js being available in the client.
- The current AI feedback call uses the `gpt-4.1-mini` model through the Puter integration.

## Docker

A `Dockerfile` is included for containerized deployment.

```bash
docker build -t resumind .
docker run -p 3000:3000 resumind
```

## Future Improvements

- Add better empty, loading, and error states across the full analysis flow
- Introduce analytics for resume version tracking over time
- Add export and share options for feedback reports
- Expand prompt controls for role-specific or industry-specific analysis

## License

This project is private unless you choose to add a license.
