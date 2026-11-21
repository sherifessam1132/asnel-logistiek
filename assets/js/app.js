/**
 * ASNEL Logistiek - Main Application Logic
 */

let currentLang = 'nl'; // Default Dutch

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initCalculator();
  initTracking();
  initBookingForm();
  initFAQ();
  initMobileMenu();
  initScrollEffects();
  initScrollReveal();
});

/* ==========================================================
   1. MULTILINGUAL ENGINE (NL / EN)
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

  // Refresh live calculator text with language units
  if (typeof runCalculation === 'function') {
    runCalculation();
  }

  // Re-run tracking display if active to update language strings
  const activeCode = document.getElementById('tracking-code-input')?.value;
  if (activeCode) {
    renderTracking(activeCode);
  }
}

/* ==========================================================
   2. INTERACTIVE QUOTE CALCULATOR
   ========================================================== */
function initCalculator() {
  const calcForm = document.getElementById('rate-calculator-form');
  const originInput = document.getElementById('calc-origin');
  const destInput = document.getElementById('calc-dest');
  const serviceInput = document.getElementById('calc-service');
  const cargoInput = document.getElementById('calc-cargo');

  // Quick destination chips
  document.querySelectorAll('.quick-city-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const city = chip.getAttribute('data-city');
      if (destInput) {
        destInput.value = city;
        runCalculation();
      }
    });
  });

  // Auto calculate on input change
  const calcInputs = [originInput, destInput, serviceInput, cargoInput];
  calcInputs.forEach(input => {
    if (input) {
      input.addEventListener('input', runCalculation);
      input.addEventListener('change', runCalculation);
    }
  });

  if (calcForm) {
    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runCalculation();
    });
  }

  // Pre-fill button from calculator to contact form
  const bookBtn = document.getElementById('calc-book-btn');
  if (bookBtn) {
    bookBtn.addEventListener('click', transferQuoteToBooking);
  }

  // Hero Quick Calculator
  const heroCalcForm = document.getElementById('hero-quick-calc-form');
  if (heroCalcForm) {
    heroCalcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const heroDest = document.getElementById('hero-calc-dest')?.value || '';
      const heroService = document.getElementById('hero-calc-service')?.value || 'express';
      
      if (destInput) destInput.value = heroDest;
      if (serviceInput) serviceInput.value = heroService;

      // Scroll to main calculator
      const calcSection = document.getElementById('calculator');
      if (calcSection) {
        calcSection.scrollIntoView({ behavior: 'smooth' });
        runCalculation();
      }
    });
  }

  // Expose to window for inline handlers
  window.runCalculation = runCalculation;

  // Run initial calculation
  runCalculation();
}

function runCalculation() {
  const origin = document.getElementById('calc-origin')?.value || 'Utrecht';
  const dest = document.getElementById('calc-dest')?.value || 'Amsterdam';
  const service = document.getElementById('calc-service')?.value || 'express';
  const cargo = document.getElementById('calc-cargo')?.value || 'small';

  const route = window.CourierCalculator.calculateDistance(origin, dest);
  const rates = window.CourierCalculator.computeRates(route.km, service, cargo);

  // Update DOM values
  const kmEl = document.getElementById('res-distance');
  const timeEl = document.getElementById('res-time');
  const baseEl = document.getElementById('res-base');
  const fuelEl = document.getElementById('res-fuel');
  const totalEl = document.getElementById('res-total');
  const totalInclVatEl = document.getElementById('res-total-vat');

  const isAR = currentLang === 'ar';
  const isNL = currentLang === 'nl';

  if (kmEl) kmEl.innerText = isAR ? `${rates.distanceKm} كم` : `${rates.distanceKm} km`;
  if (timeEl) timeEl.innerText = isAR ? `حوالي ${route.min} دقيقة` : (isNL ? `ca. ${route.min} min` : `approx. ${route.min} min`);
  if (baseEl) baseEl.innerText = `€ ${rates.baseRate}`;
  if (fuelEl) fuelEl.innerText = `€ ${rates.fuelSurcharge}`;
  if (totalEl) totalEl.innerText = `€ ${rates.totalExclVat}`;
  if (totalInclVatEl) {
    totalInclVatEl.innerText = isAR 
      ? `€ ${rates.totalInclVat} شامل الضريبة` 
      : (isNL ? `€ ${rates.totalInclVat} incl. BTW` : `€ ${rates.totalInclVat} incl. VAT`);
  }

  // Store current calculation in memory
  window.currentQuote = {
    origin,
    dest,
    service,
    cargo,
    rates,
    route
  };
}

function transferQuoteToBooking() {
  if (!window.currentQuote) return;
  const quote = window.currentQuote;

  const isAR = currentLang === 'ar';
  const isNL = currentLang === 'nl';

  const formPickup = document.getElementById('form-pickup');
  const formDelivery = document.getElementById('form-delivery');
  const formUrgency = document.getElementById('form-urgency');
  const formNotes = document.getElementById('form-notes');

  if (formPickup) formPickup.value = isAR ? `${quote.origin} (موقع الاستلام)` : `${quote.origin} (ophaallocatie)`;
  if (formDelivery) formDelivery.value = isAR ? `${quote.dest} (موقع التسليم)` : `${quote.dest} (afleverlocatie)`;
  if (formUrgency) {
    if (quote.service === 'express') formUrgency.value = 'direct';
    else if (quote.service === 'sameday') formUrgency.value = 'today';
    else formUrgency.value = 'scheduled';
  }
  if (formNotes) {
    formNotes.value = isAR
      ? `[حساب تلقائي للرحلة]: من ${quote.origin} إلى ${quote.dest} | ${quote.rates.distanceKm} كم | السعر التقديري: € ${quote.rates.totalExclVat} غير شامل الضريبة (€ ${quote.rates.totalInclVat} شامل الضريبة).`
      : `[Geautomatiseerde Berekening]: ${quote.origin} naar ${quote.dest} | ${quote.rates.distanceKm} km | Geschatte prijs indicatie: € ${quote.rates.totalExclVat} excl. BTW (€ ${quote.rates.totalInclVat} incl. BTW).`;
  }

  // Smooth scroll to form
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
    showToast(
      isAR
        ? "تم نقل تفاصيل الرحلة بنجاح إلى نموذج الحجز!"
        : (isNL 
            ? "Ritgegevens succesvol overgenomen naar het reserveringsformulier!" 
            : "Shipment details populated into booking form!"),
      "success"
    );

    // Pulse highlight the form
    const bookingCard = document.getElementById('booking-card');
    if (bookingCard) {
      bookingCard.classList.add('ring-4', 'ring-asnel-orange/50');
      setTimeout(() => {
        bookingCard.classList.remove('ring-4', 'ring-asnel-orange/50');
      }, 2000);
    }
  }
}

/* ==========================================================
   3. TRACK & TRACE SYSTEM
   ========================================================== */
function initTracking() {
  const trackBtn = document.getElementById('track-search-btn');
  const trackInput = document.getElementById('tracking-code-input');
  const container = document.getElementById('tracking-result-box');

  if (!container && !trackBtn) return;

  if (trackBtn) {
    trackBtn.addEventListener('click', () => {
      const code = trackInput?.value.trim();
      if (code) {
        renderTracking(code);
      } else {
        renderTracking('ASN-8921');
      }
    });
  }

  if (trackInput) {
    trackInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        trackBtn.click();
      }
    });
  }

  // Demo badges
  document.querySelectorAll('.demo-track-code').forEach(el => {
    el.addEventListener('click', () => {
      const code = el.getAttribute('data-code');
      if (trackInput) trackInput.value = code;
      renderTracking(code);
    });
  });

  // Hero Quick Track
  const heroTrackForm = document.getElementById('hero-quick-track-form');
  if (heroTrackForm) {
    heroTrackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const heroCode = document.getElementById('hero-track-input')?.value || 'ASN-8921';
      if (trackInput) trackInput.value = heroCode;
      
      const trackSection = document.getElementById('track-trace');
      if (trackSection) {
        trackSection.scrollIntoView({ behavior: 'smooth' });
        renderTracking(heroCode);
      }
    });
  }

  // Initial render with default code
  renderTracking('ASN-8921');
}

function renderTracking(code) {
  const data = window.CourierTracking.getTrackingInfo(code);
  const container = document.getElementById('tracking-result-box');
  if (!container) return;

  const isNL = currentLang === 'nl';
  const isAR = currentLang === 'ar';

  const statusText = isAR ? (data.statusAR || data.statusEN) : (isNL ? data.statusNL : data.statusEN);
  const etaText = isAR ? (data.etaAR || data.etaEN) : (isNL ? data.etaNL : data.etaEN);
  const originText = isAR ? (data.originAR || data.origin) : data.origin;
  const destinationText = isAR ? (data.destinationAR || data.destination) : data.destination;
  const driverText = isAR ? (data.driverAR || data.driver) : data.driver;

  // Build Step indicators
  let stepsHtml = '';
  const currentStep = data.currentStep || 3;

  data.events.forEach((ev, idx) => {
    const isCompleted = ev.step <= currentStep;
    const isCurrent = ev.step === currentStep;
    const label = isAR ? (ev.labelAR || ev.labelEN) : (isNL ? ev.labelNL : ev.labelEN);
    const timeDisplay = isAR ? (ev.timeAR || ev.time) : ev.time;

    stepsHtml += `
      <div class="flex items-start relative pb-6 group">
        <!-- Connecting Line -->
        ${idx < data.events.length - 1 ? `
          <div class="absolute tracking-timeline-line left-4 top-8 -bottom-2 w-0.5 ${isCompleted && !isCurrent ? 'bg-emerald-500' : 'bg-slate-200'}"></div>
        ` : ''}
        
        <!-- Step Circle Icon -->
        <div class="relative z-10 tracking-step-circle flex items-center justify-center w-8 h-8 rounded-full font-bold text-xs mr-4 transition-all duration-300 ${
          isCurrent 
            ? 'bg-asnel-orange text-white ring-4 ring-orange-100 shadow-md animate-pulse' 
            : isCompleted 
              ? 'bg-emerald-500 text-white' 
              : 'bg-slate-100 text-slate-400 border border-slate-200'
        }">
          ${isCompleted && !isCurrent ? '✓' : ev.step}
        </div>

        <!-- Step Content -->
        <div class="flex-1">
          <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <h4 class="font-bold text-sm ${isCurrent ? 'text-asnel-orange' : isCompleted ? 'text-slate-800' : 'text-slate-400'}">
              ${label}
            </h4>
            <span class="text-xs font-semibold px-2 py-0.5 rounded ${isCurrent ? 'bg-orange-50 text-asnel-orange' : 'text-slate-400'}">
              ${timeDisplay}
            </span>
          </div>
        </div>
      </div>
    `;
  });

  const refLabel = isAR ? 'رقم التتبع' : (isNL ? 'Referentie' : 'Tracking Ref');
  const etaLabel = isAR ? 'الموعد المتوقع / الحالة' : (isNL ? 'Verwachte aankomst / status' : 'Estimated arrival / status');
  const driverLabel = isAR ? 'السائق المكلف' : (isNL ? 'Toegewezen koerier' : 'Assigned Courier');
  const originLabel = isAR ? 'عنوان الاستلام' : (isNL ? 'Ophaaladres' : 'Origin');
  const destLabel = isAR ? 'وجهة التسليم' : (isNL ? 'Bestemming' : 'Destination');
  const progressLabel = isAR ? 'مراحل وسجل التتبع' : (isNL ? 'Voortgang & Tijdlijn' : 'Shipment Progress Timeline');

  container.innerHTML = `
    <div class="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-100">
      <!-- Header with Status Badge -->
      <div class="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-100 gap-4">
        <div>
          <div class="flex items-center gap-3 flex-wrap">
            <span class="text-xs font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
              ${refLabel}: ${data.code}
            </span>
            <span class="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${
              data.statusKey === 'delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-asnel-navy'
            }">
              <span class="w-2 h-2 rounded-full ${data.statusKey === 'delivered' ? 'bg-emerald-500' : 'bg-asnel-orange animate-ping'}"></span>
              ${statusText}
            </span>
          </div>
          <p class="text-xs text-slate-500 mt-2">
            ${etaLabel}: <strong class="text-slate-800">${etaText}</strong>
          </p>
        </div>

        <div class="text-left md:text-right">
          <span class="text-xs text-slate-400 block">${driverLabel}</span>
          <span class="text-sm font-bold text-asnel-navy flex items-center md:justify-end gap-1.5 mt-0.5">
            <svg class="w-4 h-4 text-asnel-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            ${driverText}
          </span>
        </div>
      </div>

      <!-- Route pill -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-asnel-orange shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
          </div>
          <div>
            <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${originLabel}</div>
            <div class="text-sm font-bold text-slate-800">${originText}</div>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-emerald-600 shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div>
            <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${destLabel}</div>
            <div class="text-sm font-bold text-slate-800">${destinationText}</div>
          </div>
        </div>
      </div>

      <!-- Events Timeline -->
      <div class="mt-4 pt-2">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">${progressLabel}</h4>
        <div class="space-y-1">
          ${stepsHtml}
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================
   4. BOOKING & CONTACT FORM HANDLING
   ========================================================== */
function initBookingForm() {
  const form = document.getElementById('booking-quote-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById('form-submit-btn');
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>
      <span>${currentLang === 'ar' ? 'جاري إرسال الطلب...' : (currentLang === 'nl' ? 'Bezig met verzenden...' : 'Submitting request...')}</span>
    `;

    // Simulate sending to dispatch server
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      const modal = document.getElementById('success-modal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }

      form.reset();
    }, 900);
  });

  // Close modal button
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
   5. FAQ ACCORDION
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
   6. MOBILE NAVIGATION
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
   7. SCROLL EFFECTS & TOAST NOTIFICATION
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

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-xl shadow-2xl text-white font-medium text-sm transition-all transform duration-300 flex items-center gap-3 ${
    type === 'success' ? 'bg-emerald-600' : 'bg-asnel-navy'
  }`;
  toast.innerHTML = `
    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
    <span>${message}</span>
  `;

  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
