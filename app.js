/* ===================================================
   PREMIUM AI ENGINEER PORTFOLIO — MAIN APP
   =================================================== */

import { profile } from './data/profile.js?v=4';
import { projects } from './data/projects.js?v=4';
import { skillCategories } from './data/skills.js?v=4';
import { education } from './data/education.js?v=4';
import { certifications } from './data/certifications.js?v=4';
import { experience } from './data/experience.js?v=4';

// ─── ICONS (SVG strings) ─────────────────────────────────────────
const icons = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
};

// ─── UTILITY ──────────────────────────────────────────────────────
function $(selector) {
  return document.querySelector(selector);
}
function $$(selector) {
  return document.querySelectorAll(selector);
}

// ─── NAVBAR ───────────────────────────────────────────────────────
function initNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobile-menu');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 40);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('navbar__mobile--open');
    hamburger.classList.toggle('navbar__hamburger--open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Active link on scroll
  const sections = $$('section[id]');
  const navLinks = $$('.navbar__link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        'navbar__link--active',
        link.getAttribute('href') === `#${current}`
      );
    });
  });
}

window.closeMobileMenu = function () {
  $('#mobile-menu').classList.remove('navbar__mobile--open');
  $('#hamburger').classList.remove('navbar__hamburger--open');
  $('#hamburger').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
};

// ─── HORIZONTAL SCROLLER ──────────────────────────────────────────
function initScroller(trackId, prevId, nextId) {
  const track = $(`#${trackId}`);
  const prevBtn = $(`#${prevId}`);
  const nextBtn = $(`#${nextId}`);

  if (!track || !prevBtn || !nextBtn) return;

  const scrollAmount = () => track.clientWidth * 0.8;

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
  });

  // Drag scroll
  let isDown = false;
  let startX, scrollLeft;

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
    }
  });
  track.addEventListener('pointerleave', () => {
    isDown = false;
    track.style.cursor = '';
  });
  track.addEventListener('pointerup', () => {
    isDown = false;
    track.style.cursor = '';
  });
  track.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  });

  // Keyboard navigation
  track.setAttribute('tabindex', '0');
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    }
  });
}

// ─── RENDER SKILLS ────────────────────────────────────────────────
function renderSkills() {
  if (!skillCategories.length) {
    $('#skills').classList.add('section--hidden');
    return;
  }

  const track = $('#skills-track');
  
  const cardsHtml = skillCategories
    .map(
      (cat) => `
    <div class="skill-card">
      <div class="skill-card__header">
        <div class="skill-card__icon">${cat.icon}</div>
        <h3 class="skill-card__title">${cat.name}</h3>
      </div>
      <div class="skill-card__body">
        ${cat.skills.map((skill) => `<span class="tech-tag">${skill}</span>`).join('')}
      </div>
    </div>
  `
    )
    .join('');

  // Duplicate for seamless marquee
  track.innerHTML = cardsHtml + cardsHtml;
}

// ─── RENDER PROJECTS ──────────────────────────────────────────────
function renderProjects() {
  if (!projects.length) {
    $('#projects').classList.add('section--hidden');
    return;
  }

  const track = $('#projects-track');
  
  const cardsHtml = projects
    .map(
      (p) => `
    <article class="project-card" data-project-id="${p.id}" tabindex="0" aria-label="View ${p.title} details">
      <div class="project-card__image">
        ${
          p.image
            ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
            : `<div class="project-card__image-placeholder">${p.number}</div>`
        }
      </div>
      <div class="project-card__body">
        <div class="project-card__number">PROJECT ${p.number}</div>
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.description}</p>
        <div class="project-card__tags">
          ${p.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-card__links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" class="project-card__link btn-link" onclick="event.stopPropagation()">${icons.github} GitHub</a>` : ''}
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="project-card__link btn-link" onclick="event.stopPropagation()">${icons.external} Demo</a>` : ''}
        </div>
      </div>
    </article>
  `
    )
    .join('');

  // Duplicate for seamless marquee
  track.innerHTML = cardsHtml + cardsHtml;

  // Card click → modal
  track.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.projectId);
      openProjectModal(id);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const id = parseInt(card.dataset.projectId);
        openProjectModal(id);
      }
    });
  });
}

// ─── PROJECT MODAL ────────────────────────────────────────────────
function openProjectModal(id) {
  const project = projects.find((p) => p.id === id);
  if (!project) return;

  const overlay = $('#project-modal-overlay');
  const content = $('#modal-content');

  content.innerHTML = `
    <div class="modal__number">PROJECT ${project.number}</div>
    <h2 class="modal__title">${project.title}</h2>
    <div class="modal__tags">
      ${project.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
    </div>
    ${project.overview ? `<div class="modal__section"><h3 class="modal__section-title">Overview</h3><p>${project.overview}</p></div>` : ''}
    ${project.problem ? `<div class="modal__section"><h3 class="modal__section-title">Problem</h3><p>${project.problem}</p></div>` : ''}
    ${project.solution ? `<div class="modal__section"><h3 class="modal__section-title">Solution</h3><p>${project.solution}</p></div>` : ''}
    ${project.architecture ? `<div class="modal__section"><h3 class="modal__section-title">Architecture</h3><p>${project.architecture}</p></div>` : ''}
    ${
      project.highlights && project.highlights.length
        ? `<div class="modal__section"><h3 class="modal__section-title">Key Features</h3><ul>${project.highlights.map((h) => `<li>${h}</li>`).join('')}</ul></div>`
        : ''
    }
    ${
      project.challenges && project.challenges.length
        ? `<div class="modal__section"><h3 class="modal__section-title">Challenges</h3><ul>${project.challenges.map((c) => `<li>${c}</li>`).join('')}</ul></div>`
        : ''
    }
    ${
      project.learned && project.learned.length
        ? `<div class="modal__section"><h3 class="modal__section-title">What I Learned</h3><ul>${project.learned.map((l) => `<li>${l}</li>`).join('')}</ul></div>`
        : ''
    }
    <div class="modal__actions">
      ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn--primary">${icons.github} View on GitHub</a>` : ''}
      ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn--secondary">${icons.external} Live Demo</a>` : ''}
    </div>
  `;

  overlay.classList.add('modal-overlay--open');
  document.body.style.overflow = 'hidden';

  // Focus trap
  $('#modal-close').focus();
}

function closeProjectModal() {
  $('#project-modal-overlay').classList.remove('modal-overlay--open');
  document.body.style.overflow = '';
}

function initModal() {
  $('#modal-close').addEventListener('click', closeProjectModal);
  $('#project-modal-overlay').addEventListener('click', (e) => {
    if (e.target === $('#project-modal-overlay')) {
      closeProjectModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

// ─── RENDER EDUCATION ─────────────────────────────────────────────
function renderEducation() {
  if (!education.length) {
    $('#education').classList.add('section--hidden');
    return;
  }

  const track = $('#education-track');
  track.innerHTML = education
    .map(
      (edu) => `
    <div class="education-card">
      <h3 class="education-card__degree">${edu.degree}</h3>
      <div class="education-card__field">${edu.field}</div>
      <div class="education-card__institution">${edu.institution}</div>
      <div class="education-card__duration">${edu.startDate} — ${edu.endDate}</div>
      ${edu.grade ? `<div class="education-card__grade">${edu.grade}</div>` : ''}
      ${edu.description ? `<p class="education-card__desc">${edu.description}</p>` : ''}
      ${
        edu.coursework && edu.coursework.length
          ? `<div class="education-card__coursework">${edu.coursework.map((c) => `<span class="tech-tag">${c}</span>`).join('')}</div>`
          : ''
      }
    </div>
  `
    )
    .join('');

  initScroller('education-track', 'education-prev', 'education-next');
}

// ─── RENDER CERTIFICATIONS ────────────────────────────────────────
function renderCertifications() {
  if (!certifications.length) {
    $('#certifications').classList.add('section--hidden');
    return;
  }

  const track = $('#certifications-track');
  track.innerHTML = certifications
    .map(
      (cert) => `
    <div class="cert-card">
      <h3 class="cert-card__title">${cert.title}</h3>
      <div class="cert-card__issuer">${cert.issuer}</div>
      <div class="cert-card__date">${cert.issueDate}</div>
      ${
        cert.skills && cert.skills.length
          ? `<div class="cert-card__skills">${cert.skills.map((s) => `<span class="tech-tag">${s}</span>`).join('')}</div>`
          : ''
      }
      ${cert.credentialUrl ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener" class="cert-card__link">${icons.external} View Credential</a>` : ''}
    </div>
  `
    )
    .join('');

  initScroller('certifications-track', 'certifications-prev', 'certifications-next');
}

// ─── RENDER EXPERIENCE ────────────────────────────────────────────
function renderExperience() {
  if (!experience.length) {
    $('#experience').classList.add('section--hidden');
    return;
  }

  const track = $('#experience-track');
  track.innerHTML = experience
    .map(
      (exp) => `
    <div class="exp-card">
      <div class="exp-card__type">${exp.type}</div>
      <h3 class="exp-card__role">${exp.role}</h3>
      <div class="exp-card__org">${exp.organization}</div>
      <div class="exp-card__date">${exp.startDate} — ${exp.endDate}</div>
      <p class="exp-card__desc">${exp.description}</p>
      <div class="exp-card__tech">
        ${exp.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
    </div>
  `
    )
    .join('');

  initScroller('experience-track', 'experience-prev', 'experience-next');
}

// ─── RENDER CONTACT INFO ─────────────────────────────────────────
function renderContactInfo() {
  const contactInfo = $('#contact-info');
  contactInfo.innerHTML = `
    <a href="${profile.social.github}" target="_blank" rel="noopener" class="contact__info-item">
      ${icons.github}
      <span>GitHub</span>
    </a>
    <a href="${profile.social.linkedin}" target="_blank" rel="noopener" class="contact__info-item">
      ${icons.linkedin}
      <span>LinkedIn</span>
    </a>
    <a href="${profile.social.email}" class="contact__info-item">
      ${icons.mail}
      <span>${profile.email}</span>
    </a>
  `;
}

// ─── RENDER FOOTER SOCIALS ────────────────────────────────────────
function renderFooterSocials() {
  const container = $('#footer-socials');
  container.innerHTML = `
    <a href="${profile.social.github}" target="_blank" rel="noopener" class="footer__social" aria-label="GitHub">${icons.github}</a>
    <a href="${profile.social.linkedin}" target="_blank" rel="noopener" class="footer__social" aria-label="LinkedIn">${icons.linkedin}</a>
    <a href="${profile.social.email}" class="footer__social" aria-label="Email">${icons.mail}</a>
  `;
}

// ─── CONTACT FORM ─────────────────────────────────────────────────
function initContactForm() {
  const form = $('#contact-form');
  const status = $('#form-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset errors
    $$('.form-error').forEach((el) => el.classList.remove('form-error--visible'));

    const name = $('#contact-name').value.trim();
    const email = $('#contact-email').value.trim();
    const message = $('#contact-message').value.trim();
    let hasError = false;

    if (!name) {
      $('#error-name').classList.add('form-error--visible');
      hasError = true;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $('#error-email').classList.add('form-error--visible');
      hasError = true;
    }
    if (!message) {
      $('#error-message').classList.add('form-error--visible');
      hasError = true;
    }

    if (hasError) return;

    // Show loading
    status.className = 'form-status form-status--loading';
    status.textContent = 'Sending message...';
    $('#contact-submit').disabled = true;

    // Submit natively to FormSubmit to handle initial activation properly
    form.submit();
  });
}

// ─── RESUME LINKS ─────────────────────────────────────────────────
function initResumeLinks() {
  const resumeUrl = profile.resumeUrl || '#';
  ['#resume-download-hero', '#resume-view', '#resume-download'].forEach((sel) => {
    const el = $(sel);
    if (el) el.href = resumeUrl;
  });
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  $$('.reveal').forEach((el) => observer.observe(el));
}

// ─── YEAR ─────────────────────────────────────────────────────────
function setYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
}

// ─── NAVBAR SOCIALS (from profile data) ───────────────────────────
function updateNavbarSocials() {
  const actions = $('#navbar-actions');
  if (!actions) return;
  const links = actions.querySelectorAll('.navbar__social-link');
  if (links[0]) links[0].href = profile.social.github;
  if (links[1]) links[1].href = profile.social.linkedin;
}

// ─── TERMINAL TYPING ANIMATION ────────────────────────────────────
function initTerminalAnimation() {
  const cmdEl = $('#terminal-cmd');
  const cursorEl = $('#terminal-cursor');
  const outputEl = $('#terminal-output');
  const finalLine = $('#terminal-final');

  if (!cmdEl || !outputEl) return;

  const command = 'whoami --full';
  const outputLines = [
    { label: 'NAME:', value: 'ARMAAN ALAM', accent: false },
    { label: 'ROLE:', value: 'AI ENGINEER & SOFTWARE DEVELOPER', accent: false },
    { label: 'MINDSET:', value: 'BUILD FROM FIRST PRINCIPLES', accent: false },
    { label: 'INTERESTS:', value: 'REVERSE ENGINEERING, SYSTEMS, INTELLIGENCE', accent: false },
    { label: 'SPECIALTY:', value: 'AI SYSTEMS & MACHINE LEARNING', accent: false },
    { label: 'FOCUS:', value: 'SYSTEM DESIGN & SOFTWARE ARCHITECTURE', accent: false },
    { label: 'APPROACH:', value: 'UNDERSTAND → EXPERIMENT → BUILD', accent: false },
    { label: 'LOC:', value: 'MUMBAI, INDIA', accent: false },
    { label: 'STATUS:', value: profile.availability || 'AVAILABLE', accent: true },
  ];

  let charIndex = 0;
  const typingDelay = 80;
  const lineRevealDelay = 200;

  // Phase 1: Type command
  function typeCommand() {
    if (charIndex < command.length) {
      cmdEl.textContent += command[charIndex];
      charIndex++;
      setTimeout(typeCommand, typingDelay + Math.random() * 40);
    } else {
      // Hide cursor after typing done
      cursorEl.style.display = 'none';
      setTimeout(revealOutput, 400);
    }
  }

  // Phase 2: Reveal output lines
  function revealOutput() {
    // Add blank line first
    const blank = document.createElement('div');
    blank.style.height = '12px';
    outputEl.appendChild(blank);

    outputLines.forEach((line, i) => {
      setTimeout(() => {
        const lineEl = document.createElement('div');
        lineEl.className = 'terminal__output-line';
        lineEl.style.animationDelay = `${i * 0.05}s`;

        const labelSpan = `<span class="terminal__label">${line.label}</span>`;
        const valueClass = line.accent ? 'terminal__value terminal__value--accent' : 'terminal__value';
        const valueSpan = `<span class="${valueClass}">${line.value}</span>`;

        lineEl.innerHTML = `${labelSpan} ${valueSpan}`;
        outputEl.appendChild(lineEl);

        // After last line, show final prompt
        if (i === outputLines.length - 1) {
          setTimeout(() => {
            if (finalLine) finalLine.style.display = 'flex';
          }, 300);
        }
      }, i * lineRevealDelay);
    });
  }

  // Start after a brief delay for the hero to animate in
  setTimeout(typeCommand, 1200);
}

// ─── THEME TOGGLE ─────────────────────────────────────────────────
function initThemeToggle() {
  const html = document.documentElement;
  const toggle = $('#theme-toggle');
  if (!toggle) return;

  // Restore saved preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    html.setAttribute('data-theme', 'light');
  }

  toggle.addEventListener('click', () => {
    const isLight = html.getAttribute('data-theme') === 'light';
    if (isLight) {
      html.removeAttribute('data-theme');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('portfolio-theme', 'light');
    }
  });
}

// ─── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  renderSkills();
  renderProjects();
  renderEducation();
  renderCertifications();
  renderExperience();
  renderContactInfo();
  renderFooterSocials();
  initModal();
  initContactForm();
  initResumeLinks();
  initScrollReveal();
  updateNavbarSocials();
  setYear();
  initTerminalAnimation();
});
