(() => {
  const ALLOWED_THEMES = [
    'formal',
    'terracotta',
    'deep-ocean',
    'steel-sky',
    'midnight-bloom',
    'indigo-noren',
  ];

  const root = document.documentElement;
  let theme = 'deep-ocean';
  let mode = 'dark';

  try {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme && ALLOWED_THEMES.includes(savedTheme)) {
      theme = savedTheme;
    }

    const legacy = localStorage.getItem('theme');
    if (legacy && !localStorage.getItem('color-scheme')) {
      if (legacy === 'light' || legacy === 'dark') {
        localStorage.setItem('color-scheme', legacy);
      }
      localStorage.removeItem('theme');
    }

    const savedMode = localStorage.getItem('color-scheme');
    if (savedMode === 'light' || savedMode === 'dark') {
      mode = savedMode;
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }

  root.dataset.theme = theme;
  root.dataset.mode = mode;

  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaScheme) {
    metaScheme.setAttribute('content', mode);
  }
})();
