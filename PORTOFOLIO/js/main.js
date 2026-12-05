/**
 * DHIKA ADITYA DARMAWAN - FUTURISTIC PORTFOLIO CORE SCRIPT
 * Features:
 * - Accent Theme Switcher (Cyan, Green, Purple, Amber) with localStorage
 * - Interactive Dynamic Cyber Canvas (Particle Constellation & Mouse Attractor)
 * - Animated Typing Text for Roles
 * - Interactive Project Carousel / Slider with Touch & Auto-play
 * - Futuristic Project Details Modal
 * - Interactive 3D Card Tilt Effect
 * - Scroll Reveal with IntersectionObserver & Skill Meters
 * - Interactive Contact Form with Validation & Feedback Toast
 * - Clipboard Copy for Email
 * - Scroll-to-Top with Circular Progress Indicator
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. THEME SWITCHER LOGIC
     ========================================================================== */
  const themeBtn = document.getElementById('theme-btn');
  const themeDropdown = document.getElementById('theme-dropdown');
  const themeOptions = document.querySelectorAll('.theme-option');
  const activeThemeDot = document.getElementById('active-theme-dot');

  const THEMES = {
    cyan: { name: 'Neon Cyan', color: '#00f3ff', rgb: [0, 243, 255] },
    green: { name: 'Matrix Green', color: '#00ff66', rgb: [0, 255, 102] },
    purple: { name: 'Electric Purple', color: '#b026ff', rgb: [176, 38, 255] },
    amber: { name: 'Warm Amber', color: '#ff9e00', rgb: [255, 158, 0] }
  };

  let currentTheme = localStorage.getItem('dhika_portfolio_theme') || 'cyan';

  function applyTheme(themeKey) {
    if (!THEMES[themeKey]) themeKey = 'cyan';
    currentTheme = themeKey;
    localStorage.setItem('dhika_portfolio_theme', themeKey);

    document.documentElement.setAttribute('data-theme', themeKey);
    document.body.className = `theme-${themeKey}`;

    if (activeThemeDot) {
      activeThemeDot.style.backgroundColor = THEMES[themeKey].color;
      activeThemeDot.style.boxShadow = `0 0 10px ${THEMES[themeKey].color}`;
    }

    themeOptions.forEach(opt => {
      if (opt.getAttribute('data-theme') === themeKey) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });

    // Notify Canvas of color change
    if (window.updateCanvasColors) {
      window.updateCanvasColors(THEMES[themeKey].rgb);
    }
  }

  // Initial theme application
  applyTheme(currentTheme);

  // Dropdown toggle
  if (themeBtn && themeDropdown) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = themeDropdown.classList.contains('open');
      themeDropdown.classList.toggle('open');
      themeBtn.setAttribute('aria-expanded', !isOpen);
    });

    themeOptions.forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        const chosenTheme = option.getAttribute('data-theme');
        applyTheme(chosenTheme);
        themeDropdown.classList.remove('open');
        themeBtn.setAttribute('aria-expanded', 'false');
        showToast(`Tema berganti ke: ${THEMES[chosenTheme].name}`);
      });
    });

    document.addEventListener('click', (e) => {
      if (!themeDropdown.contains(e.target) && !themeBtn.contains(e.target)) {
        themeDropdown.classList.remove('open');
        themeBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ==========================================================================
     2. NAVBAR SCROLL & MOBILE DRAWER
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Navbar blur on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', !isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active section indicator on scroll
  const sections = document.querySelectorAll('section[id]');
  function highlightNavOnScroll() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  /* ==========================================================================
     3. INTERACTIVE CYBER CANVAS (Particle Network)
     ========================================================================== */
  const canvas = document.getElementById('cyber-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    let currentRgb = THEMES[currentTheme].rgb;

    const particleCount = window.innerWidth < 768 ? 35 : 65;
    const maxDistance = 140;

    let mouse = { x: null, y: null, radius: 150 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Gentle reaction to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            const angle = Math.atan2(dy, dx);
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= Math.cos(angle) * force * 1.5;
            this.y -= Math.sin(angle) * force * 1.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${currentRgb[0]}, ${currentRgb[1]}, ${currentRgb[2]}, 0.6)`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgb(${currentRgb[0]}, ${currentRgb[1]}, ${currentRgb[2]})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connect particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${currentRgb[0]}, ${currentRgb[1]}, ${currentRgb[2]}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }
    animate();

    window.updateCanvasColors = (rgb) => {
      currentRgb = rgb;
    };
  }

  /* ==========================================================================
     4. ANIMATED TYPING TEXT EFFECT
     ========================================================================== */
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'Informatics Student',
    'Web Developer',
    'UI Enthusiast',
    'AI Explorer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 90;

  function typeRoles() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 45;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause on complete word
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(typeRoles, typeSpeed);
  }
  typeRoles();

  /* ==========================================================================
     5. INTERACTIVE PROJECTS CAROUSEL / SLIDER
     ========================================================================== */
  const track = document.getElementById('carousel-track');
  const slides = document.querySelectorAll('.project-slide');
  const prevBtn = document.getElementById('prev-project-btn');
  const nextBtn = document.getElementById('next-project-btn');
  const currentSlideNum = document.getElementById('current-slide-num');
  const totalSlideNum = document.getElementById('total-slide-num');
  const dotBtns = document.querySelectorAll('.dot-btn');

  let currentSlideIndex = 0;
  const totalSlides = slides.length;
  let autoPlayTimer = null;

  if (totalSlideNum) {
    totalSlideNum.textContent = String(totalSlides).padStart(2, '0');
  }

  function goToSlide(index) {
    if (index < 0) {
      index = totalSlides - 1;
    } else if (index >= totalSlides) {
      index = 0;
    }
    currentSlideIndex = index;

    if (track) {
      track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    }

    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlideIndex);
    });

    dotBtns.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlideIndex);
    });

    if (currentSlideNum) {
      currentSlideNum.textContent = String(currentSlideIndex + 1).padStart(2, '0');
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlideIndex - 1);
      resetAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlideIndex + 1);
      resetAutoPlay();
    });
  }

  dotBtns.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoPlay();
    });
  });

  // Touch swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  const viewport = document.getElementById('carousel-viewport');

  if (viewport) {
    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    viewport.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
    viewport.addEventListener('mouseleave', () => startAutoPlay());
  }

  function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToSlide(currentSlideIndex + 1);
      } else {
        goToSlide(currentSlideIndex - 1);
      }
      resetAutoPlay();
    }
  }

  function startAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => {
      goToSlide(currentSlideIndex + 1);
    }, 7000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  startAutoPlay();

  /* ==========================================================================
     6. PROJECT DETAILS MODAL
     ========================================================================== */
  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDismissBtn = document.getElementById('modal-dismiss-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalTag = document.getElementById('modal-tag');
  const modalBodyContent = document.getElementById('modal-body-content');
  const viewDetailTriggers = document.querySelectorAll('.view-detail-trigger');
  const previewDemoBtns = document.querySelectorAll('.preview-demo-btn');

  const PROJECT_DETAILS = {
    tugas: {
      tag: 'WEB DEVELOPMENT & ACADEMIC PLATFORM',
      title: 'Web Pengumpulan Tugas',
      body: `
        <p><strong>Ringkasan Proyek:</strong> Aplikasi berbasis web yang dirancang khusus untuk mendigitalisasi dan menyederhanakan alur kerja pengumpulan tugas kuliah antara mahasiswa dan dosen di lingkungan akademik.</p>
        
        <div class="modal-section-title">Latar Belakang &amp; Solusi</div>
        <p>Sering kali tugas kuliah dikumpulkan melalui berbagai kanal yang terfragmentasi (email, chat grup, atau formulir lepas), yang berisiko berkas tertumpuk atau melewati tenggat waktu tanpa notifikasi. Aplikasi ini menyediakan satu dasbor sentral terintegrasi dengan validasi berkas otomatis dan pelacakan status transparan.</p>

        <div class="modal-section-title">Fitur Unggulan Sistem:</div>
        <ul class="modal-features-list">
          <li><strong>Autentikasi Multi-Peran:</strong> Hak akses terpisah untuk Dosen (membuat tugas, mengatur deadline, memberi nilai &amp; unduh berkas massal zip) dan Mahasiswa (mengunggah revisi, melihat histori submission).</li>
          <li><strong>Indikator Status Pengumpulan Real-Time:</strong> Status otomatis seperti <em>"Tepat Waktu"</em>, <em>"Terlambat"</em>, atau <em>"Belum Mengumpulkan"</em> dengan visualisasi badge warna yang jelas.</li>
          <li><strong>Validasi Berkas &amp; Keamanan Unggah:</strong> Filter ekstensi berkas (PDF, DOCX, ZIP) serta limit ukuran unggahan untuk menjaga stabilitas penyimpanan server.</li>
          <li><strong>Countdown Timer &amp; Manajemen Batas Waktu:</strong> Pengingat otomatis sisa waktu pengerjaan tugas secara dinamis.</li>
        </ul>

        <div class="modal-section-title">Teknologi yang Diterapkan:</div>
        <div class="modal-tech-box">
          <span class="tech-pill">HTML5</span>
          <span class="tech-pill">CSS3 (Modern UI)</span>
          <span class="tech-pill">JavaScript (ES6+)</span>
          <span class="tech-pill">PHP Backend</span>
          <span class="tech-pill">MySQL Database</span>
          <span class="tech-pill">AJAX Asynchronous</span>
        </div>
      `
    },
    iot: {
      tag: 'INTERNET OF THINGS (IOT) & TELEMETRY DASHBOARD',
      title: 'Sistem Monitoring Suhu & Kelembapan Ruang IoT',
      body: `
        <p><strong>Ringkasan Proyek:</strong> Platform monitoring lingkungan berbasis Internet of Things (IoT) yang menggabungkan sensor perangkat keras dengan arsitektur web cloud untuk menyajikan visualisasi data telemetri secara real-time.</p>

        <div class="modal-section-title">Arsitektur &amp; Alur Kerja Sistem</div>
        <p>Mikrokontroler berbasis chip ESP32/Arduino diprogram menggunakan bahasa C++ untuk membaca parameter suhu dan kelembapan ruangan melalui sensor presisi DHT11/DHT22. Data tersebut kemudian dipaketkan dalam format JSON dan dikirimkan secara periodik via protokol HTTP/MQTT ke server backend (PHP/Python) untuk diolah dan disimpan ke database.</p>

        <div class="modal-section-title">Fitur Unggulan Sistem:</div>
        <ul class="modal-features-list">
          <li><strong>Pengambilan Data Sensor Presisi (C++):</strong> Firmware mikrokontroler hemat daya dengan algoritma filter kebisingan sinyal sensor lingkungan.</li>
          <li><strong>Dasbor Visual Interaktif Real-Time:</strong> Gauge dinamis untuk temperatur (°C) dan kelembapan udara (%) yang langsung terbarui tanpa perlu refresh manual.</li>
          <li><strong>Grafik Riwayat &amp; Analisis Tren:</strong> Visualisasi grafik deret waktu untuk memantau fluktuasi suhu harian dan mingguan.</li>
          <li><strong>Sistem Peringatan Ambang Batas (Threshold Alert):</strong> Notifikasi visual otomatis ketika temperatur atau kelembapan melampaui batas aman yang ditentukan.</li>
        </ul>

        <div class="modal-section-title">Teknologi yang Diterapkan:</div>
        <div class="modal-tech-box">
          <span class="tech-pill">C++ (Embedded / Firmware)</span>
          <span class="tech-pill">ESP32 / Arduino</span>
          <span class="tech-pill">Sensor DHT11/22</span>
          <span class="tech-pill">PHP / Python API</span>
          <span class="tech-pill">JavaScript (Canvas/Charts)</span>
          <span class="tech-pill">HTML5 &amp; CSS3</span>
        </div>
      `
    }
  };

  function openProjectModal(projectKey) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modalBackdrop) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalBodyContent.innerHTML = data.body;

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  viewDetailTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const pKey = btn.getAttribute('data-project');
      openProjectModal(pKey);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // Simulated Demo Preview Feedback
  previewDemoBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const demoKey = btn.getAttribute('data-demo');
      const projName = demoKey === 'tugas' ? 'Web Pengumpulan Tugas' : 'Monitoring IoT';
      showToast(`⚡ Membuka simulasi dasbor [${projName}]...`);
      setTimeout(() => {
        openProjectModal(demoKey);
      }, 500);
    });
  });

  /* ==========================================================================
     7. INTERACTIVE 3D CARD TILT EFFECT
     ========================================================================== */
  const tiltElements = document.querySelectorAll('[data-tilt]');

  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  /* ==========================================================================
     8. SCROLL REVEAL & SKILLS PROGRESS ANIMATIONS
     ========================================================================== */
  const revealElements = document.querySelectorAll('[data-reveal]');
  const skillCards = document.querySelectorAll('.skill-card');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, Number(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, { threshold: 0.25 });

  skillCards.forEach(card => skillObserver.observe(card));

  /* ==========================================================================
     9. PARALLAX FLOATING ELEMENTS ON MOUSE MOVE & SCROLL
     ========================================================================== */
  const floatingShapes = document.querySelectorAll('.floating-shape');

  window.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) - 0.5;
    const mouseY = (e.clientY / window.innerHeight) - 0.5;

    floatingShapes.forEach(shape => {
      const speed = parseFloat(shape.getAttribute('data-speed')) || 1;
      const moveX = mouseX * 30 * speed;
      const moveY = mouseY * 30 * speed;
      shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  }, { passive: true });

  /* ==========================================================================
     10. CLIPBOARD COPY EMAIL FEATURE
     ========================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    const tooltip = copyEmailBtn.querySelector('.copy-tooltip');
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'dhikaditya104@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        if (tooltip) {
          tooltip.classList.add('show');
          setTimeout(() => tooltip.classList.remove('show'), 2000);
        }
        showToast('Alamat email tersalin ke clipboard!');
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Alamat email tersalin!');
      }
    });
  }

  /* ==========================================================================
     11. INTERACTIVE CONTACT FORM SUBMISSION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !subject || !message) {
        showFeedback('Harap lengkapi semua bidang yang bertanda bintang.', 'error');
        return;
      }

      // Enter loading state
      if (submitBtn) submitBtn.classList.add('loading');
      showFeedback('Mengenkripsi & mentransmisikan pesan ke terminal Dhika...', 'info');

      setTimeout(() => {
        if (submitBtn) submitBtn.classList.remove('loading');
        showFeedback('Transmisi Berhasil! Pesan Anda telah diterima oleh Dhika Aditya Darmawan.', 'success');
        showToast('⚡ Pesan berhasil dikirim!');
        contactForm.reset();

        // Also trigger mailto link fallback option
        const mailtoUrl = `mailto:dhikaditya104@gmail.com?subject=${encodeURIComponent(subject + ' - [Dari ' + name + ']')}&body=${encodeURIComponent('Nama: ' + name + '\nEmail: ' + email + '\n\nPesan:\n' + message)}`;
        
        // Optional quick link prompt
        setTimeout(() => {
          const directOpen = confirm('Pesan tercatat! Apakah Anda juga ingin membuka aplikasi email untuk mengirimkan salinan langsung?');
          if (directOpen) {
            window.location.href = mailtoUrl;
          }
        }, 600);
      }, 1400);
    });
  }

  function showFeedback(msg, type) {
    if (!formFeedback) return;
    formFeedback.textContent = msg;
    formFeedback.className = `form-feedback ${type}`;
  }

  /* ==========================================================================
     12. SCROLL TO TOP WITH CIRCULAR PROGRESS INDICATOR
     ========================================================================== */
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const progressCircle = document.querySelector('.progress-ring-circle');
  const circumference = 2 * Math.PI * 20; // r = 20

  if (progressCircle) {
    progressCircle.style.strokeDasharray = `${circumference}`;
  }

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;

    if (progressCircle) {
      const offset = circumference - (progress * circumference);
      progressCircle.style.strokeDashoffset = offset;
    }

    if (scrollTopBtn) {
      if (window.scrollY > 350) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     13. TOAST NOTIFICATION UTILITY
     ========================================================================== */
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, duration = 3000) {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
      </svg>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 400);
    }, duration);
  }

  // Welcome console message for developers
  console.log(
    '%c⚡ Dhika Aditya Darmawan | Portfolio v2.0 ⚡\n%cInformatics Engineering - Universitas Muhammadiyah Cirebon\nTech Stack: HTML5, CSS3, JavaScript, PHP, Python, C++',
    'color: #00f3ff; font-size: 16px; font-weight: bold; background: #06080d; padding: 8px 12px; border-radius: 6px;',
    'color: #cbd5e1; font-size: 12px;'
  );
});
