// ============================================
// SHARED JS — Demo Suite
// ============================================

// Scroll reveal
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// Active nav link
function initNav() {
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.style.color = '#111';
    }
  });
}

// Onboarding form stepper
function initStepper() {
  window.go = function(from, to) {
    document.getElementById('step-' + from).classList.remove('active');
    document.getElementById('step-' + to).classList.add('active');
    const total = document.querySelectorAll('.progress-seg').length;
    for (let i = 1; i <= total; i++) {
      document.getElementById('seg' + i).classList.toggle('done', i <= to);
    }
    window.scrollTo({ top: document.getElementById('onboarding-form').offsetTop - 100, behavior: 'smooth' });
  };

  window.submitForm = function() {
    document.getElementById('form-wrap').style.display = 'none';
    document.getElementById('success').classList.add('show');
  };
}

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNav();
  if (document.getElementById('onboarding-form')) initStepper();
});