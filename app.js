(function () {
  'use strict';

  const html = document.documentElement;
  const langToggleBtn = document.getElementById('lang-toggle');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const projectsGrid = document.getElementById('projects-grid');
  const projectCountEl = document.getElementById('project-count');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const yearNowEl = document.getElementById('year-now');

  // Modal elements
  const modal = document.getElementById('case-study-modal');
  const modalPanel = document.getElementById('modal-panel');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalProblem = document.getElementById('modal-problem');
  const modalSolution = document.getElementById('modal-solution');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalArchitectureWrap = document.getElementById('modal-architecture-wrap');
  const modalArchitecture = document.getElementById('modal-architecture');
  const modalStack = document.getElementById('modal-stack');
  const modalLinks = document.getElementById('modal-links');
  const modalVideoWrap = document.getElementById('modal-video-wrap');
  const modalVideoSlot = document.getElementById('modal-video-slot');
  const modalImageWrap = document.getElementById('modal-image-wrap');
  const modalImage = document.getElementById('modal-image');
  const modalGalleryTabs = document.getElementById('modal-gallery-tabs');

  const toastContainer = document.getElementById('toast-container');

  let allProjects = [];
  let activeFilter = getInitialCategoryFromUrl();
  let activeModalProjectId = null;
  let currentLang = html.getAttribute('lang') === 'fa' ? 'fa' : 'en';

  function dict() {
    const map = window.PORTFOLIO_I18N || {};
    return map[currentLang] || map.en || {};
  }

  function t(key) {
    const d = dict();
    return d[key] !== undefined ? d[key] : ((window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.en && window.PORTFOLIO_I18N.en[key]) || key);
  }

  function pField(project, key) {
    if (currentLang === 'fa' && project && project.fa && project.fa[key] !== undefined) {
      return project.fa[key];
    }
    return project ? project[key] : '';
  }

  function formatYear(val) {
    const str = String(val || '');
    if (currentLang !== 'fa') return str;
    return str.replace(/\d/g, function (d) {
      return '۰۱۲۳۴۵۶۷۸۹'[Number(d)];
    });
  }

  function categoryLabel(cat) {
    const cats = t('categories');
    return (cats && cats[cat]) || cat;
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === 'fa' ? 'fa' : 'en';
    html.setAttribute('lang', currentLang);
    html.setAttribute('dir', currentLang === 'fa' ? 'rtl' : 'ltr');
    document.title = t('pageTitle');

    if (persist) {
      try {
        localStorage.setItem('lang', currentLang);
      } catch (e) {}
    }

    if (langToggleBtn) {
      langToggleBtn.textContent = t('langToggleLabel');
      langToggleBtn.setAttribute('aria-label', t('langToggleAria'));
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key);
      }
    });

    if (yearNowEl) {
      yearNowEl.textContent = formatYear(new Date().getFullYear());
    }

    const isFa = currentLang === 'fa';
    const tgUrl = 'https://t.me/HasanMfar';
    const laborxUrl = 'https://laborx.com/freelancers/users/id482323';
    const ponishaUrl = 'https://ponisha.ir';
    const cryptotaskUrl = 'https://cryptotask.org/';

    ['header-cta', 'mobile-cta'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (isFa) {
        el.href = tgUrl;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      } else {
        el.href = '#process';
        el.removeAttribute('target');
        el.removeAttribute('rel');
      }
    });

    const heroSec = document.getElementById('hero-secondary-cta');
    if (heroSec) heroSec.href = isFa ? tgUrl : laborxUrl;

    const escrowDesc = document.getElementById('escrow-desc');
    if (escrowDesc && t('escrowHtml')) {
      escrowDesc.innerHTML = t('escrowHtml');
    }

    const escrowPrimary = document.getElementById('escrow-primary-cta');
    if (escrowPrimary) escrowPrimary.href = isFa ? tgUrl : laborxUrl;

    const escrowSecondary = document.getElementById('escrow-secondary-cta');
    if (escrowSecondary) escrowSecondary.href = isFa ? ponishaUrl : cryptotaskUrl;

    const footerPlatform = document.getElementById('footer-platform-link');
    if (footerPlatform) footerPlatform.href = isFa ? ponishaUrl : laborxUrl;

    const tgCard = document.getElementById('contact-card-telegram');
    const lxCard = document.getElementById('contact-card-laborx');
    const lxSub = document.getElementById('contact-laborx-sub');
    const lxCopy = document.getElementById('contact-laborx-copy');
    const karlancerBtn = document.getElementById('contact-karlancer-btn');
    const tgBtn = document.getElementById('contact-tg-btn');
    const lxBtn = document.getElementById('contact-laborx-btn');
    const primaryBtnCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors';
    const secondaryBtnCls = 'px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-white/[0.12] text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-white/25 transition-colors';

    if (tgCard) tgCard.classList.toggle('order-first', isFa);
    if (lxCard) lxCard.classList.toggle('order-2', isFa);
    if (lxSub) lxSub.textContent = isFa ? 'ponisha.ir • karlancer.com' : 'laborx.com/freelancers/users/id482323';
    if (lxCopy) lxCopy.classList.toggle('hidden', isFa);
    if (karlancerBtn) karlancerBtn.classList.toggle('hidden', !isFa);
    if (lxBtn) {
      lxBtn.href = isFa ? ponishaUrl : laborxUrl;
      lxBtn.className = isFa ? secondaryBtnCls : primaryBtnCls;
    }
    if (tgBtn) tgBtn.className = isFa ? primaryBtnCls : secondaryBtnCls;

    if (allProjects.length > 0) {
      renderProjects(activeFilter);
      if (activeModalProjectId && modal && !modal.classList.contains('hidden')) {
        openModal(activeModalProjectId, false);
      }
    }
  }

  function getInitialCategoryFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = (params.get('cat') || params.get('category') || '').toLowerCase().trim();
      const map = {
        python: 'Python & Automation',
        automation: 'Python & Automation',
        web: 'Web Apps & Bots',
        bots: 'Web Apps & Bots',
        apps: 'Web Apps & Bots',
        wordpress: 'WordPress & WooCommerce',
        wp: 'WordPress & WooCommerce',
        woo: 'WordPress & WooCommerce',
        woocommerce: 'WordPress & WooCommerce',
        video: 'Video & Motion',
        motion: 'Video & Motion',
        design: 'Design & Print',
        print: 'Design & Print',
        brand: 'Design & Print',
        catalog: 'Design & Print',
      };
      return map[raw] || 'All';
    } catch (e) {
      return 'All';
    }
  }

  function syncFilterButtons(selected) {
    filterButtons.forEach(function (b) {
      const isSelected = (b.getAttribute('data-filter') || 'All') === selected;
      b.classList.toggle('active', isSelected);
      b.setAttribute('aria-selected', String(isSelected));
    });
  }

  syncFilterButtons(activeFilter);
  applyLanguage(currentLang, false);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      applyLanguage(currentLang === 'fa' ? 'en' : 'fa', true);
    });
  }

  // 1. Theme Toggle
  function updateThemeButtonState() {
    if (!themeToggleBtn) return;
    const isDark = html.classList.contains('dark');
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  }

  if (themeToggleBtn) {
    updateThemeButtonState();
    themeToggleBtn.addEventListener('click', function () {
      const isDark = html.classList.toggle('dark');
      try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      } catch (e) {
        // Ignore storage errors in private browsing
      }
      updateThemeButtonState();
    });
  }

  // 2. Mobile Navigation Drawer
  function closeMobileMenu() {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // 3. Toast Notification
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className =
      'animate-fade-up pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-lg border border-emerald-500/30 bg-slate-900 text-slate-100 dark:bg-surface-dark text-xs font-mono shadow-lg';
    toast.innerHTML =
      '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span>' +
      escapeHtml(message) +
      '</span>';
    toastContainer.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 180ms ease';
      setTimeout(function () {
        toast.remove();
      }, 200);
    }, 2200);
  }

  // 4. One-Click Copy Buttons
  function copyText(text, label) {
    const okMsg = t('copiedPrefix') + (label || text) + t('copiedSuffix');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(okMsg);
        },
        function () {
          fallbackCopy(text, label);
        }
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(t('copiedPrefix') + (label || text) + t('copiedSuffix'));
    } catch (e) {
      showToast(t('copyFail'));
    }
    document.body.removeChild(textarea);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const value = btn.getAttribute('data-copy') || '';
      const label = btn.getAttribute('data-label') || 'value';
      if (value) {
        copyText(value, label);
      }
    });
  });

  // 5. HTML Escaping & Video URL Helper
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isDirectVideoUrl(url) {
    if (!url) return false;
    return /\.(mp4|webm|mov|m4v)(\?.*)?(#.*)?$/i.test(String(url).trim());
  }

  // 6. Wireframe / Animated Motion Preview (when project.image is empty)
  function renderPreviewGraphic(project) {
    const title = pField(project, 'title');
    if (project.image) {
      const objectPos = project.previewType === 'design' ? 'object-center' : 'object-top';
      const playBadge = project.videoUrl
        ? '<span class="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 border border-cyan-400/40 text-[10px] font-mono font-medium text-cyan-300 backdrop-blur-sm shadow-md">' +
            '<span class="text-cyan-400">&#9654;</span> ' + escapeHtml(t('cardWatchReel')) +
          '</span>'
        : '';
      return (
        '<div class="relative w-full h-full">' +
          '<img src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(title) +
          ' preview" loading="lazy" class="w-full h-full object-cover ' +
          objectPos +
          ' transition-transform duration-300 group-hover:scale-[1.03]" />' +
          playBadge +
        '</div>'
      );
    }

    const typeLabel =
      project.previewType === 'desktop'
        ? 'desktop-suite.py'
        : project.previewType === 'bot'
        ? 'telegram-webhook.ts'
        : project.previewType === 'plugin'
        ? 'woocommerce-hooks.php'
        : project.previewType === 'video'
        ? 'product-demo.aep'
        : project.previewType === 'motion'
        ? 'motion-timeline.prproj'
        : 'dashboard-app.tsx';

    const isVideoPreview =
      project.previewType === 'video' || project.previewType === 'motion';

    const middleBlock = isVideoPreview
      ? '<div class="relative space-y-2 my-auto py-2.5 px-2.5 rounded-lg border border-slate-200/80 dark:border-white/[0.06] bg-white/60 dark:bg-surface-dark/60 overflow-hidden">' +
          '<div class="timeline-playhead pointer-events-none absolute top-0 bottom-0 w-0.5 bg-cyan-400/90 z-10"></div>' +
          '<div class="flex items-center gap-2">' +
            '<span class="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-[9px] text-cyan-500 shrink-0">&#9654;</span>' +
            '<div class="h-2.5 flex-1 rounded bg-slate-300/70 dark:bg-white/[0.08] relative overflow-hidden">' +
              '<div class="absolute left-[10%] w-[55%] h-full rounded bg-cyan-500/45"></div>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-4 gap-1.5">' +
            '<div class="h-2 col-span-2 rounded bg-emerald-500/30 border border-emerald-500/40"></div>' +
            '<div class="h-2 col-span-1 rounded bg-cyan-500/25 border border-cyan-500/35"></div>' +
            '<div class="h-2 col-span-1 rounded bg-slate-300/60 dark:bg-white/[0.06]"></div>' +
          '</div>' +
          '<div class="flex items-end gap-1 h-3 pt-0.5">' +
            '<span class="wave-bar flex-1 h-2 rounded-sm bg-cyan-500/45" style="animation-delay:0ms"></span>' +
            '<span class="wave-bar flex-1 h-3 rounded-sm bg-emerald-500/45" style="animation-delay:140ms"></span>' +
            '<span class="wave-bar flex-1 h-1.5 rounded-sm bg-cyan-500/45" style="animation-delay:280ms"></span>' +
            '<span class="wave-bar flex-1 h-2.5 rounded-sm bg-emerald-500/45" style="animation-delay:420ms"></span>' +
            '<span class="wave-bar flex-1 h-3 rounded-sm bg-cyan-500/45" style="animation-delay:180ms"></span>' +
            '<span class="wave-bar flex-1 h-2 rounded-sm bg-emerald-500/45" style="animation-delay:320ms"></span>' +
            '<span class="wave-bar flex-1 h-2.5 rounded-sm bg-cyan-500/45" style="animation-delay:90ms"></span>' +
          '</div>' +
        '</div>'
      : '<div class="space-y-2 my-auto py-2">' +
          '<div class="h-2.5 w-3/5 rounded bg-emerald-500/20 border border-emerald-500/30"></div>' +
          '<div class="h-2 w-4/5 rounded bg-slate-300/70 dark:bg-white/[0.07]"></div>' +
          '<div class="h-2 w-2/3 rounded bg-slate-300/50 dark:bg-white/[0.05]"></div>' +
        '</div>';

    return (
      '<div class="w-full h-full flex flex-col justify-between p-4 bg-slate-100/70 dark:bg-canvas-dark/90 select-none">' +
        '<div class="flex items-center justify-between">' +
          '<div class="flex items-center gap-1.5">' +
            '<span class="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/15"></span>' +
            '<span class="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/15"></span>' +
            '<span class="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/15"></span>' +
          '</div>' +
          '<span class="text-[10px] font-mono text-slate-400 dark:text-slate-500">' + escapeHtml(typeLabel) + '</span>' +
        '</div>' +
        middleBlock +
        '<div class="flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500">' +
          '<span>' + escapeHtml(project.deliverable || 'Production Build') + '</span>' +
          '<span class="text-emerald-600 dark:text-emerald-400">' + (isVideoPreview ? 'Reel / Video Ready' : 'Screenshot / GIF Ready') + '</span>' +
        '</div>' +
      '</div>'
    );
  }

  // 7. Render Projects Grid
  function renderProjects(filterCategory) {
    if (!projectsGrid) return;

    const filtered =
      filterCategory === 'All'
        ? allProjects
        : allProjects.filter(function (p) {
            return p.category === filterCategory;
          });

    if (projectCountEl) {
      const countFn = dict().countText;
      projectCountEl.textContent =
        typeof countFn === 'function'
          ? countFn(filtered.length, allProjects.length)
          : 'Showing ' + filtered.length + ' of ' + allProjects.length + ' projects';
    }

    if (filtered.length === 0) {
      projectsGrid.innerHTML =
        '<div class="col-span-full py-12 text-center text-sm font-mono text-slate-500">' +
        escapeHtml(t('emptyCategory')) +
        '</div>';
      return;
    }

    projectsGrid.innerHTML = filtered
      .map(function (project) {
        const title = pField(project, 'title');
        const problem = pField(project, 'problem');
        const solution = pField(project, 'solution');
        const catLabel = categoryLabel(project.category);

        const stackHtml = (project.stack || [])
          .map(function (tech) {
            return '<span class="tag-badge" dir="ltr">' + escapeHtml(tech) + '</span>';
          })
          .join('');

        const githubLink = project.githubUrl
          ? '<a href="' +
            escapeHtml(project.githubUrl) +
            '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">' +
            escapeHtml(t('cardGithub')) +
            '</a>'
          : '';

        const liveLink = project.liveUrl
          ? '<a href="' +
            escapeHtml(project.liveUrl) +
            '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">' +
            escapeHtml(t('cardLive')) +
            '</a>'
          : '';

        const videoLink = project.videoUrl
          ? isDirectVideoUrl(project.videoUrl)
            ? '<button type="button" data-watch-video="' +
              escapeHtml(project.id) +
              '" class="inline-flex items-center gap-1 text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline transition-colors cursor-pointer">' +
              escapeHtml(t('cardWatchVideo')) +
              '</button>'
            : '<a href="' +
              escapeHtml(project.videoUrl) +
              '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline transition-colors">' +
              escapeHtml(t('cardWatchVideo')) +
              '</a>'
          : '';

        return (
          '<article class="card-surface group rounded-xl overflow-hidden flex flex-col justify-between">' +
            '<div>' +
              '<button type="button" data-case-study="' + escapeHtml(project.id) + '" aria-label="' + escapeHtml(title) + '" class="block w-full h-48 border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden text-start cursor-pointer">' +
                renderPreviewGraphic(project) +
              '</button>' +
              '<div class="p-6">' +
                '<div class="flex items-center justify-between gap-2 mb-2.5">' +
                  '<span class="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">' + escapeHtml(catLabel) + '</span>' +
                  '<span class="text-[11px] font-mono text-slate-400 dark:text-slate-500">' + escapeHtml(formatYear(project.year || '')) + '</span>' +
                '</div>' +
                '<h3 class="text-lg font-semibold text-slate-900 dark:text-white leading-snug">' +
                  escapeHtml(title) +
                '</h3>' +
                '<div class="mt-4 space-y-2.5 text-sm leading-relaxed">' +
                  '<p class="text-slate-600 dark:text-slate-400"><span class="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-500 me-1.5">' + escapeHtml(t('cardProblem')) + '</span>' + escapeHtml(problem) + '</p>' +
                  '<p class="text-slate-700 dark:text-slate-300"><span class="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 me-1.5">' + escapeHtml(t('cardSolution')) + '</span>' + escapeHtml(solution) + '</p>' +
                '</div>' +
                '<div class="mt-4 flex flex-wrap gap-1.5">' + stackHtml + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="px-6 py-3.5 border-t border-slate-200/80 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3 bg-slate-50/60 dark:bg-white/[0.015]">' +
              '<div class="flex items-center gap-4">' +
                githubLink +
                liveLink +
                videoLink +
              '</div>' +
              '<button type="button" data-case-study="' + escapeHtml(project.id) + '" class="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer">' + escapeHtml(t('cardCaseStudy')) + '</button>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    projectsGrid.querySelectorAll('[data-case-study]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-case-study');
        if (id) openModal(id, false);
      });
    });

    projectsGrid.querySelectorAll('[data-watch-video]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-watch-video');
        if (id) openModal(id, true);
      });
    });
  }

  // 8. Filter Pills
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-filter') || 'All';
      filterButtons.forEach(function (b) {
        const isSelected = b === btn;
        b.classList.toggle('active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });
      renderProjects(activeFilter);
    });
  });

  // 9. Case Study Modal
  function clearModalVideo() {
    if (modalVideoSlot) {
      const vid = modalVideoSlot.querySelector('video');
      if (vid) {
        try {
          vid.pause();
        } catch (e) {}
      }
      modalVideoSlot.innerHTML = '';
    }
    if (modalVideoWrap) {
      modalVideoWrap.classList.add('hidden');
    }
  }

  function openModal(projectId, autoPlayVideo) {
    const project = allProjects.find(function (p) {
      return p.id === projectId;
    });
    if (!project || !modal) return;
    activeModalProjectId = projectId;

    const title = pField(project, 'title');
    const problem = pField(project, 'problem');
    const solution = pField(project, 'solution');
    const highlights = pField(project, 'highlights') || [];
    const architecture = pField(project, 'architecture');

    modalCategory.textContent =
      categoryLabel(project.category) + (project.year ? ' • ' + formatYear(project.year) : '');
    modalTitle.textContent = title;
    modalProblem.textContent = problem;
    modalSolution.textContent = solution;

    if (modalVideoWrap && modalVideoSlot) {
      if (project.videoUrl && isDirectVideoUrl(project.videoUrl)) {
        const posterAttr = project.image ? ' poster="' + escapeHtml(project.image) + '"' : '';
        const autoplayAttr = autoPlayVideo ? ' autoplay' : '';
        modalVideoSlot.innerHTML =
          '<video controls playsinline preload="metadata"' +
          posterAttr +
          autoplayAttr +
          ' class="w-full h-full object-contain bg-black">' +
          '<source src="' +
          escapeHtml(project.videoUrl) +
          '" />' +
          'Your browser does not support HTML5 video.' +
          '</video>';
        modalVideoWrap.classList.remove('hidden');
        if (modalImageWrap) modalImageWrap.classList.add('hidden');
      } else {
        clearModalVideo();
        if (modalImageWrap && modalImage) {
          const gallery = Array.isArray(project.gallery) ? project.gallery : [];
          if (gallery.length > 0) {
            modalImage.className = 'w-full max-h-[420px] object-contain bg-slate-950/90';
            const getItemLabel = function (item, idx) {
              if (!item) return '';
              if (currentLang === 'fa' && item.label_fa) return item.label_fa;
              return item.label || 'View ' + (idx + 1);
            };
            const setGalleryActive = function (idx) {
              const item = gallery[idx];
              if (!item) return;
              modalImage.src = item.src;
              modalImage.alt = title + ' — ' + getItemLabel(item, idx);
              if (modalGalleryTabs) {
                modalGalleryTabs.querySelectorAll('button').forEach(function (btn, bIdx) {
                  const active = bIdx === idx;
                  btn.className =
                    'px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors cursor-pointer ' +
                    (active
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20');
                });
              }
            };
            if (modalGalleryTabs) {
              modalGalleryTabs.innerHTML = gallery
                .map(function (item, idx) {
                  return '<button type="button" data-gallery-idx="' + idx + '">' + escapeHtml(getItemLabel(item, idx)) + '</button>';
                })
                .join('');
              modalGalleryTabs.classList.remove('hidden');
              modalGalleryTabs.classList.add('flex');
              modalGalleryTabs.querySelectorAll('button').forEach(function (btn) {
                btn.addEventListener('click', function () {
                  setGalleryActive(Number(btn.getAttribute('data-gallery-idx')) || 0);
                });
              });
            }
            setGalleryActive(0);
            modalImageWrap.classList.remove('hidden');
          } else if (project.image) {
            modalImage.className = 'w-full max-h-72 object-cover object-top';
            modalImage.src = project.image;
            modalImage.alt = title + ' preview';
            if (modalGalleryTabs) {
              modalGalleryTabs.innerHTML = '';
              modalGalleryTabs.classList.add('hidden');
              modalGalleryTabs.classList.remove('flex');
            }
            modalImageWrap.classList.remove('hidden');
          } else {
            modalImage.src = '';
            if (modalGalleryTabs) {
              modalGalleryTabs.innerHTML = '';
              modalGalleryTabs.classList.add('hidden');
              modalGalleryTabs.classList.remove('flex');
            }
            modalImageWrap.classList.add('hidden');
          }
        }
      }
    }

    modalHighlights.innerHTML = highlights
      .map(function (item) {
        return (
          '<li class="flex items-start gap-2.5">' +
            '<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>' +
            '<span>' + escapeHtml(item) + '</span>' +
          '</li>'
        );
      })
      .join('');

    if (architecture) {
      modalArchitectureWrap.classList.remove('hidden');
      modalArchitecture.textContent = architecture;
    } else {
      modalArchitectureWrap.classList.add('hidden');
    }

    modalStack.innerHTML = (project.stack || [])
      .map(function (tech) {
        return '<span class="stack-pill" dir="ltr">' + escapeHtml(tech) + '</span>';
      })
      .join('');

    let linksHtml = '';
    if (project.githubUrl) {
      linksHtml +=
        '<a href="' +
        escapeHtml(project.githubUrl) +
        '" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-white/[0.12] text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-white/25 transition-colors">' +
        escapeHtml(t('cardGithub')) +
        '</a>';
    }
    if (project.liveUrl) {
      linksHtml +=
        '<a href="' +
        escapeHtml(project.liveUrl) +
        '" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors">' +
        escapeHtml(t('cardLive')) +
        '</a>';
    }
    if (project.videoUrl && !isDirectVideoUrl(project.videoUrl)) {
      linksHtml +=
        '<a href="' +
        escapeHtml(project.videoUrl) +
        '" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors">' +
        escapeHtml(t('cardWatchVideo')) +
        '</a>';
    }
    modalLinks.innerHTML = linksHtml;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    activeModalProjectId = null;
    clearModalVideo();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (modalPanel && !modalPanel.contains(e.target)) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });

  // 10. Hero Interactive Showcase Tabs
  const showcaseTabs = document.querySelectorAll('[data-showcase-tab]');
  const showcasePanels = {
    automation: document.getElementById('showcase-panel-automation'),
    web: document.getElementById('showcase-panel-web'),
    motion: document.getElementById('showcase-panel-motion'),
  };

  showcaseTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = tab.getAttribute('data-showcase-tab');
      showcaseTabs.forEach(function (t) {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      Object.keys(showcasePanels).forEach(function (key) {
        const panel = showcasePanels[key];
        if (!panel) return;
        const show = key === target;
        panel.classList.toggle('hidden', !show);
        panel.classList.toggle('flex', show);
      });
    });
  });

  // 11. Load projects.json
  fetch('./projects.json')
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      if (!Array.isArray(data)) throw new Error('Invalid JSON structure');
      allProjects = data;
      renderProjects(activeFilter);
    })
    .catch(function () {
      if (projectsGrid) {
        projectsGrid.innerHTML =
          '<div class="col-span-full p-6 rounded-xl border border-amber-500/30 bg-amber-500/5 text-sm text-slate-600 dark:text-slate-300 font-mono">' +
          escapeHtml(t('loadError')) +
          '</div>';
      }
    });
})();
