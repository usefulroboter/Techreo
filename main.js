// Scroll-triggered draw-on animation for blueprint boom lines
const drawTargets = document.querySelectorAll('.rs-boom, .cs-boom');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  drawTargets.forEach((el) => observer.observe(el));
} else {
  drawTargets.forEach((el) => el.classList.add('in-view'));
}

// Static demo form handling — replace with Netlify Forms / Formspree / CRM webhook
const quoteForm = document.getElementById('quoteForm');
const formNote = document.getElementById('formNote');

if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = 'Thanks — this is a static demo, so nothing was actually sent. Wire this form up before launch.';
    formNote.style.color = 'var(--green)';
  });
}
