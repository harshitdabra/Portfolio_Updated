# Harshit Dabra — Portfolio

Personal portfolio site built with **React + Vite**.

## Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI |
| Vite 5 | Build tool & dev server |
| Geist / Geist Mono | Body & mono typefaces |
| Akira Expanded | Display typeface |

## Project Structure

```
portfolio/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root — composes all sections
    ├── styles/
    │   ├── global.css        # Resets, keyframes, scrollbar
    │   └── tokens.js         # Design tokens (colours, fonts, spacing)
    ├── hooks/
    │   └── useReveal.js      # IntersectionObserver scroll-reveal hook
    ├── data/
    │   ├── experience.js     # Work history
    │   ├── projects.js       # Project cards
    │   ├── skills.js         # Skill columns
    │   └── education.js      # Degrees
    └── components/
        ├── Cursor.jsx        # RAF-lerped custom cursor
        ├── Nav.jsx           # Fixed top navigation
        ├── Hero.jsx          # Full-height landing section
        ├── SectionHeader.jsx # Numbered section heading
        ├── Reveal.jsx        # Scroll-triggered fade-up wrapper
        ├── Experience.jsx    # Work history section
        ├── Projects.jsx      # Project grid section
        ├── Skills.jsx        # Skill tag cloud section
        ├── Education.jsx     # Education section
        ├── Contact.jsx       # Contact links section
        └── Footer.jsx        # Site footer
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Updating Content

All content lives in `src/data/` — no component editing needed for content changes.

| File | What to edit |
|------|-------------|
| `experience.js` | Add / edit work history entries |
| `projects.js` | Add / edit project cards, links |
| `skills.js` | Add / edit skill tags per column |
| `education.js` | Add / edit degrees |

## Design Tokens

Edit `src/styles/tokens.js` to change colours, fonts, or spacing globally.

## Deployment

Works out of the box on **Vercel**, **Netlify**, or any static host.

```bash
npm run build   # outputs to /dist
```
