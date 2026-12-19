/**
 * ASNEL-Logistiek - Main Application Logic
 */

let currentLang = 'nl'; // Default Dutch

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initBookingForm();
  initFAQ();
  initMobileMenu();
  initScrollEffects();
  initScrollReveal();
});

/* ==========================================================
   1. MULTILINGUAL ENGINE (NL / EN / AR)
   ========================================================== */
function initLanguage() {
  const savedLang = localStorage.getItem('asnel_lang') || 'nl';
  setLanguage(savedLang);

  // Toggle buttons
  const langToggles = document.querySelectorAll('.lang-toggle-btn');
  langToggles.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang) {
        setLanguage(selectedLang);
      }
    });
  });
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('asnel_lang', lang);

  // Set document language and text direction (RTL for Arabic)
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  // Update text elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Page title and search description
  const tr = translations[lang];
  if (tr.meta_title) document.title = tr.meta_title;
  const metaDesc = document.getElementById('meta-description');
  if (metaDesc && tr.meta_description) metaDesc.setAttribute('content', tr.meta_description);

  // Image alt texts
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (tr[key]) el.setAttribute('alt', tr[key]);
  });

  // Pre-filled WhatsApp message and e-mail subject
  document.querySelectorAll('[data-i18n-wa-text]').forEach(el => {
    const key = el.getAttribute('data-i18n-wa-text');
    if (!tr[key]) return;
    const base = el.getAttribute('href').split('?')[0];
    el.setAttribute('href', `${base}?text=${encodeURIComponent(tr[key])}`);
  });
  document.querySelectorAll('[data-i18n-mail-subject]').forEach(el => {
    const key = el.getAttribute('data-i18n-mail-subject');
    if (!tr[key]) return;
    const address = el.getAttribute('href').replace(/^mailto:/, '').split('?')[0];
    el.setAttribute('href', `mailto:${address}?subject=${encodeURIComponent(tr[key])}`);
  });

  // Update input placeholders with data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Update toggle button states
  document.querySelectorAll('.lang-btn-nl').forEach(el => {
    if (lang === 'nl') {
      el.classList.add('bg-white', 'text-asnel-navy', 'shadow-sm', 'font-bold');
      el.classList.remove('text-slate-400', 'text-slate-500');
    } else {
      el.classList.remove('bg-white', 'text-asnel-navy', 'shadow-sm', 'font-bold');
      el.classList.add('text-slate-400');
    }
  });

  document.querySelectorAll('.lang-btn-en').forEach(el => {
    if (lang === 'en') {
      el.classList.add('bg-white', 'text-asnel-navy', 'shadow-sm', 'font-bold');
      el.classList.remove('text-slate-400', 'text-slate-500');
    } else {
      el.classList.remove('bg-white', 'text-asnel-navy', 'shadow-sm', 'font-bold');
      el.classList.add('text-slate-400');
    }
  });

  document.querySelectorAll('.lang-btn-ar').forEach(el => {
    if (lang === 'ar') {
      el.classList.add('bg-white', 'text-asnel-navy', 'shadow-sm', 'font-bold');
      el.classList.remove('text-slate-400', 'text-slate-500');
    } else {
      el.classList.remove('bg-white', 'text-asnel-navy', 'shadow-sm', 'font-bold');
      el.classList.add('text-slate-400');
    }
  });

}

/* ==========================================================
   2. REQUEST FORM -> opens the visitor's e-mail program
   (No data is sent to a server; the visitor sends the e-mail.)
   ========================================================== */
const REQUEST_EMAIL = 'asnel.logistiek@gmail.com';

function initBookingForm() {
  const form = document.getElementById('booking-quote-form');
  if (!form) return;

  const val = (id) => (document.getElementById(id)?.value || '').trim();

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const urgencySelect = document.getElementById('form-urgency');
    const urgencyText = urgencySelect ? urgencySelect.options[urgencySelect.selectedIndex].text : '';

    const tr = translations[currentLang] || translations.nl;
    const body = [
      `${tr.mail_name}: ${val('form-name')}`,
      `${tr.mail_company}: ${val('form-company') || '-'}`,
      `${tr.mail_phone}: ${val('form-phone')}`,
      `${tr.mail_email}: ${val('form-email')}`,
      '',
      `${tr.mail_pickup}: ${val('form-pickup')}`,
      `${tr.mail_delivery}: ${val('form-delivery')}`,
      `${tr.mail_when}: ${urgencyText}`,
      `${tr.mail_goods}: ${val('form-goods')}`,
      '',
      `${tr.mail_notes}: ${val('form-notes') || '-'}`
    ].join('\n');

    const subject = `${tr.mail_subject} - ${val('form-name')}`;
    window.location.href = `mailto:${REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const modal = document.getElementById('success-modal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  });

  const closeModalBtn = document.getElementById('close-modal-btn');
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      const modal = document.getElementById('success-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }
}

/* ==========================================================
   3. FAQ ACCORDION
   ========================================================== */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isOpen = !answer.classList.contains('hidden');

        // Close all
        document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden'));
        document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('rotate-180'));

        if (!isOpen) {
          answer.classList.remove('hidden');
          icon.classList.add('rotate-180');
        }
      });
    }
  });
}

/* ==========================================================
   4. MOBILE NAVIGATION
   ========================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navbar = document.getElementById('main-navbar');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  if (!toggleBtn || !mobileMenu) return;

  // Fill the rest of the screen below the navbar (top bar may still be visible above it)
  const fitHeight = () => {
    const navBottom = navbar ? navbar.getBoundingClientRect().bottom : 80;
    mobileMenu.style.height = `${window.innerHeight - navBottom}px`;
  };

  const setOpen = (open) => {
    mobileMenu.classList.toggle('hidden', !open);
    iconOpen?.classList.toggle('hidden', open);
    iconClose?.classList.toggle('hidden', !open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) fitHeight();
  };

  toggleBtn.addEventListener('click', () => setOpen(mobileMenu.classList.contains('hidden')));
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1280) setOpen(false);
    else if (!mobileMenu.classList.contains('hidden')) fitHeight();
  });
}

/* ==========================================================
   5. SCROLL EFFECTS
   ========================================================== */
function initScrollEffects() {
  const navbar = document.getElementById('main-navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('shadow-md', 'bg-white/98');
      navbar?.classList.remove('bg-white/90');
    } else {
      navbar?.classList.remove('shadow-md');
      navbar?.classList.add('bg-white/90');
    }
  });
}

/* ==========================================================
   SCROLL REVEAL ANIMATIONS (all sections + footer)
   ========================================================== */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const STAGGER = 110; // ms between siblings
  const MAX_DELAY = 550;

  const mark = (el, variant = '', delay = 0) => {
    if (!el || el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    if (variant) el.classList.add(variant);
    el.style.setProperty('--reveal-delay', `${Math.min(delay, MAX_DELAY)}ms`);
  };

  const staggerChildren = (parent, variant = '') => {
    [...parent.children].forEach((child, i) => mark(child, variant, i * STAGGER));
  };

  // Columns layouts (lg:col-span-*) slide in from the sides, card grids stagger up
  const handleGrid = (grid) => {
    const items = [...grid.children];
    const isColumns = items.length === 2 && items.every(c => /lg:col-span-/.test(c.className));
    if (isColumns) {
      mark(items[0], 'reveal-left', 0);
      mark(items[1], 'reveal-right', 150);
    } else {
      staggerChildren(grid);
    }
  };

  document.querySelectorAll('section, footer').forEach(section => {
    const container = section.querySelector(':scope > div');
    if (!container) return;

    [...container.children].forEach(block => {
      if (block.classList.contains('grid')) {
        handleGrid(block);
        // Banner wrappers that hold an inner grid
      } else if (block.querySelector(':scope > .grid')) {
        mark(block, 'reveal-zoom');
      } else if (block.classList.contains('space-y-4')) {
        staggerChildren(block); // FAQ list
      } else {
        mark(block);
      }
    });
  });

  // Hero: stagger the left column contents for a nicer intro
  const heroLeft = document.querySelector('#home .lg\\:col-span-7');
  if (heroLeft) {
    heroLeft.classList.remove('reveal', 'reveal-left');
    heroLeft.style.removeProperty('--reveal-delay');
    staggerChildren(heroLeft);
  }

  // Replays every time: animates in when entering (from below when scrolling down,
  // from above when scrolling up) and resets once it fully leaves the viewport.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const el = entry.target;
      if (entry.isIntersecting) {
        el.classList.add('is-visible');
      } else {
        const exitedAbove = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
        el.classList.toggle('reveal-from-top', exitedAbove);
        el.classList.remove('is-visible');
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
