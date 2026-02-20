# React Portfolio

A simple one-page portfolio built with React and Vite.

## Content management

- Template/layout is static in `src/App.jsx`.
- All portfolio content is loaded dynamically at runtime from `public/portfolio-content.json`.
- Update only `public/portfolio-content.json` to change profile text, skills, projects, links, and resume path.

## Run locally

1. Install dependencies:
   - `npm install`
2. (Optional) Override resume URL via env:
   - Copy `.env.example` to `.env`
   - Set `VITE_RESUME_URL` to your public resume link (PDF, Drive, Dropbox, etc.)
3. Start development server:
   - `npm run dev`
4. Build for production:
   - `npm run build`
