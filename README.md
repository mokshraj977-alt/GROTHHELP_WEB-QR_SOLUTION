# GrowthHelp – Web & QR Solutions

A mobile-first business portfolio and inquiry site built with Next.js 15, TypeScript and Tailwind CSS. The project is self-contained in this folder and has no database, backend, authentication or contact form. Subtle entrance and scroll animations use CSS only and respect reduced-motion preferences.

## Requirements

- Node.js 20.9 or newer (Node.js 22 LTS is a good choice)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

There is no test framework configured in this first version.

## Project structure

```text
app/                         App Router pages, shared layout and SEO routes
components/layout/           Shared navbar and footer
components/home/             Homepage sections
components/ui/               Reusable links and section elements
components/work/             Project-preview composition
src/data/services.ts         Central service descriptions and inquiry keys
src/data/projects.ts         Central project details, live URL and image slot
src/lib/whatsapp.ts          WhatsApp number, message text and URL helper
src/lib/metadata.ts          Page metadata helper and site URL
public/                      Static assets
```

## Content and contact settings

- Edit service copy in `src/data/services.ts`.
- Edit project title, description, live demo URL and optional image in `src/data/projects.ts`.
- Edit the WhatsApp number and prefilled messages in `src/lib/whatsapp.ts`.
- No email address or contact form is configured.

Set the public site origin for canonical metadata, sitemap and robots output by copying `.env.example` to `.env.local` and filling in the deployed origin:

```text
NEXT_PUBLIC_SITE_URL=https://your-actual-domain.example
```

Replace the example value with the real production URL. If unset, the site omits canonical URL metadata and the sitemap uses `http://localhost:3000`; set the variable in production to avoid that local sitemap origin.

## Independent GitHub repository

Create a new, empty repository for this project. From this directory only, initialize and push it using the repository URL provided by GitHub:

```bash
git init
git add .
git commit -m "Initial GrowthHelp portfolio"
git branch -M main
git remote add origin <your-new-repository-url>
git push -u origin main
```

Do not connect this project to the Little Hyderabad repository.

## Deployment

### Vercel

1. Import the new GitHub repository into Vercel.
2. Keep the project root at the repository root (`moksh-portfolio` contents).
3. Use the detected Next.js build settings.
4. Add `NEXT_PUBLIC_SITE_URL` with the final deployed domain in the project environment variables.
5. Deploy and verify the six routes plus `/sitemap.xml` and `/robots.txt`.

### Netlify

1. Create a separate Netlify site and connect only the new repository.
2. Use Netlify's current Next.js runtime/plugin support and the Next.js build command `npm run build`.
3. Set `NEXT_PUBLIC_SITE_URL` to the final deployed origin.
4. Deploy and verify the six routes plus `/sitemap.xml` and `/robots.txt`.

Do not reuse the existing restaurant demo's repository or Netlify site.
