# Abhijeet Bhatta — Academic Portfolio

A responsive, multi-section academic portfolio built with plain HTML, CSS, and JavaScript. It is designed to publish directly on GitHub Pages: no Node.js, framework, package manager, or build step is required.

## What's included

- `index.html` — portfolio homepage with About, Research, Projects, Publications & Notes, Teaching, Highlights, and Contact.
- `cv.html` — a print-friendly academic CV page. Use the browser's **Print / Save PDF** button to create a PDF copy.
- `assets/css/styles.css` — responsive layout, typography, colour system, and print styles.
- `assets/js/site-config.js` — the small personalisation file for email and external profile links.
- `assets/js/main.js` — mobile navigation and small progressive enhancements.
- `assets/images/` — favicon and an optional profile-photo placeholder.

## 1. Personalise before publishing

Open `assets/js/site-config.js` and set your real public details:

```js
window.SITE_CONFIG = {
  name: "Abhijeet Bhatta",
  email: "your.name@university.edu",
  location: "Bengaluru, India",
  links: {
    github: "https://github.com/your-username",
    googleScholar: "https://scholar.google.com/citations?user=...",
    orcid: "https://orcid.org/...",
    linkedin: "https://www.linkedin.com/in/..."
  }
};
```

Only add profile links that you actually use. The site deliberately does not invent an email address, social profile, publication, or DOI.

Review the academic details in `index.html` and `cv.html` before making the repository public. In particular, add the official B.Tech CGPA if you want it displayed, and confirm the official award wording, dates, supervisor names, and whether each research description is ready to be public. The current CV reflects information available while this starter site was prepared; it is not a substitute for checking your official records.

## 2. Add a profile photograph (optional)

Put a suitably cropped photograph in `assets/images/` (for example, `profile.jpg`) and add it to the homepage where you want it. The current hero uses an abstract illustration, so the site works without a photo. `profile-placeholder.svg` is an optional layout placeholder, not a real portrait.

## 3. Add your CV as a downloadable PDF (optional)

The CV page is HTML and can be printed to PDF using the button at the top. If you later want a separate downloadable PDF, put it in `assets/docs/` and add a link to it in `index.html` and `cv.html`.

## 4. Publish on GitHub Pages

1. Create a repository. For a personal site, name it exactly `YOUR-GITHUB-USERNAME.github.io`.
2. Upload the **contents of this folder** to the repository root (so `index.html` is at the root, not inside another nested folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Open the Pages URL shown by GitHub after deployment.

GitHub Pages can also publish from an existing repository, but the URL and settings differ for a project site. See the official guide: https://docs.github.com/en/pages/quickstart

## 5. Updating the content

- Ongoing research belongs under **Research** on `index.html`.
- Completed work and internships belong under **Projects & experience**.
- Add only publicly available papers/preprints under **Writing & research outputs**.
- Update dates, education, awards, courses, and tools on `cv.html` as your CV changes.
- Keep sensitive unpublished results, collaborators' confidential information, and private contact details off the public site.

## Design note

The information architecture takes cues from academic website patterns such as Academic Pages (publications, talks, teaching, portfolio, and CV) while using an original lightweight visual design. It is not a copy of that theme.
