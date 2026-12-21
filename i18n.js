(function () {
  'use strict';

  window.PORTFOLIO_I18N = {
    en: {
      pageTitle: 'Hasan.dev — Python Automation, Full-Stack Web Apps, WordPress & Motion Graphics',
      navProjects: 'Projects',
      navProcess: 'How I Work',
      navContact: 'Contact',
      navCta: 'Start a project',

      heroBadge: 'Available for freelance projects',
      heroTitle: 'Automation, web apps, and product videos that ship.',
      heroSubtitle:
        'Freelance developer and motion designer. I build Python automation, full-stack web tools, WordPress plugins, and SaaS product reels for founders and small teams.',
      heroCtaWork: 'View selected work',
      heroCtaContact: 'Start a project',
      heroTrust: 'Fixed quotes · Milestone delivery · Escrow-protected payments',
      modalCloseAria: 'Close modal',
      mobileMenuAria: 'Toggle navigation menu',
      themeToggleAria: 'Toggle color theme',
      showAllAria: 'Show all projects',

      projectsHeading: 'Selected work',
      projectsSubtitle: 'Real tools and client products. Open any card for the full case study.',
      loadingProjects: 'Loading projects…',
      countText: function (shown, total) {
        if (shown === total) return total + (total === 1 ? ' project' : ' projects');
        return 'Showing ' + shown + ' of ' + total;
      },
      showAllProjects: function (total) {
        return 'Show all ' + total + ' projects';
      },
      showLessProjects: 'Show fewer',

      processHeading: 'How we work together',
      step1Num: '01',
      step1Title: 'Scope & fixed quote',
      step1Desc:
        'Send your requirements or repo. Within 24 hours you get a technical breakdown, fixed price, and timeline.',
      step2Num: '02',
      step2Title: 'Build in milestones',
      step2Desc:
        'Each milestone ships with a staging preview, test build, or screen recording so you can verify progress early.',
      step3Num: '03',
      step3Title: 'Approve & hand off',
      step3Desc:
        'Once you test and approve, escrow releases and you get the full source, setup docs, and post-launch support.',

      escrowTitle: 'Escrow-protected payments',
      escrowHtml:
        'Payments are held in smart-contract escrow on <strong class="font-semibold text-slate-900 dark:text-white">LaborX</strong> or <strong class="font-semibold text-slate-900 dark:text-white">CryptoTask</strong> and only released once you review and approve each milestone.',
      escrowBtnLaborX: 'Open LaborX',
      escrowBtnCryptoTask: 'CryptoTask',

      contactHeading: 'Start a project',
      contactSubtitle: "Tell me what you're building or what's slowing you down. I usually reply within a few hours.",
      contactTgType: 'Fastest reply',
      contactTgTitle: 'Telegram',
      contactTgBtn: 'Message',
      contactLaborXType: 'Escrow platform',
      contactLaborXTitle: 'LaborX',
      contactLaborXBtn: 'Open profile',
      contactKarlancerBtn: 'Karlancer',
      contactMore: 'More ways to reach me',
      contactRedditLabel: 'Reddit (u/xoiri) ↗',
      contactRedditBackupLabel: 'Reddit backup (u/curious-quick-fox) ↗',
      btnCopy: 'Copy',
      btnEmail: 'Email',

      footerCopy: 'Hasan.dev — Built for fast, reliable delivery.',
      footerGithub: 'GitHub',
      footerLaborX: 'LaborX',
      footerTop: 'Back to top ↑',

      modalProblem: 'Problem',
      modalSolution: 'Solution',
      modalHighlights: 'Technical highlights',
      modalArchitecture: 'Architecture',
      modalStack: 'Tech stack',
      cardGithub: 'GitHub ↗',
      cardLive: 'Live demo ↗',
      cardWatchVideo: 'Watch video ▶',
      cardWatchReel: 'Watch reel',
      cardCtaTitle: 'Have a similar project in mind?',
      cardCtaDesc: 'Tell me what you need. You get a clear scope, fixed price, and timeline within 24 hours.',
      cardCtaBtn: 'Start a project →',
      cardCaseStudy: 'Case study →',
      emptyCategory: 'No projects to show yet.',
      loadError:
        'Could not load projects.json. If previewing locally, run a static server (e.g. python -m http.server 8000) instead of opening via file://.',
      copiedPrefix: 'Copied ',
      copiedSuffix: '!',
      copyFail: 'Copy failed — please copy manually',
      langToggleLabel: 'فارسی',
      langToggleAria: 'Switch language to Persian',
      categories: {
        All: 'All',
        'Python & Automation': 'Python & Automation',
        'Web Apps & Bots': 'Web Apps & Bots',
        'WordPress & WooCommerce': 'WordPress & WooCommerce',
        'Video & Motion': 'Video & Motion',
        'Design & Print': 'Design & Print',
      },
    },
    fa: {
      pageTitle: 'Hasan.dev — اتوماسیون پایتون، وب‌اپلیکیشن، وردپرس و موشن محصول',
      navProjects: 'پروژه‌ها',
      navProcess: 'روند همکاری',
      navContact: 'تماس',
      navCta: 'سفارش در تلگرام',

      heroBadge: 'آماده پذیرش پروژه‌های فریلنسری',
      heroTitle: 'اتوماسیون، وب‌اپلیکیشن و ویدیوی محصول؛ سریع و مطمئن.',
      heroSubtitle:
        'توسعه‌دهنده فریلنسر و موشن دیزاینر. اتوماسیون پایتون، ابزارهای وب فول‌استک، افزونه‌های وردپرس و تیزر محصول SaaS برای بنیان‌گذاران و تیم‌های کوچک می‌سازم.',
      heroCtaWork: 'مشاهده نمونه‌کارها',
      heroCtaContact: 'گفتگو در تلگرام (@HasanMfar)',
      heroTrust: 'برآورد ثابت · تحویل مرحله‌ای · پرداخت امن اسکرو',
      modalCloseAria: 'بستن پنجره',
      mobileMenuAria: 'باز و بسته کردن منوی ناوبری',
      themeToggleAria: 'تغییر حالت روشن و تیره',
      showAllAria: 'نمایش همه پروژه‌ها',

      projectsHeading: 'نمونه‌کارهای منتخب',
      projectsSubtitle: 'ابزارها و محصولات واقعی. برای مشاهده جزئیات کامل، روی هر کارت کلیک کنید.',
      loadingProjects: 'در حال بارگذاری پروژه‌ها…',
      countText: function (shown, total) {
        const toFa = function (n) {
          return String(n).replace(/\d/g, function (d) {
            return '۰۱۲۳۴۵۶۷۸۹'[Number(d)];
          });
        };
        if (shown === total) return toFa(total) + ' پروژه';
        return 'نمایش ' + toFa(shown) + ' از ' + toFa(total) + ' پروژه';
      },
      showAllProjects: function (total) {
        const toFa = function (n) {
          return String(n).replace(/\d/g, function (d) {
            return '۰۱۲۳۴۵۶۷۸۹'[Number(d)];
          });
        };
        return 'نمایش همه ' + toFa(total) + ' پروژه';
      },
      showLessProjects: 'نمایش کمتر',

      processHeading: 'روند همکاری',
      step1Num: '۰۱',
      step1Title: 'بررسی و برآورد ثابت',
      step1Desc:
        'نیازمندی‌ها یا ریپازیتوری خود را ارسال کنید. ظرف ۲۴ ساعت ساختار فنی، مبلغ قطعی و زمان تحویل را دریافت می‌کنید.',
      step2Num: '۰۲',
      step2Title: 'پیاده‌سازی مرحله‌ای',
      step2Desc:
        'هر مرحله همراه با نسخه تست، پیش‌نمایش زنده یا ویدیوی عملکرد تحویل می‌شود تا پیش از پایان همه چیز را بررسی کنید.',
      step3Num: '۰۳',
      step3Title: 'تایید و تحویل نهایی',
      step3Desc:
        'پس از تست و تایید شما، مبلغ اسکرو آزاد شده و سورس‌کد کامل، مستندات راه‌اندازی و پشتیبانی در اختیار شما قرار می‌گیرد.',

      escrowTitle: 'پرداخت امن تا زمان تایید',
      escrowHtml:
        'پرداخت هر مرحله تا زمان بررسی و تایید خروجی توسط شما در سیستم پرداخت امن <strong class="font-semibold text-slate-900 dark:text-white">پونیشا (Ponisha)</strong>، <strong class="font-semibold text-slate-900 dark:text-white">کارلنسر (Karlancer)</strong> یا قرارداد مستقیم مرحله‌ای نگه داشته می‌شود.',
      escrowBtnLaborX: 'پیام در تلگرام (@HasanMfar)',
      escrowBtnCryptoTask: 'پونیشا (Ponisha)',

      contactHeading: 'شروع یک پروژه',
      contactSubtitle: 'کافیست بگویید چه می‌سازید یا چه کاری دستتان را گرفته است؛ معمولاً ظرف چند ساعت پاسخ می‌دهم.',
      contactTgType: 'سریع‌ترین راه ارتباط',
      contactTgTitle: 'تلگرام',
      contactTgBtn: 'پیام در تلگرام',
      contactLaborXType: 'پلتفرم‌های فریلنسری ایران',
      contactLaborXTitle: 'پونیشا و کارلنسر',
      contactLaborXBtn: 'پونیشا',
      contactKarlancerBtn: 'کارلنسر',
      contactMore: 'راه‌های دیگر ارتباط',
      contactRedditLabel: 'ردیت (u/xoiri) ↗',
      contactRedditBackupLabel: 'ردیت پشتیبان (u/curious-quick-fox) ↗',
      btnCopy: 'کپی',
      btnEmail: 'ایمیل',

      footerCopy: 'Hasan.dev — طراحی و مهندسی‌شده برای تحویل سریع و مطمئن.',
      footerGithub: 'گیت‌هاب',
      footerLaborX: 'پونیشا',
      footerTop: 'بازگشت به بالا ↑',

      modalProblem: 'چالش و مسئله',
      modalSolution: 'راه‌حل فنی',
      modalHighlights: 'نکات و دستاوردهای کلیدی',
      modalArchitecture: 'معماری سیستم',
      modalStack: 'ابزارها و تکنولوژی‌ها',
      cardGithub: 'گیت‌هاب ↗',
      cardLive: 'مشاهده زنده ↗',
      cardWatchVideo: 'تماشای ویدیو ▶',
      cardWatchReel: 'پخش ویدیو',
      cardCtaTitle: 'پروژه مشابهی در ذهن دارید؟',
      cardCtaDesc: 'نیازمندی خود را بگویید تا ظرف ۲۴ ساعت اسکوپ شفاف، قیمت ثابت و زمان تحویل را دریافت کنید.',
      cardCtaBtn: 'شروع یک پروژه ←',
      cardCaseStudy: 'جزئیات پروژه ←',
      emptyCategory: 'هنوز پروژه‌ای ثبت نشده است.',
      loadError:
        'فایل projects.json بارگذاری نشد. در حالت لوکال به جای file:// از یک وب‌سرور ساده مثل python -m http.server 8000 استفاده کنید.',
      copiedPrefix: 'کپی شد: ',
      copiedSuffix: '',
      copyFail: 'کپی انجام نشد — لطفاً دستی کپی کنید',
      langToggleLabel: 'EN',
      langToggleAria: 'تغییر زبان سایت به انگلیسی',
      categories: {
        All: 'همه',
        'Python & Automation': 'پایتون و اتوماسیون',
        'Web Apps & Bots': 'وب‌اپ و ربات',
        'WordPress & WooCommerce': 'وردپرس و ووکامرس',
        'Video & Motion': 'ویدیو و موشن',
        'Design & Print': 'طراحی و چاپ',
      },
    },
  };
})();
