# carolin. — Editable Portfolio Website

This version separates the original single-file website into clear, editable files. The design and existing interactions are preserved.

## Project structure

```text
carolin-portfolio-editable/
├── index.html          # Page content and section structure
├── styles/
│   └── main.css        # Colours, typography, layout, responsive rules and animations
├── scripts/
│   └── main.js         # Project data, loader, scroll reveals, navigation and case studies
└── README.md           # This guide
```

## How to edit

- **Change text or page sections:** edit `index.html`.
- **Change the colour palette, fonts, spacing or animations:** edit `styles/main.css`. The five brand colours are defined near the top as CSS variables: `--n`, `--s`, `--t`, `--c`, and `--i`.
- **Add, remove or rename portfolio projects:** edit the `P` array near the top of `scripts/main.js`.
- **Change project preview colours:** edit each project's `k` value (0–4) and the `.k0`–`.k4` rules in the CSS.
- **Change the contact details:** search `index.html` for `your@email.com` and `@yourhandle` and replace the placeholders.
- **Add real project images:** replace the placeholder `.ph` blocks in `index.html` and the project case-study template in `scripts/main.js` with `<img>` elements and your image paths. Put image files in a new `assets/images/` folder.

## Preview locally

Open `index.html` in a browser. For the most reliable preview, use VS Code with the Live Server extension and choose **Open with Live Server**.

## Before publishing

1. Replace all placeholder project descriptions, years, images and contact details.
2. Add only genuine testimonials and accurate project credits.
3. Test the desktop and mobile layouts.
4. Upload the contents of this folder to Netlify (or connect the folder's Git repository).

## Notes

- Google Fonts are loaded from Google Fonts, so an internet connection is needed for those typefaces.
- The custom cursor is limited to devices with a fine pointer.
- Reduced-motion preferences are respected by the existing CSS.
- The project gallery currently uses placeholder content; no project images are included in this source file.
