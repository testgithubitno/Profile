# Bommana Anvesh Portfolio

This project is a premium AI/ML developer portfolio for Bommana Anvesh, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and a lightweight Express contact API.

## Quick start

1. Install dependencies:
   npm install
2. Copy `.env.example` to `.env` and configure SMTP values if you want email delivery enabled.
3. Run the app locally:
   npm run dev
4. Open the project in a browser at http://localhost:5173.

## Project structure

- `src/data/portfolio.ts` — portfolio content including experience, skills, projects, and case studies.
- `src/App.tsx` — app layout and route definitions.
- `src/index.css` — premium dark theme styling and responsive design.
- `server.js` — contact form submission API.
- `public/` — static assets, favicon, resume PDF, robots, and sitemap files.

## Environment variables

Create a `.env` file from `.env.example`:

- `PORT`: API port for the contact form backend (default: 3001)
- `EMAIL_TO`: recipient address for portfolio inquiries
- `EMAIL_FROM`: sender address used in outbound emails
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`: optional email provider configuration

If SMTP is not configured, the contact API still accepts submissions and logs them locally so the form remains functional without external credentials.

## Resume download

The resume PDF is stored in `public/resume.pdf` and is available via `/resume.pdf`.

## Production deployment

1. Build the frontend:
   npm run build
2. Deploy the static site to Vercel.
3. Host the contact API on a Node-capable service such as Render, Railway, or a Vercel serverless wrapper.
4. Point the frontend API proxy or direct requests to the deployed API URL.
5. Set environment variables for SMTP and email delivery.

## CI/CD

GitHub Actions runs `npm ci`, `npm run lint`, and `npm run build` for pull requests and pushes to `main`. A push to `main` then deploys the frontend to Vercel. Configure these repository Actions secrets first; the deployment job fails with a clear error if any are missing rather than silently reporting a successful skipped deployment:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
f
Create the token in Vercel account settings. Find the organization and project IDs in the Vercel project's settings or in `.vercel/project.json` after linking the project locally. Add all three values in GitHub under **Settings → Secrets and variables → Actions**. The Vercel project should use the `portfolio` directory as its project root. The Express contact API is not included in this static frontend deployment; host it separately and configure its environment variables as described above.

## Notes

- The content is based on the verified resume and public GitHub profile available at the time of development.
- LinkedIn access was not available through authenticated browsing, so the portfolio uses the confirmed professional details from the resume and public repositories.

cfeaddgffg
fdgfdsg