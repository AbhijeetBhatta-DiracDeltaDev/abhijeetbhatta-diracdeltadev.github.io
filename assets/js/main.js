(() => {
  const config = window.SITE_CONFIG || {};

  // Theme toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("abhijeet-site-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
  }

  function updateThemeButton() {
    const dark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
  }

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem("abhijeet-site-theme", nextTheme);
    updateThemeButton();
  });
  updateThemeButton();

  // Show profile links only after their URLs have been supplied in site-config.js.
  const setExternalLink = (id, url) => {
    const element = document.getElementById(id);
    if (element && typeof url === "string" && url.trim()) {
      element.href = url.trim();
      element.hidden = false;
    }
  };
  setExternalLink("linkedin-link", config.linkedin);
  setExternalLink("github-profile-link", config.github);
  setExternalLink("schwinger-github-link", config.schwingerRepository);

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Render the uploaded CV directly into the page using PDF.js (no browser PDF toolbar).
  const pdfUrl = "assets/cv/Abhijeet_Bhatta_CV.pdf";
  const pagesContainer = document.getElementById("cv-pages");

  async function renderCV() {
    if (!pagesContainer) return;
    if (!window.pdfjsLib) {
      pagesContainer.innerHTML = '<p class="cv-loading">The PDF viewer could not be loaded. <a href="' + pdfUrl + '">Open the CV PDF</a>.</p>';
      return;
    }

    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    try {
      const pdf = await window.pdfjsLib.getDocument(pdfUrl).promise;
      pagesContainer.innerHTML = "";

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1 });
        const maxWidth = Math.min(pagesContainer.clientWidth, 920);
        const scale = maxWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        const pageShell = document.createElement("div");
        pageShell.className = "cv-page";

        const canvas = document.createElement("canvas");
        canvas.className = "cv-page-canvas";
        canvas.width = Math.floor(viewport.width * pixelRatio);
        canvas.height = Math.floor(viewport.height * pixelRatio);
        canvas.style.width = viewport.width + "px";
        canvas.style.height = viewport.height + "px";

        pageShell.appendChild(canvas);
        pagesContainer.appendChild(pageShell);

        const context = canvas.getContext("2d", { alpha: false });
        await page.render({
          canvasContext: context,
          viewport,
          transform: pixelRatio === 1 ? null : [pixelRatio, 0, 0, pixelRatio, 0, 0]
        }).promise;
      }
    } catch (error) {
      console.error("Unable to render CV PDF:", error);
      pagesContainer.innerHTML = '<p class="cv-loading">Unable to display the CV here. <a href="' + pdfUrl + '">Open the original PDF</a>.</p>';
    }
  }

  renderCV();
})();
