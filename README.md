# Abhijeet Bhatta — Academic Portfolio

A clean, responsive, single-page academic portfolio for GitHub Pages. It uses plain HTML, CSS, and JavaScript; no build step or package installation is needed.

## Publish on GitHub Pages

1. Extract this ZIP.
2. Upload the **contents** of the `abhijeet-academic-portfolio` folder into the root of your GitHub repository. `index.html` must be at the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Open the published site. If you already had a GitHub Pages site, hard-refresh it with `Ctrl + Shift + R` after deployment.

For a personal site, the repository is normally named `YOUR-USERNAME.github.io`.

## Where to upload your files

Keep the filenames below exactly as written, or update the corresponding `src` / `href` paths in `index.html`.

| What | Upload location / filename |
|---|---|
| Profile photograph | `assets/images/profile.jpg` |
| Current research thumbnail — GCPC / stabilizer codes | `assets/images/gcpc-stabilizer.jpg` |
| Resonator / ACDM thumbnail | `assets/images/resonator-acdm.jpg` |
| MBQC project thumbnail | `assets/images/mbqc-project.jpg` |
| Schwinger model thumbnail | `assets/images/schwinger-model.jpg` |
| Academic CV PDF | `assets/cv/Abhijeet_Bhatta_CV.pdf` |
| MBQC term-paper report | `assets/reports/measurement-based-quantum-computing.pdf` |
| Lattice Schwinger report | `assets/reports/lattice-schwinger-model.pdf` |

The current CV PDF is already included at the expected path. The photograph and project thumbnails are not included yet; until you upload them, neutral placeholders appear in those blocks.

### Recommended image dimensions

- Profile photo: portrait crop, ideally around 900 × 1100 px.
- Project thumbnails: landscape, ideally around 1200 × 900 px (4:3). Use images you have permission to publish.
- JPG or WebP works well. For JPG, retain the exact filenames in the table above.

## Add LinkedIn and GitHub links

Open `assets/js/site-config.js` and fill in the real URLs:

```js
window.SITE_CONFIG = {
  linkedin: "https://www.linkedin.com/in/YOUR-HANDLE/",
  github: "https://github.com/YOUR-USERNAME",
  schwingerRepository: "https://github.com/YOUR-USERNAME/YOUR-SCHWINGER-REPO"
};
```

The LinkedIn and GitHub profile links appear in the left sidebar. The Schwinger repository link appears with that project's report links. They remain hidden until a URL is supplied.

Email addresses and phone number are currently taken from the uploaded CV and are written in `index.html`:
- `abhijeetb@iisc.ac.in`
- `abhatta00@gmail.com`
- `+91 82106 18200`

Update those in `index.html` if they change.

## CV display

The CV is rendered into the page using PDF.js, rather than an embedded browser PDF window. The original PDF remains downloadable. PDF.js is loaded from cdnjs, so the inline viewer requires an internet connection; the direct PDF link remains available as a fallback.

## Editing content

- Main page content: `index.html`
- Visual styling and light/dark themes: `assets/css/styles.css`
- Theme toggle, profile links, and CV rendering: `assets/js/main.js`
- LinkedIn / GitHub URLs: `assets/js/site-config.js`
- Previous `/cv.html` address redirects to `index.html#cv`.

## Accuracy note

The ACDM / resonator-characterisation work is identified in the supplied CV as an M.Tech final project from November 2025 to April 2026. It is therefore labelled as a recent M.Tech project, not current ongoing work. The GCPC / stabilizer-code work is labelled current (July 2026–present), consistent with the uploaded CV.
