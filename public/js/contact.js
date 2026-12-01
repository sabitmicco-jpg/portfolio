document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (!contactForm || !formStatus) return;

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');

    // Disable button during send
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    formStatus.textContent = 'Sending your message...';
    formStatus.className = 'form-status';

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (response.ok) {
        formStatus.textContent = 'Message sent successfully! I will reply soon.';
        formStatus.className = 'form-status form-success';
        contactForm.reset();
      } else {
        formStatus.textContent = 'Something went wrong. Please try again.';
        formStatus.className = 'form-status form-error';
      }
    } catch (error) {
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        formStatus.textContent = 'Request timed out. Please try again.';
      } else {
        formStatus.textContent = 'Network error. Please try again later.';
      }
      formStatus.className = 'form-status form-error';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    }
  });
});
