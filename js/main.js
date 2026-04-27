// ===========================================
// NexaFlow AI — Interactions & micro-animations
// ===========================================

// Mobile nav toggle
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('is-open'));
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('is-open'));
    });
  }
})();

// Active nav link
(() => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('is-active');
    }
  });
})();

// FAQ accordion
(() => {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('is-open'));
      if (!open) item.classList.add('is-open');
    });
  });
})();

// Pricing toggle
(() => {
  const toggle = document.querySelector('.pricing-toggle');
  if (!toggle) return;
  const buttons = toggle.querySelectorAll('button');
  const prices = document.querySelectorAll('[data-price-monthly]');
  buttons.forEach(b => {
    b.addEventListener('click', () => {
      buttons.forEach(x => x.classList.remove('is-active'));
      b.classList.add('is-active');
      const mode = b.dataset.mode;
      prices.forEach(p => {
        const m = p.dataset.priceMonthly;
        const y = p.dataset.priceYearly;
        p.firstChild.nodeValue = mode === 'yearly' ? y : m;
        const small = p.querySelector('small');
        if (small) small.textContent = mode === 'yearly' ? '/mo billed yearly' : '/month';
      });
    });
  });
})();

// Reveal-on-scroll
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// Card spotlight (mouse-tracked highlight)
(() => {
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.addEventListener('pointermove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
})();

// Counting-up stat numbers
(() => {
  const stats = document.querySelectorAll('[data-count]');
  if (!stats.length || !('IntersectionObserver' in window)) return;
  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1600;
    const start = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const value = target * ease(t);
      el.textContent = prefix + value.toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  stats.forEach(s => io.observe(s));
})();

// Testimonial carousel
(() => {
  const carousel = document.querySelector('.t-carousel');
  if (!carousel) return;
  const track = carousel.querySelector('.t-track');
  const slides = carousel.querySelectorAll('.t-slide');
  const dotsWrap = carousel.querySelector('.t-dots');
  if (!track || !slides.length || !dotsWrap) return;

  let index = 0;
  let timer;

  // Build dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    b.addEventListener('click', () => go(i, true));
    dotsWrap.appendChild(b);
  });

  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsWrap.querySelectorAll('button').forEach((b, i) => b.classList.toggle('is-active', i === index));
  };

  const next = () => {
    index = (index + 1) % slides.length;
    update();
  };

  const go = (i, manual) => {
    index = i;
    update();
    if (manual) restart();
  };

  const restart = () => {
    clearInterval(timer);
    timer = setInterval(next, 5500);
  };

  update();
  restart();

  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', restart);
})();

// Magnetic primary buttons (subtle)
(() => {
  const buttons = document.querySelectorAll('.btn--primary');
  buttons.forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
})();

// Header on scroll
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Contact form
(() => {
  const form = document.querySelector('.form');
  const success = document.querySelector('.form-success');
  if (!form || !success) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.classList.add('is-visible');
    form.reset();
    setTimeout(() => success.classList.remove('is-visible'), 6000);
  });
})();

// Newsletter form (blog page)
(() => {
  document.querySelectorAll('form[data-newsletter]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const btn = f.querySelector('button');
      if (btn) btn.textContent = 'Subscribed ✓';
      f.reset();
    });
  });
})();

// Footer year
(() => {
  document.querySelectorAll('#year').forEach(y => y.textContent = new Date().getFullYear());
})();
