/* ==========================================================================
   AI და თანამედროვე ტექნოლოგიების ცენტრი — ინტერაქტიული ლოგიკა (Vanilla JS)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'ai_center_registrations_v1';

  const TRACK_LABELS = {
    'ai-ml': 'AI და მანქანური სწავლება',
    'nlp-cv': 'ნეირონული ქსელები და NLP',
    'robotics': 'რობოტიკა და IoT სისტემები',
    'cyber-cloud': 'კიბერუსაფრთხოება და Cloud AI'
  };

  const COURSE_SYLLABI = {
    'ai-ml': {
      title: 'AI და მანქანური სწავლება',
      meta: '9 თვე • 72 სესია • ჰიბრიდული',
      audience: 'დამწყები და საშუალო დონის დეველოპერები, ანალიტიკოსები და სტუდენტები, რომლებსაც სურთ AI/ML ინჟინრის კარიერის დაწყება.',
      schedule: 'კვირაში 2 სესია (2.5 სთ) + 1 ღია მენტორინგის საათი. ჰიბრიდული ფორმატი (კამპუსი ან ონლაინ + HD ჩანაწერები).',
      modules: [
        { name: 'Python და მონაცემთა ინჟინერია', desc: 'NumPy, Pandas, SQL, მონაცემთა გაწმენდა და ვიზუალიზაციის პრაქტიკები.' },
        { name: 'მათემატიკა და სტატისტიკა ML-ისთვის', desc: 'წრფივი ალგებრა, ალბათობის თეორია, ოპტიმიზაცია და ჰიპოთეზების ტესტირება.' },
        { name: 'კლასიკური მანქანური სწავლება', desc: 'რეგრესია, კლასიფიკაცია, ანსამბლური მოდელები (XGBoost, LightGBM) და Feature Engineering.' },
        { name: 'ღრმა სწავლება PyTorch-ით', desc: 'ნეირონული ქსელების წვრთნა, რეგულარიზაცია და GPU ოპტიმიზაცია.' },
        { name: 'MLOps და პროდუქციული დეპლოიმენტი', desc: 'FastAPI, Docker, MLflow, მოდელის მონიტორინგი და CI/CD ავტომატიზაცია.' }
      ],
      projects: [
        'საკრედიტო რისკების პროგნოზირების სისტემა',
        'რეკომენდაციების AI ძრავა ელ-კომერციისთვის',
        'სრული MLOps API კონტეინერიზებული პლატფორმა'
      ]
    },
    'nlp-cv': {
      title: 'ნეირონული ქსელები და NLP',
      meta: '10 თვე • 80 სესია • გაღრმავებული',
      audience: 'Python-ის საბაზისო ცოდნის მქონე სპეციალისტები, რომლებსაც სურთ LLM, RAG, AI აგენტებისა და Computer Vision სისტემების აგება.',
      schedule: 'კვირაში 2 სესია (3 სთ) + ყოველკვირეული კოდის რევიუ. გაღრმავებული ფორმატი ცენტრის GPU კლასტერზე წვდომით.',
      modules: [
        { name: 'ღრმა ნეირონული არქიტექტურები', desc: 'CNN, ResNet, Attention მექანიზმები და თანამედროვე ოპტიმიზატორები.' },
        { name: 'Transformer-ები და ენობრივი მოდელები', desc: 'ტოკენიზაცია, Embeddings, BERT/GPT არქიტექტურები და ქართული ტექსტის დამუშავება.' },
        { name: 'LLM Fine-Tuning და RAG სისტემები', desc: 'LoRA/QLoRA, ვექტორული ბაზები, ჰალუცინაციების შემცირება და შეფასების მეტრიკები.' },
        { name: 'მულტიაგენტური AI სისტემები', desc: 'Tool Calling, მეხსიერება, სამუშაო პროცესების ორკესტრაცია და უსაფრთხოება.' },
        { name: 'კომპიუტერული ხედვა და მულტიმოდალობა', desc: 'ობიექტების დეტექცია (YOLO), სეგმენტაცია და Vision-Language მოდელები.' }
      ],
      projects: [
        'ქართულენოვანი კორპორატიული RAG ასისტენტი',
        'რეალურ დროში ვიდეო-ანალიტიკის Vision მოდელი',
        'ავტონომიური მულტიაგენტური კვლევის პლატფორმა'
      ]
    },
    'robotics': {
      title: 'რობოტიკა და IoT სისტემები',
      meta: '8 თვე • 64 სესია • ლაბორატორიული',
      audience: 'ინჟინერიით, ელექტრონიკითა და ავტონომიური სისტემებით დაინტერესებული სტუდენტები და ტექ-ენთუზიასტები.',
      schedule: 'კვირაში 2 ლაბორატორიული სესია კამპუსში (2.5 სთ) სპეციალურ რობოტიკისა და IoT სტენდებზე.',
      modules: [
        { name: 'ელექტრონიკა და მიკროკონტროლერები', desc: 'ESP32, STM32, სენსორები, აქტუატორები და PWM/I2C/SPI პროტოკოლები.' },
        { name: 'Embedded C++ და IoT არქიტექტურა', desc: 'რეალურ დროში მართვა, MQTT ტელემეტრია და ენერგოეფექტური ქსელები.' },
        { name: 'ROS 2 და რობოტის კინემატიკა', desc: 'ნოდები, თოფიკები, სიმულაცია Gazebo-ში და მანიპულატორის მართვა.' },
        { name: 'Edge AI და ავტონომიური ნავიგაცია', desc: 'NVIDIA Jetson-ზე მოდელების გაშვება, SLAM რუკების აგება და დაბრკოლებების არიდება.' }
      ],
      projects: [
        'ჭკვიანი IoT გარემოს მონიტორინგის ქსელი',
        'Edge AI კამერით აღჭურვილი ავტონომიური როვერი',
        'ინდუსტრიული ავტომატიზაციის პროტოტიპი'
      ]
    },
    'cyber-cloud': {
      title: 'კიბერუსაფრთხოება და Cloud AI',
      meta: '7 თვე • 56 სესია • ინტენსიური',
      audience: 'IT სპეციალისტები, სისტემური ადმინისტრატორები და დამწყებები, რომლებსაც სურთ ღრუბლოვანი ინფრასტრუქტურის დაცვა და DevSecOps.',
      schedule: 'კვირაში 2 ინტენსიური სესია (2.5 სთ) + პრაქტიკული CTF სავარჯიშოები იზოლირებულ ლაბორატორიაში.',
      modules: [
        { name: 'ქსელებისა და Linux სისტემების უსაფრთხოება', desc: 'TCP/IP ანალიზი, Firewall-ები, IAM პოლიტიკები და სისტემების გამკვრივება.' },
        { name: 'Cloud არქიტექტურა და Kubernetes', desc: 'Docker, Kubernetes უსაფრთხოება, Infrastructure as Code და Zero-Trust მიდგომა.' },
        { name: 'პენეტრაციული ტესტირება და OWASP', desc: 'ვებ-აპლიკაციების სისუსტეების აღმოჩენა, API დაცვა და უსაფრთხო კოდირება.' },
        { name: 'AI საფრთხეების დეტექცია და DevSecOps', desc: 'SIEM ავტომატიზაცია, ანომალიების ML დეტექცია, LLM უსაფრთხოება და ინციდენტებზე რეაგირება.' }
      ],
      projects: [
        'Zero-Trust Kubernetes კლასტერის დაცვა',
        'AI-ზე დაფუძნებული ქსელური ანომალიების დეტექტორი',
        'სრული DevSecOps უსაფრთხოების პაიპლაინი'
      ]
    }
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    initBackgroundCanvas();
    initNavigation();
    initHeroSlider();
    initScrollReveal();
    initCounters();
    initCardTilt();
    initSyllabusModal();
    initFaqAccordion();
    initRegistrationPage();
  });

  /* ========================================================================
     1. ფონური ნეირონული ნაწილაკების Canvas ანიმაცია
     ======================================================================== */
  function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let animationId = null;
    const mouse = { x: null, y: null, radius: 145 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function createParticles() {
      const count = width < 768 ? 34 : width < 1200 ? 52 : 68;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.9 + 1.1,
        hue: Math.random() > 0.45 ? '0, 240, 255' : '139, 92, 246'
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 768 ? 115 : 145;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (mouse.x !== null && mouse.y !== null) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < mouse.radius && dist > 0) {
              const force = (mouse.radius - dist) / mouse.radius;
              p.x += (dx / dist) * force * 0.9;
              p.y += (dy / dist) * force * 0.9;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, 0.72)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion && !document.hidden) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !prefersReducedMotion && !animationId) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    });

    resize();
    drawFrame();
  }

  /* ========================================================================
     2. Sticky Header, Dropdown მენიუ და მობილური ნავიგაცია
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');
    const dropdown = document.getElementById('directionsDropdown');
    const dropdownTrigger = document.getElementById('dropdownTrigger');

    if (header) {
      const updateHeaderScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 18);
      };
      updateHeaderScroll();
      window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    }

    function setDropdownState(isOpen) {
      if (!dropdown || !dropdownTrigger) return;
      dropdown.classList.toggle('open', isOpen);
      dropdownTrigger.setAttribute('aria-expanded', String(isOpen));
    }

    function setMobileMenuState(isOpen) {
      if (!mobileToggle || !mainNav) return;
      mainNav.classList.toggle('mobile-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.setAttribute('aria-label', isOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა');
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (!isOpen) {
        setDropdownState(false);
      }
    }

    if (dropdown && dropdownTrigger) {
      dropdownTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !dropdown.classList.contains('open');
        setDropdownState(willOpen);
      });

      document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
          setDropdownState(false);
        }
      });
    }

    if (mobileToggle && mainNav) {
      mobileToggle.addEventListener('click', () => {
        const willOpen = !mainNav.classList.contains('mobile-open');
        setMobileMenuState(willOpen);
      });

      mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          if (window.innerWidth <= 900) {
            setMobileMenuState(false);
          } else {
            setDropdownState(false);
          }
        });
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && mainNav.classList.contains('mobile-open')) {
          setMobileMenuState(false);
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDropdownState(false);
        if (mainNav && mainNav.classList.contains('mobile-open')) {
          setMobileMenuState(false);
        }
      }
    });
  }

  /* ========================================================================
     3. ინტერაქტიული Hero სლაიდერი (ჰორიზონტალური ტრეკი, პროგრეს-ბარი, swipe)
     ======================================================================== */
  function initHeroSlider() {
    const slider = document.getElementById('heroSlider');
    if (!slider) return;

    const viewport = slider.querySelector('.slides-viewport');
    const slides = Array.from(slider.querySelectorAll('.hero-slide'));
    const dots = Array.from(slider.querySelectorAll('.slider-dot'));
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const progressBar = document.getElementById('sliderProgressBar');
    const counterEl = document.getElementById('sliderCounter');

    if (slides.length === 0) return;

    const AUTOPLAY_MS = 6000;
    let currentIndex = 0;
    let elapsedMs = 0;
    let lastTimestamp = null;
    let isPaused = false;
    let rafId = null;

    function formatIndex(num) {
      return String(num + 1).padStart(2, '0');
    }

    function updateCounter() {
      if (counterEl) {
        counterEl.textContent = `${formatIndex(currentIndex)} / ${formatIndex(slides.length - 1)}`;
      }
    }

    function goToSlide(targetIndex) {
      const nextIndex = (targetIndex + slides.length) % slides.length;
      if (nextIndex === currentIndex) {
        elapsedMs = 0;
        if (progressBar) progressBar.style.width = '0%';
        return;
      }

      slides[currentIndex].classList.remove('active');
      slides[nextIndex].classList.add('active');

      if (viewport) {
        viewport.style.transform = `translateX(-${nextIndex * 100}%)`;
      }

      dots.forEach((dot, idx) => {
        const isActive = idx === nextIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });

      currentIndex = nextIndex;
      elapsedMs = 0;
      if (progressBar) progressBar.style.width = '0%';
      updateCounter();
    }

    function tick(timestamp) {
      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
      }
      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (!isPaused && !document.hidden) {
        elapsedMs += delta;
        const pct = Math.min((elapsedMs / AUTOPLAY_MS) * 100, 100);
        if (progressBar) {
          progressBar.style.width = `${pct.toFixed(2)}%`;
        }
        if (elapsedMs >= AUTOPLAY_MS) {
          goToSlide(currentIndex + 1);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.slideTo);
        if (!Number.isNaN(idx)) goToSlide(idx);
      });
    });

    slider.addEventListener('mouseenter', () => { isPaused = true; });
    slider.addEventListener('mouseleave', () => { isPaused = false; });
    slider.addEventListener('focusin', () => { isPaused = true; });
    slider.addEventListener('focusout', (e) => {
      if (!slider.contains(e.relatedTarget)) {
        isPaused = false;
      }
    });

    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        goToSlide(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        goToSlide(currentIndex + 1);
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });

    updateCounter();
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('beforeunload', () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  }

  /* ========================================================================
     4. Scroll Reveal ანიმაციები (IntersectionObserver)
     ======================================================================== */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (elements.length === 0) return;

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -36px 0px'
    });

    elements.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     5. სტატისტიკის ციფრების Counter ანიმაცია
     ======================================================================== */
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (counters.length === 0) return;

    function formatNumber(val) {
      return val >= 1000 ? val.toLocaleString('en-US') : String(val);
    }

    function animateCounter(el) {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';

      if (prefersReducedMotion) {
        el.textContent = `${formatNumber(target)}${suffix}`;
        return;
      }

      const duration = 1650;
      const startTime = performance.now();

      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${formatNumber(current)}${suffix}`;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      }

      window.requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach((counter) => observer.observe(counter));
  }

  /* ========================================================================
     6. 3D Tilt და Spotlight Hover ეფექტი ბარათებზე
     ======================================================================== */
  function initCardTilt() {
    if (prefersReducedMotion || !window.matchMedia('(hover: hover)').matches) {
      return;
    }

    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        const rotateY = ((x / rect.width) - 0.5) * 8;
        const rotateX = ((0.5 - (y / rect.height))) * 8;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ========================================================================
     7. დეტალური სილაბუსის მოდალი (index.html)
     ======================================================================== */
  function initSyllabusModal() {
    const modal = document.getElementById('syllabusModal');
    const triggers = document.querySelectorAll('[data-syllabus]');
    if (!modal || triggers.length === 0) return;

    const metaBadge = document.getElementById('syllabusMetaBadge');
    const titleEl = document.getElementById('syllabusModalTitle');
    const audienceEl = document.getElementById('syllabusAudience');
    const scheduleEl = document.getElementById('syllabusSchedule');
    const modulesList = document.getElementById('syllabusModulesList');
    const projectsList = document.getElementById('syllabusProjectsList');
    const registerLink = document.getElementById('syllabusRegisterLink');
    const closeBtn = document.getElementById('syllabusCloseBtn');
    const dismissBtn = document.getElementById('syllabusDismissBtn');

    let lastFocusedTrigger = null;

    function openSyllabus(courseKey, triggerEl) {
      const data = COURSE_SYLLABI[courseKey];
      if (!data) return;

      lastFocusedTrigger = triggerEl || null;

      if (metaBadge) metaBadge.textContent = data.meta;
      if (titleEl) titleEl.textContent = data.title;
      if (audienceEl) audienceEl.textContent = data.audience;
      if (scheduleEl) scheduleEl.textContent = data.schedule;

      if (modulesList) {
        modulesList.textContent = '';
        data.modules.forEach((mod, idx) => {
          const item = document.createElement('div');
          item.className = 'syllabus-module-item';

          const num = document.createElement('span');
          num.className = 'module-num';
          num.textContent = String(idx + 1).padStart(2, '0');

          const body = document.createElement('div');
          const name = document.createElement('div');
          name.className = 'module-name';
          name.textContent = mod.name;

          const desc = document.createElement('div');
          desc.className = 'module-desc';
          desc.textContent = mod.desc;

          body.append(name, desc);
          item.append(num, body);
          modulesList.appendChild(item);
        });
      }

      if (projectsList) {
        projectsList.textContent = '';
        data.projects.forEach((proj) => {
          const chip = document.createElement('span');
          chip.className = 'syllabus-project-chip';
          chip.textContent = proj;
          projectsList.appendChild(chip);
        });
      }

      if (registerLink) {
        registerLink.setAttribute('href', `register.html?course=${encodeURIComponent(courseKey)}`);
      }

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (closeBtn) {
        window.setTimeout(() => closeBtn.focus(), 80);
      }
    }

    function closeSyllabus() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        openSyllabus(btn.dataset.syllabus, btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeSyllabus);
    if (dismissBtn) dismissBtn.addEventListener('click', closeSyllabus);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSyllabus();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeSyllabus();
      }
    });
  }

  /* ========================================================================
     8. FAQ ჩამოსაშლელი აკორდეონი (index.html)
     ======================================================================== */
  function initFaqAccordion() {
    const accordion = document.getElementById('faqAccordion');
    if (!accordion) return;

    const items = Array.from(accordion.querySelectorAll('.faq-item'));

    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const willOpen = !item.classList.contains('open');

        items.forEach((other) => {
          const otherBtn = other.querySelector('.faq-question');
          other.classList.remove('open');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (willOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ========================================================================
     9. რეგისტრაციის გვერდი (ვალიდაცია, ?course=, Anti-Bot, localStorage, მოდალი)
     ======================================================================== */
  function initRegistrationPage() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    const fields = {
      firstName: document.getElementById('firstName'),
      lastName: document.getElementById('lastName'),
      email: document.getElementById('email'),
      phone: document.getElementById('phone'),
      track: document.getElementById('track'),
      password: document.getElementById('password')
    };

    const passwordToggle = document.getElementById('passwordToggle');
    const strengthBox = document.getElementById('passwordStrengthBox');
    const strengthStatus = document.getElementById('strengthStatus');
    const critEls = {
      length: document.getElementById('critLength'),
      upper: document.getElementById('critUpper'),
      number: document.getElementById('critNumber'),
      special: document.getElementById('critSpecial')
    };

    const listEl = document.getElementById('registrationsList');
    const emptyEl = document.getElementById('emptyRegistrations');
    const countBadge = document.getElementById('regCountBadge');
    const clearAllBtn = document.getElementById('clearAllBtn');

    // Anti-Bot მოდალის ელემენტები
    const antiBotModal = document.getElementById('antiBotModal');
    const antiBotCloseBtn = document.getElementById('antiBotCloseBtn');
    const antiBotForm = document.getElementById('antiBotForm');
    const botChallengeView = document.getElementById('botChallengeView');
    const botVerifiedState = document.getElementById('botVerifiedState');
    const notRobotCheck = document.getElementById('notRobotCheck');
    const robotCheckLabel = document.getElementById('robotCheckLabel');
    const botQuestionText = document.getElementById('botQuestionText');
    const botRefreshBtn = document.getElementById('botRefreshBtn');
    const botAnswerInput = document.getElementById('botAnswerInput');
    const botErrorMsg = document.getElementById('botErrorMsg');

    // წარმატების მოდალის ელემენტები
    const modal = document.getElementById('successModal');
    const modalUserName = document.getElementById('modalUserName');
    const modalTrackName = document.getElementById('modalTrackName');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalDoneBtn = document.getElementById('modalDoneBtn');

    const touched = new Set();
    let pendingRegistration = null;
    let currentBotAnswer = 0;
    let botFinishTimer = null;

    // URL-დან კურსის ავტომატური არჩევა (?course=... ან ?track=...)
    const params = new URLSearchParams(window.location.search);
    const initialCourse = params.get('course') || params.get('track');
    if (initialCourse && TRACK_LABELS[initialCourse] && fields.track) {
      fields.track.value = initialCourse;
      validateField('track');
    }

    // ჰედერის Dropdown-იდან კურსის მყისიერი არჩევა რეგისტრაციის გვერდზე
    document.querySelectorAll('[data-select-course], [data-select-track]').forEach((item) => {
      item.addEventListener('click', (e) => {
        const selected = item.dataset.selectCourse || item.dataset.selectTrack;
        if (selected && TRACK_LABELS[selected] && fields.track) {
          e.preventDefault();
          fields.track.value = selected;
          touched.add('track');
          validateField('track');
          fields.track.focus();
        }
      });
    });

    // პაროლის ჩვენება/დამალვა
    if (passwordToggle && fields.password) {
      const eyeOpen = passwordToggle.querySelector('.eye-open');
      const eyeClosed = passwordToggle.querySelector('.eye-closed');
      passwordToggle.addEventListener('click', () => {
        const isHidden = fields.password.type === 'password';
        fields.password.type = isHidden ? 'text' : 'password';
        passwordToggle.setAttribute('aria-label', isHidden ? 'პაროლის დამალვა' : 'პაროლის ჩვენება');
        if (eyeOpen && eyeClosed) {
          eyeOpen.classList.toggle('hidden', isHidden);
          eyeClosed.classList.toggle('hidden', !isHidden);
        }
      });
    }

    // localStorage მართვა
    function getRegistrations() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    function saveRegistrations(items) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Storage quota ან შეზღუდული რეჟიმი
      }
    }

    // პაროლის სიმძლავრის ანალიზი
    function evaluatePasswordStrength(value) {
      const checks = {
        length: value.length >= 8,
        upper: /[A-Z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[^A-Za-z0-9\s]/.test(value)
      };

      const score = Object.values(checks).filter(Boolean).length;
      const labels = [
        'შეიყვანეთ პაროლი',
        'სუსტი',
        'საშუალო',
        'კარგი',
        'ძლიერი'
      ];

      if (strengthBox) {
        strengthBox.dataset.level = value.length === 0 ? '0' : String(Math.max(score, 1));
      }

      if (strengthStatus) {
        strengthStatus.textContent = value.length === 0 ? labels[0] : labels[Math.max(score, 1)];
      }

      Object.keys(checks).forEach((key) => {
        if (critEls[key]) {
          critEls[key].classList.toggle('met', checks[key]);
        }
      });

      return { score, checks };
    }

    // ველის ვალიდაცია ქართული შეტყობინებებით
    function validateField(name, showShake = false) {
      const input = fields[name];
      if (!input) return true;

      const group = input.closest('.form-group');
      const errorEl = document.getElementById(`${name}Error`);
      const value = input.value.trim();
      let errorMsg = '';

      if (name === 'firstName') {
        if (!value) {
          errorMsg = 'გთხოვთ შეიყვანოთ სახელი.';
        } else if (value.length < 2) {
          errorMsg = 'სახელი უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან.';
        } else if (!/^[\u10A0-\u10FFa-zA-Z\s'-]+$/.test(value)) {
          errorMsg = 'სახელი უნდა შეიცავდეს მხოლოდ ასოებს.';
        }
      } else if (name === 'lastName') {
        if (!value) {
          errorMsg = 'გთხოვთ შეიყვანოთ გვარი.';
        } else if (value.length < 2) {
          errorMsg = 'გვარი უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან.';
        } else if (!/^[\u10A0-\u10FFa-zA-Z\s'-]+$/.test(value)) {
          errorMsg = 'გვარი უნდა შეიცავდეს მხოლოდ ასოებს.';
        }
      } else if (name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!value) {
          errorMsg = 'გთხოვთ შეიყვანოთ ელფოსტის მისამართი.';
        } else if (!emailRegex.test(value)) {
          errorMsg = 'გთხოვთ შეიყვანოთ სწორი ელფოსტა (მაგ: user@example.ge).';
        } else {
          const exists = getRegistrations().some(
            (item) => item.email.toLowerCase() === value.toLowerCase()
          );
          if (exists) {
            errorMsg = 'ეს ელფოსტა უკვე დარეგისტრირებულია.';
          }
        }
      } else if (name === 'phone') {
        const digitsOnly = value.replace(/[\s\-()]/g, '');
        const validPhone = /^(\+?995\d{9}|0?\d{9})$/.test(digitsOnly);
        if (!value) {
          errorMsg = 'გთხოვთ შეიყვანოთ ტელეფონის ნომერი.';
        } else if (!validPhone) {
          errorMsg = 'შეიყვანეთ სწორი ფორმატი (მაგ: +995 555 12 34 56 ან 555 12 34 56).';
        }
      } else if (name === 'track') {
        if (!value || !TRACK_LABELS[value]) {
          errorMsg = 'გთხოვთ აირჩიოთ სასურველი მიმართულება.';
        }
      } else if (name === 'password') {
        const rawPwd = input.value;
        const { checks } = evaluatePasswordStrength(rawPwd);
        if (!rawPwd) {
          errorMsg = 'გთხოვთ შეიყვანოთ პაროლი.';
        } else if (!checks.length) {
          errorMsg = 'პაროლი უნდა შეიცავდეს მინიმუმ 8 სიმბოლოს.';
        } else if (!checks.number) {
          errorMsg = 'პაროლი უნდა შეიცავდეს მინიმუმ ერთ ციფრს.';
        }
      }

      if (group) {
        group.classList.toggle('is-invalid', Boolean(errorMsg));
        group.classList.toggle('is-valid', !errorMsg);
        if (errorMsg && showShake) {
          group.classList.remove('shake');
          void group.offsetWidth;
          group.classList.add('shake');
        }
      }

      if (errorEl) {
        errorEl.textContent = errorMsg;
      }

      input.setAttribute('aria-invalid', String(Boolean(errorMsg)));
      return !errorMsg;
    }

    // რეალურ დროში ვალიდაცია
    Object.entries(fields).forEach(([name, input]) => {
      if (!input) return;

      input.addEventListener('blur', () => {
        touched.add(name);
        validateField(name);
      });

      const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventType, () => {
        if (name === 'password') {
          evaluatePasswordStrength(input.value);
        }
        if (touched.has(name) || input.value.trim().length > 0) {
          touched.add(name);
          validateField(name);
        }
      });
    });

    // ბოლო რეგისტრაციების სიის რენდერინგი
    function renderRegistrations() {
      if (!listEl || !emptyEl || !countBadge) return;

      const items = getRegistrations();
      countBadge.textContent = String(items.length);
      emptyEl.classList.toggle('hidden', items.length > 0);
      if (clearAllBtn) {
        clearAllBtn.classList.toggle('hidden', items.length === 0);
      }

      listEl.textContent = '';

      items.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'reg-item';
        card.dataset.id = item.id;

        const avatar = document.createElement('div');
        avatar.className = 'reg-avatar';
        const initials = `${(item.firstName || '').charAt(0)}${(item.lastName || '').charAt(0)}`.toUpperCase() || 'AI';
        avatar.textContent = initials;

        const info = document.createElement('div');
        info.className = 'reg-info';

        const nameEl = document.createElement('div');
        nameEl.className = 'reg-name';
        nameEl.textContent = `${item.firstName} ${item.lastName}`;

        const trackEl = document.createElement('span');
        trackEl.className = 'reg-track';
        trackEl.textContent = item.trackLabel || TRACK_LABELS[item.track] || item.track;

        const meta = document.createElement('div');
        meta.className = 'reg-meta';

        const emailSpan = document.createElement('span');
        emailSpan.textContent = item.email;

        const phoneSpan = document.createElement('span');
        phoneSpan.textContent = item.phone;

        meta.append(emailSpan, phoneSpan);

        const timeEl = document.createElement('div');
        timeEl.className = 'reg-time';
        timeEl.textContent = `დარეგისტრირდა: ${item.createdAt}`;

        info.append(nameEl, trackEl, meta, timeEl);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'reg-delete-btn';
        deleteBtn.setAttribute('aria-label', `${item.firstName} ${item.lastName} — ჩანაწერის წაშლა`);
        deleteBtn.title = 'ჩანაწერის წაშლა';
        deleteBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6h12ZM10 11v6M14 11v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

        deleteBtn.addEventListener('click', () => {
          card.classList.add('removing');
          window.setTimeout(() => {
            const updated = getRegistrations().filter((entry) => entry.id !== item.id);
            saveRegistrations(updated);
            renderRegistrations();
            if (fields.email && fields.email.value.trim()) {
              validateField('email');
            }
          }, 260);
        });

        card.append(avatar, info, deleteBtn);
        listEl.appendChild(card);
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        saveRegistrations([]);
        renderRegistrations();
        if (fields.email && fields.email.value.trim()) {
          validateField('email');
        }
      });
    }

    // წარმატების მოდალის მართვა
    function openSuccessModal(fullName, trackLabel) {
      if (!modal) return;
      if (modalUserName) modalUserName.textContent = fullName;
      if (modalTrackName) modalTrackName.textContent = trackLabel;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (modalDoneBtn) {
        window.setTimeout(() => modalDoneBtn.focus(), 120);
      }
    }

    function closeSuccessModal() {
      if (!modal) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeSuccessModal);
    if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeSuccessModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSuccessModal();
      });
    }

    // Anti-Bot შემოწმების ლოგიკა
    function generateBotQuestion() {
      const useAddition = Math.random() >= 0.35;
      let a = 0;
      let b = 0;
      let questionStr = '';

      if (useAddition) {
        a = Math.floor(Math.random() * 9) + 2;
        b = Math.floor(Math.random() * 8) + 2;
        currentBotAnswer = a + b;
        questionStr = `რამდენია ${a} + ${b}?`;
      } else {
        a = Math.floor(Math.random() * 8) + 6;
        b = Math.floor(Math.random() * (a - 2)) + 1;
        currentBotAnswer = a - b;
        questionStr = `რამდენია ${a} − ${b}?`;
      }

      if (botQuestionText) {
        botQuestionText.textContent = questionStr;
      }
    }

    function openAntiBotModal() {
      if (!antiBotModal) return;

      if (botFinishTimer) {
        window.clearTimeout(botFinishTimer);
        botFinishTimer = null;
      }

      generateBotQuestion();

      if (notRobotCheck) notRobotCheck.checked = false;
      if (robotCheckLabel) robotCheckLabel.classList.remove('checked', 'shake');
      if (botAnswerInput) {
        botAnswerInput.value = '';
        botAnswerInput.classList.remove('is-error', 'shake');
      }
      if (botErrorMsg) botErrorMsg.textContent = '';
      if (botChallengeView) botChallengeView.classList.remove('hidden');
      if (botVerifiedState) botVerifiedState.classList.add('hidden');

      antiBotModal.classList.add('open');
      antiBotModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (notRobotCheck) {
        window.setTimeout(() => notRobotCheck.focus(), 100);
      }
    }

    function closeAntiBotModal() {
      if (!antiBotModal) return;
      if (botFinishTimer) {
        window.clearTimeout(botFinishTimer);
        botFinishTimer = null;
      }
      antiBotModal.classList.remove('open');
      antiBotModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function finalizeRegistration() {
      if (!pendingRegistration) return;

      const entry = pendingRegistration;
      pendingRegistration = null;

      const existing = getRegistrations();
      existing.unshift(entry);
      saveRegistrations(existing);
      renderRegistrations();

      // ფორმის გასუფთავება
      form.reset();
      touched.clear();
      evaluatePasswordStrength('');

      form.querySelectorAll('.form-group').forEach((group) => {
        group.classList.remove('is-valid', 'is-invalid', 'shake');
      });
      form.querySelectorAll('.error-msg').forEach((msg) => {
        msg.textContent = '';
      });
      if (fields.password && fields.password.type === 'text' && passwordToggle) {
        passwordToggle.click();
      }

      closeAntiBotModal();
      openSuccessModal(`${entry.firstName} ${entry.lastName}`, entry.trackLabel);
    }

    if (notRobotCheck && robotCheckLabel) {
      notRobotCheck.addEventListener('change', () => {
        robotCheckLabel.classList.toggle('checked', notRobotCheck.checked);
        if (notRobotCheck.checked && botErrorMsg) {
          botErrorMsg.textContent = '';
        }
      });
    }

    if (botRefreshBtn) {
      botRefreshBtn.addEventListener('click', () => {
        generateBotQuestion();
        if (botAnswerInput) {
          botAnswerInput.value = '';
          botAnswerInput.classList.remove('is-error');
          botAnswerInput.focus();
        }
        if (botErrorMsg) botErrorMsg.textContent = '';
      });
    }

    if (botAnswerInput) {
      botAnswerInput.addEventListener('input', () => {
        botAnswerInput.classList.remove('is-error');
        if (botErrorMsg) botErrorMsg.textContent = '';
      });
    }

    if (antiBotForm) {
      antiBotForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!notRobotCheck || !notRobotCheck.checked) {
          if (botErrorMsg) {
            botErrorMsg.textContent = 'გთხოვთ მონიშნოთ «მე არ ვარ რობოტი» ველი.';
          }
          if (robotCheckLabel) {
            robotCheckLabel.classList.remove('shake');
            void robotCheckLabel.offsetWidth;
            robotCheckLabel.classList.add('shake');
          }
          return;
        }

        const rawAns = botAnswerInput ? botAnswerInput.value.trim() : '';
        const parsedAns = Number(rawAns);

        if (!rawAns || Number.isNaN(parsedAns) || parsedAns !== currentBotAnswer) {
          if (botErrorMsg) {
            botErrorMsg.textContent = 'არასწორი პასუხია — გთხოვთ უპასუხოთ ახალ კითხვას.';
          }
          if (botAnswerInput) {
            botAnswerInput.value = '';
            botAnswerInput.classList.add('is-error');
            botAnswerInput.classList.remove('shake');
            void botAnswerInput.offsetWidth;
            botAnswerInput.classList.add('shake');
            botAnswerInput.focus();
          }
          generateBotQuestion();
          return;
        }

        // სწორი დადასტურება -> მწვანე ანიმირებული ეკრანი და რეგისტრაციის ავტო-დასრულება
        if (botChallengeView) botChallengeView.classList.add('hidden');
        if (botVerifiedState) botVerifiedState.classList.remove('hidden');

        botFinishTimer = window.setTimeout(() => {
          botFinishTimer = null;
          finalizeRegistration();
        }, 1050);
      });
    }

    if (antiBotCloseBtn) {
      antiBotCloseBtn.addEventListener('click', () => {
        pendingRegistration = null;
        closeAntiBotModal();
      });
    }

    if (antiBotModal) {
      antiBotModal.addEventListener('click', (e) => {
        if (e.target === antiBotModal) {
          pendingRegistration = null;
          closeAntiBotModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (antiBotModal && antiBotModal.classList.contains('open')) {
          pendingRegistration = null;
          closeAntiBotModal();
        } else if (modal && modal.classList.contains('open')) {
          closeSuccessModal();
        }
      }
    });

    // ფორმის გაგზავნა -> ჯერ ვალიდაცია, შემდეგ Anti-Bot შემოწმების გახსნა
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fieldNames = ['firstName', 'lastName', 'email', 'phone', 'track', 'password'];
      let firstInvalid = null;

      fieldNames.forEach((name) => {
        touched.add(name);
        const valid = validateField(name, true);
        if (!valid && !firstInvalid) {
          firstInvalid = fields[name];
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const now = new Date();
      const formattedTime = now.toLocaleString('ka-GE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      const trackValue = fields.track.value;
      const trackLabel = TRACK_LABELS[trackValue] || trackValue;

      pendingRegistration = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        firstName: fields.firstName.value.trim(),
        lastName: fields.lastName.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        track: trackValue,
        trackLabel,
        createdAt: formattedTime
      };

      if (antiBotModal) {
        openAntiBotModal();
      } else {
        finalizeRegistration();
      }
    });

    // საწყისი რენდერი
    renderRegistrations();
  }
})();
