(() => {
  const config = window.SITE_CONFIG || {};
  const year = new Date().getFullYear();
  document.querySelectorAll('#year, #cv-year').forEach((node) => { node.textContent = year; });

  const emailLink = document.getElementById('email-link');
  const emailText = document.getElementById('cv-email');
  const hint = document.getElementById('contact-hint');
  if (config.email && emailLink) {
    emailLink.href = `mailto:${config.email}`;
    emailLink.innerHTML = `Email me <span aria-hidden="true">↗</span>`;
    if (hint) hint.textContent = `For academic enquiries, write to ${config.email}.`;
  } else if (emailLink) {
    emailLink.href = 'mailto:';
    emailLink.addEventListener('click', (event) => {
      event.preventDefault();
      if (hint) hint.textContent = 'Add your email address in assets/js/site-config.js to activate this link.';
    });
  }
  if (emailText && config.email) emailText.textContent = config.email;

  const socialLinks = document.getElementById('social-links');
  const socialLabels = [
    ['github', 'GitHub'],
    ['googleScholar', 'Google Scholar'],
    ['orcid', 'ORCID'],
    ['linkedin', 'LinkedIn']
  ];
  if (socialLinks && config.links) {
    socialLabels.forEach(([key, label]) => {
      const url = config.links[key];
      if (typeof url === 'string' && /^https:\/\//i.test(url)) {
        const link = document.createElement('a');
        link.href = url;
        link.textContent = label;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        socialLinks.appendChild(link);
      }
    });
  }

  const nav = document.querySelector('.primary-nav');
  const toggle = document.querySelector('.menu-toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-32% 0px -58% 0px' });
    sections.forEach((section) => observer.observe(section));
  }
})();
