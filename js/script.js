// ============================
// ALHAWAJ TECH - Main JS File
// ============================

document.addEventListener('DOMContentLoaded', function () {

  // Navbar Sticky
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled','shadow-2xl');
    } else {
      navbar?.classList.remove('scrolled','shadow-2xl');
    }
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  const closeIcon = document.getElementById('closeIcon');

  menuBtn?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
    menuIcon?.classList.toggle('hidden');
    closeIcon?.classList.toggle('hidden');
  });

  document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu?.classList.add('hidden');
      menuIcon?.classList.remove('hidden');
      closeIcon?.classList.add('hidden');
    });
  });

  // Smooth Scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // Back To Top
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop?.classList.remove('opacity-0','pointer-events-none');
      backToTop?.classList.add('opacity-100');
    } else {
      backToTop?.classList.add('opacity-0','pointer-events-none');
      backToTop?.classList.remove('opacity-100');
    }
  });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Dark/Light Mode
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const sunIcon = document.getElementById('sunIcon');
  const moonIcon = document.getElementById('moonIcon');
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    html.classList.add('dark');
    sunIcon?.classList.remove('hidden');
    moonIcon?.classList.add('hidden');
  }
  themeToggle?.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    sunIcon?.classList.toggle('hidden', !isDark);
    moonIcon?.classList.toggle('hidden', isDark);
  });

  // Scroll Animations
  const animatedEls = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('animated'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  animatedEls.forEach(el => observer.observe(el));

  // Counter Animation
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000, step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { el.textContent = target + suffix; clearInterval(timer); }
      else { el.textContent = Math.floor(current) + suffix; }
    }, 16);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { animateCounter(entry.target); counterObserver.unobserve(entry.target); } });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

  // Testimonials Slider
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  let current = 0, autoSlide;
  function showSlide(idx) {
    slides.forEach((s, i) => { s.classList.toggle('opacity-100', i === idx); s.classList.toggle('opacity-0', i !== idx); s.style.display = i === idx ? 'block' : 'none'; });
    dots.forEach((d, i) => { d.classList.toggle('bg-red-600', i === idx); d.classList.toggle('bg-gray-300', i !== idx); });
    current = idx;
  }
  if (slides.length > 0) {
    showSlide(0);
    autoSlide = setInterval(() => showSlide((current + 1) % slides.length), 5000);
    document.getElementById('nextSlide')?.addEventListener('click', () => { clearInterval(autoSlide); showSlide((current + 1) % slides.length); autoSlide = setInterval(() => showSlide((current + 1) % slides.length), 5000); });
    document.getElementById('prevSlide')?.addEventListener('click', () => { clearInterval(autoSlide); showSlide((current - 1 + slides.length) % slides.length); autoSlide = setInterval(() => showSlide((current + 1) % slides.length), 5000); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { clearInterval(autoSlide); showSlide(i); autoSlide = setInterval(() => showSlide((current + 1) % slides.length), 5000); }));
  }

  // Portfolio Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');
      const filter = btn.getAttribute('data-filter');
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) { item.style.display = 'block'; }
        else { item.style.display = 'none'; }
      });
    });
  });

  // Portfolio Modal
  const modal = document.getElementById('portfolioModal');
  const modalClose = document.getElementById('modalClose');
  document.querySelectorAll('.portfolio-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.portfolio-item');
      if (!card) return;
      document.getElementById('modalTitle').textContent = card.getAttribute('data-title') || '';
      document.getElementById('modalDesc').textContent = card.getAttribute('data-desc') || '';
      document.getElementById('modalCategory').textContent = card.getAttribute('data-category') || '';
      modal?.classList.remove('hidden'); modal?.classList.add('flex'); document.body.style.overflow = 'hidden';
    });
  });
  function closeModal() { modal?.classList.add('hidden'); modal?.classList.remove('flex'); document.body.style.overflow = ''; }
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    const fields = [{ id: 'name', min: 2, label: 'Name' }, { id: 'email', email: true, label: 'Email' }, { id: 'subject', min: 3, label: 'Subject' }, { id: 'message', min: 10, label: 'Message' }];
    fields.forEach(f => {
      const el = document.getElementById(f.id), err = document.getElementById(f.id + 'Error');
      if (!el) return;
      const val = el.value.trim();
      if (!val) { showError(el, err, f.label + ' is required.'); valid = false; }
      else if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { showError(el, err, 'Enter a valid email.'); valid = false; }
      else if (f.min && val.length < f.min) { showError(el, err, f.label + ' must be at least ' + f.min + ' chars.'); valid = false; }
      else { clearError(el, err); }
    });
    if (valid) {
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = '✓ Message Sent!'; btn.classList.add('bg-green-600');
      setTimeout(() => { btn.textContent = 'Send Message'; btn.classList.remove('bg-green-600'); contactForm.reset(); }, 3000);
    }
  });
  function showError(el, errEl, msg) { el?.classList.add('border-red-500'); if (errEl) errEl.textContent = msg; }
  function clearError(el, errEl) { el?.classList.remove('border-red-500'); if (errEl) errEl.textContent = ''; }

  // Newsletter
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const ei = this.querySelector('input[type="email"]'), btn = this.querySelector('button[type="submit"]');
      if (!ei?.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ei.value)) { ei?.classList.add('border-red-500'); return; }
      ei?.classList.remove('border-red-500');
      const orig = btn.textContent; btn.textContent = '✓ Subscribed!'; btn.classList.add('bg-green-500');
      setTimeout(() => { btn.textContent = orig; btn.classList.remove('bg-green-500'); ei.value = ''; }, 3000);
    });
  });

  // Career Form
  const careerForm = document.getElementById('careerForm');
  careerForm?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    btn.textContent = '✓ Application Submitted!'; btn.classList.add('bg-green-600');
    setTimeout(() => { btn.textContent = 'Submit Application'; btn.classList.remove('bg-green-600'); careerForm.reset(); }, 3000);
  });

  // Typed Text Hero
  const typedEl = document.getElementById('typedText');
  if (typedEl) {
    const words = ['Innovation', 'Excellence', 'Growth', 'Success'];
    let wordIdx = 0, charIdx = 0, deleting = false;
    function type() {
      const word = words[wordIdx];
      typedEl.textContent = deleting ? word.substring(0, charIdx--) : word.substring(0, charIdx++);
      let delay = deleting ? 60 : 120;
      if (!deleting && charIdx === word.length + 1) { delay = 1800; deleting = true; }
      else if (deleting && charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; delay = 400; }
      setTimeout(type, delay);
    }
    type();
  }

  // Accordion
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling, icon = btn.querySelector('.accordion-icon');
      const isOpen = !content.classList.contains('hidden');
      document.querySelectorAll('.accordion-content').forEach(c => c.classList.add('hidden'));
      document.querySelectorAll('.accordion-icon').forEach(i => i.textContent = '+');
      if (!isOpen) { content.classList.remove('hidden'); if (icon) icon.textContent = '−'; }
    });
  });

});
