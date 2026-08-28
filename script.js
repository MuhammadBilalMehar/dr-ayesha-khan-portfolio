/* ==========================================================================
   Dr. Ayesha Khan — Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Sticky Navbar shadow ---------------- */
  const navbar = document.getElementById('navbar');
  const onScrollNav = () => {
    navbar.classList.toggle('shadow-md', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScrollNav);
  onScrollNav();

  /* ---------------- Mobile Menu ---------------- */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.classList.toggle('open');
    mobileMenu.style.maxHeight = isOpen ? mobileMenu.scrollHeight + 'px' : '0px';
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      mobileMenu.style.maxHeight = '0px';
    });
  });

  /* ---------------- Smooth Scroll ---------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------------- Scroll Reveal ---------------- */
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Animated Counters ---------------- */
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  /* ---------------- Treatment Filtering ---------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const treatmentCards = document.querySelectorAll('.treatment-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      treatmentCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-filter', !match);
      });
    });
  });

  /* ---------------- FAQ Accordion ---------------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------------- Testimonial Slider ---------------- */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  let currentSlide = 0;
  let sliderInterval;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('testimonial-dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
  const dots = document.querySelectorAll('.testimonial-dot');

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }
  function startAutoSlide() { sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 6000); }
  function resetAutoSlide() { clearInterval(sliderInterval); startAutoSlide(); }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoSlide(); });
    nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoSlide(); });
    startAutoSlide();
  }

  /* ---------------- Appointment Modal ---------------- */
  const bookingModal = document.getElementById('bookingModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const openTriggers = [
    document.getElementById('openBookingBtn'),
    document.getElementById('openBookingBtnMobile'),
    document.getElementById('openBookingBtnHero'),
    document.getElementById('openBookingBtnFooter')
  ].filter(Boolean);

  function openModal() {
    bookingModal.classList.remove('hidden');
    bookingModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    bookingModal.classList.add('hidden');
    bookingModal.classList.remove('flex');
    document.body.style.overflow = '';
  }
  openTriggers.forEach(btn => btn.addEventListener('click', openModal));
  closeModalBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------------- Form Validation Helper ---------------- */
  function validateForm(form, inputClass) {
    let valid = true;
    const name = form.querySelector('[name="name"]');
    const phone = form.querySelector('[name="phone"]');
    const email = form.querySelector('[name="email"]');

    if (name) {
      if (!name.value.trim()) { name.classList.add('error'); valid = false; }
      else name.classList.remove('error');
    }
    if (phone) {
      const phoneRegex = /^[+\d][\d\s()-]{6,}$/;
      if (!phoneRegex.test(phone.value.trim())) { phone.classList.add('error'); valid = false; }
      else phone.classList.remove('error');
    }
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) { email.classList.add('error'); valid = false; }
      else email.classList.remove('error');
    }
    return valid;
  }

  /* ---------------- Contact/Appointment Form (page section) ---------------- */
  const appointmentForm = document.getElementById('appointmentForm');
  const formSuccess = document.getElementById('formSuccess');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const valid = validateForm(appointmentForm, 'form-input');
      if (valid) {
        formSuccess.classList.remove('hidden');
        appointmentForm.reset();
        setTimeout(() => formSuccess.classList.add('hidden'), 6000);
      } else {
        formSuccess.classList.add('hidden');
      }
    });
    appointmentForm.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('input', () => input.classList.remove('error'));
    });
  }

  /* ---------------- Modal Form ---------------- */
  const modalForm = document.getElementById('modalForm');
  const modalSuccess = document.getElementById('modalSuccess');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const name = modalForm.querySelector('[name="name"]');
      const phone = modalForm.querySelector('[name="phone"]');

      if (!name.value.trim()) { name.classList.add('error'); valid = false; } else { name.classList.remove('error'); }
      const phoneRegex = /^[+\d][\d\s()-]{6,}$/;
      if (!phoneRegex.test(phone.value.trim())) { phone.classList.add('error'); valid = false; } else { phone.classList.remove('error'); }

      if (valid) {
        modalSuccess.classList.remove('hidden');
        modalForm.reset();
        setTimeout(() => { modalSuccess.classList.add('hidden'); closeModal(); }, 2200);
      } else {
        modalSuccess.classList.add('hidden');
      }
    });
    modalForm.querySelectorAll('.form-input-light').forEach(input => {
      input.addEventListener('input', () => input.classList.remove('error'));
    });
  }

  /* ---------------- Back To Top ---------------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) backToTop.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
    else backToTop.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

});
