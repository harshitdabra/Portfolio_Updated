# Harshit Dabra, Portfolio

My personal portfolio site, built with React and Vite.

## Stack

React 18 for the UI, Vite 5 for the build tooling and dev server, Geist and Geist Mono for body text, and Akira Expanded for display type.

## Structure

Most of the actual content lives in `src/data/`, so updating the site rarely means touching a component. `experience.js` holds work history, `research.js` holds reports, market coverage, Dune dashboards and published work, `projects.js` holds the project cards, `skills.js` holds the skill tags, and `education.js` holds degrees. Styling tokens (colors, fonts, spacing) all live in `src/styles/tokens.js`.

Components live in `src/components/`: things like a custom lerped cursor, the nav, the hero section, and a scroll triggered reveal wrapper that most sections use.

## Adding a report PDF

Put the file in `public/reports/` and set `href: "/reports/your-file.pdf"` on that report in `src/data/research.js`. Without an `href` the card shows a "Request copy" email link.

## Running it

```
npm install
npm run dev
```

`npm run build` outputs a production build to `/dist`, and `npm run preview` lets you check it locally before deploying. Works out of the box on Vercel, Netlify, or any static host.
