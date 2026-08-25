# Troy Powell | Personal Resume Website

A lightweight personal website and resume portfolio for Troy Powell, built as a static HTML/CSS site and designed for fast loading, clean presentation, and easy deployment.

## Overview

This repository hosts a professional online resume with:

- a full career profile and experience timeline
- technical and leadership skill summaries
- education and certifications
- contact and social profile links
- a downloadable PDF resume
- a print-friendly resume view

The site is intentionally simple and dependency-free, making it easy to maintain, host, and customize.

## Project Structure

- [index.html](index.html) — primary resume landing page
- [resume_print.html](resume_print.html) — print-optimized version of the resume
- [assets](assets) — CSS, images, fonts, and other front-end files
- [CNAME](CNAME) — custom domain configuration for troypowell.info
- [robots.txt](robots.txt) — crawler guidance and sitemap location
- [sitemap.xml](sitemap.xml) — sitemap for the public landing page
- [ResumeTroyPowell.pdf](ResumeTroyPowell.pdf) — downloadable resume PDF
- [ReadMe.txt](ReadMe.txt) — legacy project notes

## Features

- Responsive, single-page resume layout
- Clean professional styling with a modern CV aesthetic
- Easy static hosting without a framework or build pipeline
- Direct PDF download for quick sharing
- Print-friendly experience for recruiters and hiring managers

## Local Development

Because this is a static site, there is no build step required.

### Open directly

Open [index.html](index.html) in a browser.

### Serve locally

From the repository root, run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Generate the PDF

The downloadable PDF can be regenerated from [resume_print.html](resume_print.html) with the standalone Playwright utility:

```bash
npm install
npx playwright install chromium
npm run generate-pdf
```

This keeps the HTML print view and downloadable PDF aligned.

## Customization

To update the resume content or branding:

1. Edit the main copy in [index.html](index.html)
2. Adjust styles in the files under [assets](assets)
3. Replace profile images and resume PDFs as needed
4. Update [CNAME](CNAME) if the custom domain changes

## Deployment

This project can be hosted on any static site provider, including:

- GitHub Pages
- Netlify
- Vercel
- Azure Static Web Apps
- any standard web server or CDN

## Notes

This repository is intended for a personal professional profile and resume site. Before publishing or redistributing, confirm that contact details, dates, and branding are current and appropriate for the intended audience.

## License

This repository does not currently include a formal software license file. If you plan to reuse content, design assets, or resume materials, verify the rights and permissions before doing so.
