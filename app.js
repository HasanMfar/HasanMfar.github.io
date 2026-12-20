(function () {
  'use strict';

  const html = document.documentElement;
  const langToggleBtn = document.getElementById('lang-toggle');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const projectsGrid = document.getElementById('projects-grid');
  const projectCountEl = document.getElementById('project-count');
  const showAllBtn = document.getElementById('show-all-projects');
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
  let showAllProjects = false;
  let firstRenderDone = false;
  const FEATURED_COUNT = 6;
  let activeCatFilter = null;
  let activeModalProjectId = null;
  let currentLang = html.getAttribute('lang') === 'fa' ? 'fa' : 'en';

  // Deep-link filters used by outreach pitches (?cat=python|web|wordpress|video|design#projects)
  const CATEGORY_FILTERS = {
    python: ['Python & Automation'],
    web: ['Web Apps & Bots'],
    wordpress: ['WordPress & WooCommerce'],
    video: ['Video & Motion'],
    design: ['Design & Print', 'Graphic Design & UI'],
  };

  function readCategoryFilter() {
    try {
      const raw = String(new URLSearchParams(window.location.search).get('cat') || '')
        .toLowerCase()
        .trim();
      if (!raw || !Object.prototype.hasOwnProperty.call(CATEGORY_FILTERS, raw)) return null;
      return { key: raw, categories: CATEGORY_FILTERS[raw] };
    } catch (e) {
      return null;
    }
  }

  activeCatFilter = readCategoryFilter();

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

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-alt');
      if (key) {
        el.setAttribute('alt', t(key));
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      if (key) {
        el.setAttribute('aria-label', t(key));
      }
    });

    if (yearNowEl) {
      yearNowEl.textContent = formatYear(new Date().getFullYear());
    }

    const isFa = currentLang === 'fa';
    const tgUrl = 'https://t.me/HasanMfar';
    const laborxUrl = 'https://laborx.com/freelancers/users/id482323';
    const ponishaUrl = 'https://ponisha.ir';
    const karlancerUrl = 'https://www.karlancer.com';
    const cryptotaskUrl = 'https://cryptotask.org/';

    ['header-cta', 'mobile-cta'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (isFa) {
        el.href = tgUrl;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      } else {
        el.href = '#contact';
        el.removeAttribute('target');
        el.removeAttribute('rel');
      }
    });

    const heroSec = document.getElementById('hero-secondary-cta');
    if (heroSec) {
      if (isFa) {
        heroSec.href = tgUrl;
        heroSec.target = '_blank';
        heroSec.rel = 'noopener noreferrer';
      } else {
        heroSec.href = '#contact';
        heroSec.removeAttribute('target');
        heroSec.removeAttribute('rel');
      }
    }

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

    const lxSub = document.getElementById('contact-laborx-sub');
    const lxCopy = document.getElementById('contact-laborx-copy');
    const karlancerBtn = document.getElementById('contact-karlancer-btn');
    const tgBtn = document.getElementById('contact-tg-btn');
    const lxBtn = document.getElementById('contact-laborx-btn');

    if (lxSub) lxSub.textContent = isFa ? 'ponisha.ir • karlancer.com' : 'laborx.com/freelancers/users/id482323';
    if (lxCopy) lxCopy.classList.toggle('hidden', isFa);
    if (karlancerBtn) karlancerBtn.href = karlancerUrl;
    if (karlancerBtn) karlancerBtn.classList.toggle('hidden', !isFa);
    if (lxBtn) lxBtn.href = isFa ? ponishaUrl : laborxUrl;
    if (tgBtn) tgBtn.href = tgUrl;

    if (allProjects.length > 0) {
      renderProjects();
      if (activeModalProjectId && modal && !modal.classList.contains('hidden')) {
        openModal(activeModalProjectId, false);
      }
    }
  }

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

  // 6. Project Preview Graphic
  function renderPreviewGraphic(project) {
    const title = pField(project, 'title');
    if (project.image) {
      const objectPos = project.previewType === 'design' ? 'object-center' : 'object-top';
      const playBadge = project.videoUrl
        ? '<span class="pointer-events-none absolute bottom-1.5 end-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-950/80 text-[9px] font-mono font-medium text-white">' +
          '<svg class="w-2 h-2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' +
          escapeHtml(t('cardWatchReel')) +
          '</span>'
        : '';
      return (
        '<span class="relative block w-full h-full">' +
          '<img src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(title) +
          ' preview" loading="lazy" class="w-full h-full object-cover ' +
          objectPos +
          '" />' +
          playBadge +
        '</span>'
      );
    }

    return (
      '<span class="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-canvas-dark p-4">' +
        '<span class="font-mono text-[10px] text-slate-500 text-center leading-snug">' +
        escapeHtml(pField(project, 'deliverable') || title) +
        '</span>' +
      '</span>'
    );
  }

  // 7. Render Projects (resume-style rows)
  function renderProjects() {
    if (!projectsGrid) return;

    const total = allProjects.length;
    const filteredProjects = activeCatFilter
      ? allProjects.filter(function (project) {
          return activeCatFilter.categories.indexOf(String(project.category || '')) !== -1;
        })
      : null;
    const isFiltered = Boolean(filteredProjects && filteredProjects.length > 0);
    const visible = isFiltered
      ? filteredProjects
      : showAllProjects
        ? allProjects
        : allProjects.slice(0, FEATURED_COUNT);

    if (projectCountEl) {
      const countFn = dict().countText;
      projectCountEl.textContent =
        typeof countFn === 'function'
          ? countFn(visible.length, total)
          : 'Showing ' + visible.length + ' of ' + total + ' projects';
    }

    if (showAllBtn) {
      const expandable = !isFiltered && total > FEATURED_COUNT;
      showAllBtn.classList.toggle('hidden', !expandable);
      if (expandable) {
        const labelFn = dict().showAllProjects;
        showAllBtn.textContent =
          showAllProjects
            ? t('showLessProjects')
            : typeof labelFn === 'function'
              ? labelFn(total)
              : 'Show all ' + total + ' projects';
        showAllBtn.setAttribute('aria-expanded', String(showAllProjects));
      }
    }

    if (total === 0) {
      projectsGrid.innerHTML =
        '<div class="py-12 text-center text-sm font-mono text-slate-500">' +
        escapeHtml(t('emptyCategory')) +
        '</div>';
      return;
    }

    const rowsHtml = visible
      .map(function (project, index) {
        const title = pField(project, 'title');
        const deliverable = pField(project, 'deliverable');
        const catLabel = categoryLabel(project.category);
        const stackList = project.stack || [];

        const stackHtml = stackList
          .slice(0, 3)
          .map(function (tech) {
            return '<span class="tag-badge" dir="ltr">' + escapeHtml(tech) + '</span>';
          })
          .join('');
        const extraCount = stackList.length - 3;
        const extraHtml =
          extraCount > 0
            ? '<span class="text-[11px] font-mono text-slate-500 dark:text-slate-500" dir="ltr">+' +
              escapeHtml(formatYear(String(extraCount))) +
              '</span>'
            : '';

        return (
          '<button type="button" data-case-study="' +
          escapeHtml(project.id) +
          '" aria-label="' +
          escapeHtml(title) +
          ' — ' +
          escapeHtml(t('cardCaseStudy')) +
          '" class="work-row reveal group text-start cursor-pointer" style="--reveal-delay:' +
          Math.min(index, 5) * 50 +
          'ms">' +
            '<span class="work-thumb">' +
              renderPreviewGraphic(project) +
            '</span>' +
            '<span class="min-w-0 flex-1">' +
              '<span class="flex items-start justify-between gap-3">' +
                '<span class="min-w-0 flex-1">' +
                  '<span class="block text-[11px] font-mono">' +
                    '<span class="text-emerald-600 dark:text-emerald-400">' + escapeHtml(catLabel) + '</span>' +
                    '<span class="text-slate-300 dark:text-white/20" aria-hidden="true"> · </span>' +
                    '<span class="text-slate-500 dark:text-slate-500">' + escapeHtml(formatYear(project.year || '')) + '</span>' +
                  '</span>' +
                  '<span class="block mt-1 text-[15px] font-semibold leading-snug text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">' +
                    escapeHtml(title) +
                  '</span>' +
                  '<span class="block mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">' +
                    escapeHtml(deliverable) +
                  '</span>' +
                  '<span class="mt-2.5 flex flex-wrap items-center gap-1.5">' +
                    stackHtml +
                    extraHtml +
                  '</span>' +
                '</span>' +
                '<span class="hidden sm:block shrink-0 text-xs font-mono text-slate-400 dark:text-slate-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors pt-0.5" aria-hidden="true">' +
                  escapeHtml(t('cardCaseStudy')) +
                '</span>' +
              '</span>' +
            '</span>' +
          '</button>'
        );
      })
      .join('');

    const ctaHtml =
      '<a href="#contact" class="work-row work-cta reveal group items-center cursor-pointer">' +
        '<span class="min-w-0 flex-1">' +
          '<span class="block text-[15px] font-semibold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">' +
            escapeHtml(t('cardCtaTitle')) +
          '</span>' +
          '<span class="block mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">' +
            escapeHtml(t('cardCtaDesc')) +
          '</span>' +
        '</span>' +
        '<span class="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors">' +
          escapeHtml(t('cardCtaBtn')) +
        '</span>' +
      '</a>';

    projectsGrid.innerHTML = rowsHtml + ctaHtml;
    const newReveals = projectsGrid.querySelectorAll('.reveal');
    if (firstRenderDone) {
      newReveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      revealElements(newReveals);
      firstRenderDone = true;
    }
  }

  // 8. Show all projects
  if (showAllBtn) {
    showAllBtn.addEventListener('click', function () {
      showAllProjects = !showAllProjects;
      renderProjects();
      if (!showAllProjects) {
        const gridTop = projectsGrid.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: gridTop, behavior: 'smooth' });
      }
    });
  }

  // 8b. Scroll reveal
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
    );
  }

  function revealElements(nodes) {
    nodes.forEach(function (el) {
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });
  }

  revealElements(document.querySelectorAll('.reveal'));

  // Delegated clicks for case-study buttons (hero preview + project cards)
  document.addEventListener('click', function (e) {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const watch = target.closest('[data-watch-video]');
    if (watch) {
      const id = watch.getAttribute('data-watch-video');
      if (id) openModal(id, true);
      return;
    }
    const study = target.closest('[data-case-study]');
    if (study) {
      const id = study.getAttribute('data-case-study');
      if (id) openModal(id, false);
    }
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
        '" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors">' +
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

  // 10. Load projects.json
  fetch('./projects.json')
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      if (!Array.isArray(data)) throw new Error('Invalid JSON structure');
      allProjects = data;
      renderProjects();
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
