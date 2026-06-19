# Samuel Iyanuoluwa Akingbulu — Portfolio Website

A modern, responsive personal portfolio website for Samuel Iyanuoluwa Akingbulu, a neuroscience researcher specializing in EEG data analysis, stress response studies, and emotion regulation research. The site presents his professional background, research experience, education, and contact information in a clean, scientific-minded design.

## Description

This single-page portfolio is built around a clinical, research-driven visual identity that reflects Samuel's work in neuroscience. An EEG waveform — rendered as an SVG line — runs through the page as a structural divider between sections, tying the design directly to his work with brain signal data.

The layout uses a warm paper-toned background with deep teal and amber accents, a serif/sans-serif type pairing for an academic feel, and a monospace face for metadata (dates, labels, contact details) styled like instrument readouts. The page is fully responsive, with the layout collapsing cleanly to a single column on mobile devices.

**Sections included:**
- **Hero** — name, title, short introduction, and contact shortcuts
- **Profile** — professional summary
- **Areas of Expertise** — core skill areas
- **Professional Experience** — a timeline of research roles
- **Key Achievements** — notable accomplishments
- **Education** — academic history
- **Additional Information** — technical skills, soft skills, and languages
- **Contact** — contact details plus a message form

## File Structure

```
portfolio/
├── index.html      # Page markup and content
├── styles.css       # All visual styling
├── script.js         # Contact form interaction
└── README.md     # This file
```

All three files must stay in the same folder, since `index.html` links to `styles.css` and `script.js` using relative paths.

## How to Use

1. Download all three files (`index.html`, `styles.css`, `script.js`) into the same folder.
2. Open `index.html` in any web browser to view the site locally — no build step or server required.
3. To publish it, upload the folder to any static hosting provider (GitHub Pages, Netlify, Vercel, etc.) and point it at `index.html`.

## Customization Notes

- **Profile photo**: the hero section includes a placeholder portrait box (`#portrait-slot` in `index.html`). Replace the placeholder `<div>` with an `<img>` tag pointing to a photo file to add a picture.
- **Colors**: all color values are defined as CSS variables at the top of `styles.css` under `:root`, so the palette can be changed in one place.
- **Contact form**: the form currently confirms submission in-browser only (via `script.js`) and does not send messages anywhere. To receive real submissions, connect it to a form backend service such as Formspree, Getform, or a custom email API endpoint.

## Tech Stack

- Plain HTML5, CSS3, and vanilla JavaScript — no frameworks or build tools
- Google Fonts: Newsreader (display), Inter (body), IBM Plex Mono (data/labels)
- Fully responsive, with reduced-motion support for accessibility
