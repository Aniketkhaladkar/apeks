/* ======================================================
   APEKS SOLTEK — SHARED JAVASCRIPT
   ====================================================== */

// Mark JS as ready so reveal animations can hide-then-fade-in.
// Without this class, all .reveal elements stay visible by default.
document.documentElement.classList.add('js-ready');

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // Scroll-triggered reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  // Nav background darkens on scroll
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.style.background = 'rgba(6, 44, 84, 0.98)';
      } else {
        nav.style.background = 'rgba(9, 64, 122, 0.96)';
      }
    });
  }
});

// Product filter logic (used on products page)
function filterProducts(category) {
  const cards = document.querySelectorAll('[data-cat]');
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(b => b.classList.toggle('active', b.dataset.filter === category));
  cards.forEach(card => {
    const show = category === 'all' || card.dataset.cat === category;
    card.style.display = show ? '' : 'none';
  });
}

// Lightbox for brochure pages
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
