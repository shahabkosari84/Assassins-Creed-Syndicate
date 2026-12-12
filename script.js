document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => setTimeout(() => preloader.classList.add('done'), 450));
  setTimeout(() => preloader.classList.add('done'), 2200);

  // Scroll reveal: sections emerge as if memories are being synchronized.
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Mobile navigation.
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mainNav.classList.remove('open')));

  // Dark / light mode. Dark is the intended default.
  const themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼';
  });

  // Spoiler section stays hidden until the reader chooses to reveal it.
  const spoilerToggle = document.getElementById('spoilerToggle');
  const spoilerContent = document.getElementById('spoilerContent');
  spoilerToggle.addEventListener('click', () => {
    const open = spoilerToggle.getAttribute('aria-pressed') !== 'true';
    spoilerToggle.setAttribute('aria-pressed', String(open));
    spoilerContent.hidden = !open;
    if (open) setTimeout(() => spoilerContent.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  });

  // Pointer glow and gentle parallax, disabled on touch devices.
  const glow = document.querySelector('.cursor-glow');
  if (window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
    const parallax = document.querySelector('[data-parallax]');
    window.addEventListener('scroll', () => {
      const amount = Math.min(window.scrollY * Number(parallax.dataset.parallax), 110);
      parallax.style.transform = `translateY(${amount}px)`;
    }, { passive: true });
  }

  // Subtle 3D tilt for character cards.
  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => card.style.transform = '');
    });
  }

  // Image archive lightbox.
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.archive-item').forEach(item => item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.full;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }));
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // Back-to-top control.
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 650), { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Stagger cards for a more cinematic entrance.
  document.querySelectorAll('.mechanic-grid .mechanic, .archive-grid .archive-item').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 90}ms`;
  });
});