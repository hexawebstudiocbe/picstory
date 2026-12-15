# PICSTORY website

React + Vite responsive photography studio website starter.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build for deployment

Run `npm run build`. Upload the generated `dist/` folder to your static hosting provider. Configure SPA fallback so unknown routes serve `index.html`.

## Before launch — client content checklist

- Replace the text wordmark with the approved PICSTORY logo in `src/components/Layout.jsx`.
- Replace all sample Unsplash images in `src/data/site.js` and page files with client-approved photographs.
- Add real video URLs to the `video` fields in `src/data/site.js` and implement the desired player.
- Confirm service list, package names, package inclusions, rates, delivery timelines and terms with the client.
- Confirm Instagram and YouTube profile URLs.
- Confirm the new business email once created.
- Add the required Tamil translations; the current UI has bilingual-ready content fields but is not yet a complete language switcher.
- The contact form opens WhatsApp and does not store submissions or send email.

## Structure

- `src/components` shared layout and UI components
- `src/pages` Home, About, Services, Portfolio, Packages, Contact
- `src/data/site.js` editable business details, service content, portfolio and package data
- `src/styles.css` responsive design system and page styling

Sample imagery is for layout preview only and must be replaced with PICSTORY's licensed/client-provided assets before publishing.
