(() => {
  try {
    const legacy = localStorage.getItem('theme');
    if (legacy && !localStorage.getItem('color-scheme')) {
      if (legacy === 'light' || legacy === 'dark') {
        localStorage.setItem('color-scheme', legacy);
      }
      localStorage.removeItem('theme');
    }
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute('content', stored);
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
})();
