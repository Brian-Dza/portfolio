(() => {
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

  // Theme toggle synchronized with <meta name="color-scheme">
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById('theme-toggle');

  function applyStoredScheme(value) {
    if (!metaScheme) return;
    metaScheme.setAttribute(
      'content',
      value === 'light' || value === 'dark' ? value : 'light dark'
    );
  }

  themeToggle?.addEventListener('click', () => {
    const systemScheme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
    let stored = null;
    try {
      stored = localStorage.getItem('color-scheme');
    } catch {
      // Ignore restricted storage
    }

    const currentRendered = stored === 'light' || stored === 'dark' ? stored : systemScheme;
    const target = currentRendered === 'dark' ? 'light' : 'dark';

    if (target !== systemScheme) {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // Ignore restricted storage
      }
      applyStoredScheme(target);
    } else {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore restricted storage
      }
      applyStoredScheme(null);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') {
      applyStoredScheme(event.newValue);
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
