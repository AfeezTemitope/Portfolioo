# afeeztemitope.com

Portfolio of Afeez Temitope Bello, full stack software engineer in Lagos (Python/Django, Next.js).

Built with React 19, TypeScript, Vite and Tailwind CSS 4. Deployed on Netlify.

## Run it

```
npm install
npm run dev
```

## Where things are

- `src/data.ts`: all the text on the site (projects, experience, skills). Edit this to update the content.
- `src/components/`: the page sections.
- `public/`: images, the CV PDF, sitemap and service worker.
- `netlify/functions/contact.ts`: the contact form, sent with Resend (needs `RESEND_API_KEY` on Netlify).
- `scripts/prerender.mjs`: after the build, writes the full page into `dist/index.html` so search engines can read it.

## Update the CV

Export the CV as a PDF, then:

```
npm run update-cv -- "path/to/cv.pdf" --push
```
