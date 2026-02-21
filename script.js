const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const THEME_KEY = 'resume-theme';

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'light') {
    root.classList.add('theme-light');
  } else {
    root.classList.remove('theme-light');
  }
}

function initTheme() {
  const stored = window.localStorage.getItem(THEME_KEY);
  const theme = stored || 'light';
  applyTheme(theme);
}

function toggleTheme() {
  const isLight = document.documentElement.classList.contains('theme-light');
  const next = isLight ? 'dark' : 'light';
  window.localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function initNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const links = document.querySelectorAll('.nav-list a');

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        if (!id) return;
        const corresponding = document.querySelector(`.nav-list a[href="#${id}"]`);
        if (!corresponding) return;
        if (entry.isIntersecting) {
          document.querySelectorAll('.nav-list a').forEach((a) => a.classList.remove('is-active'));
          corresponding.classList.add('is-active');
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
}

function initThemeToggle() {
  const themeBtn = document.querySelector('.theme-toggle');
  if (!themeBtn) return;
  themeBtn.addEventListener('click', toggleTheme);
}

function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initThemeToggle();
  initNav();
  initYear();
});

