(() => {
  const ALLOWED_THEMES = [
    'formal',
    'terracotta',
    'deep-ocean',
    'steel-sky',
    'midnight-bloom',
    'indigo-noren',
  ];

  const THEME_COLORS = {
    formal: { dark: '#0f1115', light: '#f6f4ef' },
    terracotta: { dark: '#111111', light: '#f7f4f0' },
    'deep-ocean': { dark: '#06131a', light: '#eef6f9' },
    'steel-sky': { dark: '#12151a', light: '#f2f5f8' },
    'midnight-bloom': { dark: '#0f0a1a', light: '#f7f3fc' },
    'indigo-noren': { dark: '#0d1522', light: '#f3f5f8' },
  };

  const root = document.documentElement;
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const iconOk = document.getElementById('toast-icon-ok');
  const iconErr = document.getElementById('toast-icon-err');
  let toastTimer;

  function showToast(message, variant = 'success') {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;

    if (variant === 'error') {
      iconOk?.classList.add('hidden');
      iconErr?.classList.remove('hidden');
    } else {
      iconErr?.classList.add('hidden');
      iconOk?.classList.remove('hidden');
    }

    toast.classList.remove('translate-y-16', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-16', 'opacity-0');
    }, 2800);
  }

  // Auto-update age dynamically every year from data-birth-date="YYYY-MM-DD"
  function computeAge(isoDate) {
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    const [birthYear, birthMonth, birthDay] = parts;
    const now = new Date();
    let age = now.getFullYear() - birthYear;
    const monthDiff = now.getMonth() + 1 - birthMonth;
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDay)) {
      age -= 1;
    }
    return age;
  }

  document.querySelectorAll('[data-birth-date]').forEach((el) => {
    const iso = el.getAttribute('data-birth-date');
    if (!iso) return;
    const age = computeAge(iso);
    if (age !== null && age >= 0) {
      el.textContent = String(age);
    }
  });

  // Sync browser theme-color meta tag
  function syncThemeColorMeta() {
    const theme = ALLOWED_THEMES.includes(root.dataset.theme || '')
      ? root.dataset.theme
      : 'deep-ocean';
    const mode = root.dataset.mode === 'light' ? 'light' : 'dark';
    const color = THEME_COLORS[theme]?.[mode] || '#06131a';
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', color);
    }
  }

  // Light / Dark Mode Toggle
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById('theme-toggle');

  function applyColorMode(mode) {
    const normalized = mode === 'light' ? 'light' : 'dark';
    root.dataset.mode = normalized;
    if (metaScheme) {
      metaScheme.setAttribute('content', normalized);
    }
    syncThemeColorMeta();
  }

  themeToggle?.addEventListener('click', () => {
    const current = root.dataset.mode === 'light' ? 'light' : 'dark';
    const target = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('color-scheme', target);
    } catch {
      // Ignore restricted storage
    }
    applyColorMode(target);
  });

  // Visual Theme Switcher Dropdown
  const switcherBtn = document.getElementById('theme-switcher-btn');
  const switcherMenu = document.getElementById('theme-switcher-menu');
  const themeOptions = Array.from(document.querySelectorAll('[data-theme-option]'));

  function updateThemeOptionsUI(activeTheme) {
    themeOptions.forEach((btn) => {
      const id = btn.getAttribute('data-theme-option');
      btn.setAttribute('aria-checked', id === activeTheme ? 'true' : 'false');
    });
  }

  function applyVisualTheme(themeId, persist = true) {
    const nextTheme = ALLOWED_THEMES.includes(themeId) ? themeId : 'deep-ocean';
    root.dataset.theme = nextTheme;
    updateThemeOptionsUI(nextTheme);
    syncThemeColorMeta();
    if (persist) {
      try {
        localStorage.setItem('portfolio-theme', nextTheme);
      } catch {
        // Ignore restricted storage
      }
    }
  }

  function setMenuOpen(open) {
    if (!switcherBtn || !switcherMenu) return;
    switcherBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      switcherMenu.classList.remove('hidden');
    } else {
      switcherMenu.classList.add('hidden');
    }
  }

  // Initialize active UI state from current data-theme
  updateThemeOptionsUI(root.dataset.theme || 'deep-ocean');
  syncThemeColorMeta();

  switcherBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = switcherBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  themeOptions.forEach((optionBtn) => {
    optionBtn.addEventListener('click', () => {
      const selected = optionBtn.getAttribute('data-theme-option') || 'deep-ocean';
      applyVisualTheme(selected, true);
      setMenuOpen(false);
      switcherBtn?.focus();
    });
  });

  document.addEventListener('click', (event) => {
    if (!switcherMenu || switcherMenu.classList.contains('hidden')) return;
    const target = event.target;
    if (
      target instanceof Node &&
      !switcherMenu.contains(target) &&
      !switcherBtn?.contains(target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!switcherMenu || switcherMenu.classList.contains('hidden')) return;
    if (event.key === 'Escape') {
      setMenuOpen(false);
      switcherBtn?.focus();
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const focusedIndex = themeOptions.findIndex((el) => el === document.activeElement);
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex =
        focusedIndex === -1
          ? 0
          : (focusedIndex + direction + themeOptions.length) % themeOptions.length;
      themeOptions[nextIndex]?.focus();
    }
  });

  // Cross-tab persistence sync
  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') {
      applyColorMode(event.newValue || 'dark');
    } else if (event.key === 'portfolio-theme') {
      applyVisualTheme(event.newValue || 'deep-ocean', false);
    }
  });

  // Contact form handler (no innerHTML, strict Formspree URL allowlist, honeypot check)
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');
  const submitLabel = document.getElementById('contact-submit-label');
  const submitIcon = document.getElementById('contact-submit-icon');

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const honeypot = contactForm.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== '') {
      contactForm.reset();
      return;
    }

    const actionUrl = contactForm.getAttribute('action') || '';
    const errId = contactForm.getAttribute('data-msg-errid') || '';

    const isAllowedEndpoint =
      /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]{6,32}$/.test(actionUrl) &&
      !actionUrl.includes('TU_ID_AQUI');

    if (!isAllowedEndpoint) {
      showToast(errId, 'error');
      return;
    }

    const formData = new FormData(contactForm);
    const msgSending = contactForm.getAttribute('data-msg-sending') || 'Enviando...';
    const msgSend = contactForm.getAttribute('data-msg-send') || 'Enviar';
    const msgSuccess = contactForm.getAttribute('data-msg-success') || 'Enviado';
    const msgErrSend = contactForm.getAttribute('data-msg-errsend') || 'Error';
    const msgErrConn = contactForm.getAttribute('data-msg-errconn') || 'Error';

    if (submitBtn && submitLabel) {
      submitLabel.textContent = msgSending;
      submitIcon?.classList.add('hidden');
      submitBtn.disabled = true;
    }

    try {
      const response = await fetch(actionUrl, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
        referrerPolicy: 'no-referrer',
      });

      if (response.ok) {
        showToast(msgSuccess, 'success');
        contactForm.reset();
      } else {
        showToast(msgErrSend, 'error');
      }
    } catch {
      showToast(msgErrConn, 'error');
    } finally {
      if (submitBtn && submitLabel) {
        submitLabel.textContent = msgSend;
        submitIcon?.classList.remove('hidden');
        submitBtn.disabled = false;
      }
    }
  });

  // Copy direct email button
  const copyEmailBtn = document.getElementById('copy-email-btn');
  copyEmailBtn?.addEventListener('click', async () => {
    const msg = copyEmailBtn.getAttribute('data-msg') || 'brianzetina07@gmail.com';
    try {
      await navigator.clipboard.writeText('brianzetina07@gmail.com');
      showToast(msg, 'success');
    } catch {
      showToast('brianzetina07@gmail.com', 'success');
    }
  });
})();
