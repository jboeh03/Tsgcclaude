// ── Nav: mobile toggle ──────────────────────────────────────────
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = toggle.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('open') ? 'translateY(7px) rotate(45deg)' : '';
    spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '';
    spans[2].style.transform = navLinks.classList.contains('open') ? 'translateY(-7px) rotate(-45deg)' : '';
  });
}

// ── Active nav link ──────────────────────────────────────────────
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPath || (currentPath === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ── Quote form submission (Apps Script endpoint) ─────────────────
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbzAgVBZv6bc2ncRZ9oyFfzPvODm4Kdua9xZYCOi8fWaUG-JAotfX_LuK5fDm80BPn52/exec';

  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn        = quoteForm.querySelector('button[type="submit"]');
    const successMsg = document.getElementById('form-success');
    const errorMsg   = document.getElementById('form-error');

    btn.textContent = 'Sending...';
    btn.disabled    = true;
    if (successMsg) successMsg.style.display = 'none';
    if (errorMsg)   errorMsg.style.display   = 'none';

    // Collect form data — handle checkboxes as array
    const formData = new FormData(quoteForm);
    const data = Object.fromEntries(formData);
    // Services: collect all checked checkboxes into an array
    data.services = formData.getAll('services');
    data.source = data.source || 'Website Form';
    data.timestamp = new Date().toISOString();
    data.source    = 'website-quote-form';

    try {
      // Apps Script requires no-cors + text/plain to avoid preflight rejection.
      // Data is still JSON in the body — doPost parses it correctly.
      await fetch(ENDPOINT, {
        method:  'POST',
        mode:    'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body:    JSON.stringify(data)
      });
      // no-cors means we can't read the response — but if fetch didn't throw,
      // the request reached the server. Show success and reset.
      quoteForm.reset();
      if (successMsg) successMsg.style.display = 'block';
      btn.textContent = 'Quote Sent! ✓';
      btn.style.background = '#2d6a2d';
    } catch (err) {
      if (errorMsg) errorMsg.style.display = 'block';
      btn.textContent = 'Get a Free Quote →';
      btn.disabled    = false;
    }
  });
}

// ── Scroll animation ─────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
