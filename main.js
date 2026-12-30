const PROJECTS = {
  resort: {
    badge: 'BRAND IDENTITY • HOSPITALITY',
    title: 'Aura Himalaya Resort',
    image: 'assets/work-resort.jpg',
    summary:
      'Designed a luxury visual identity system for hospitality and resort properties—uniting tactile print collateral, gold-foiled keycards, and high-converting Instagram carousel templates.',
    deliverables: [
      'Visual identity & brand typography system',
      'Keycards, architectural brochure & welcome stationery',
      'Social media post, story & carousel launch kit'
    ],
    tools: ['Photoshop', 'Illustrator', 'InDesign', 'Lightroom']
  },
  wedding: {
    badge: 'CINEMA EDIT • 4K GRADE',
    title: 'Royal Heritage Teaser',
    image: 'assets/work-wedding.jpg',
    summary:
      'Edited and color-graded cinematic wedding & pre-wedding teasers with beat-synced pacing, ambient sound design, and a signature warm amber-and-teal filmic look.',
    deliverables: [
      '60–90s high-impact pre-wedding cinema teaser',
      '4K color correction & filmic LUT grading',
      'Vertical reel cutdowns for Instagram & WhatsApp'
    ],
    tools: ['Premiere Pro', 'After Effects', 'Color Grading']
  },
  cafe: {
    badge: 'FOOD & BEVERAGE • PRINT',
    title: 'Roast & Hearth Café',
    image: 'assets/work-cafe.jpg',
    summary:
      'Built an appetite-driven visual campaign for cafés and restaurants, pairing color-accurate food retouching with modern menu layouts and story promotions.',
    deliverables: [
      'Dine-in menu cards & seasonal promotional posters',
      'Color-enhanced food & beverage photography',
      'Daily story & carousel ad templates'
    ],
    tools: ['Photoshop', 'Lightroom', 'Canva', 'Illustrator']
  },
  podcast: {
    badge: 'REELS • PODCASTS',
    title: 'Podcast & Viral Reels',
    image: 'assets/work-podcast.svg',
    summary:
      'Transformed long-form podcast episodes into high-retention short-form reels with multi-cam switching, kinetic subtitles, audio waveforms, and hook-first pacing.',
    deliverables: [
      'Long-form podcast multi-cam edit & audio cleanup',
      'Vertical short-form reels with kinetic typography',
      'Custom YouTube & reel cover thumbnails'
    ],
    tools: ['Premiere Pro', 'After Effects', 'CapCut']
  },
  campaign: {
    badge: 'NEWS MEDIA • CAMPAIGNS',
    title: 'Media & Campaign Systems',
    image: 'assets/work-campaign.svg',
    summary:
      'Delivered rapid-turnaround visual systems for news media desks, political campaigns, interior brands, and festival promotions with strict brand consistency.',
    deliverables: [
      'Breaking news carousels & editorial layouts',
      'Political campaign banners & business promos',
      'AI-assisted concept visuals & festival creatives'
    ],
    tools: ['Illustrator', 'Photoshop', 'AI Creative Tools', 'Canva']
  }
};

const NAV_ITEMS_CMD = [
  { label: 'Home — Hero Stage', type: 'Section', href: '#home' },
  { label: 'About — Aleem Ahmad', type: 'Section', href: '#about' },
  { label: 'Expertise — Creative Universe', type: 'Section', href: '#expertise' },
  { label: 'Projects — Selected Work', type: 'Section', href: '#projects' },
  { label: 'Experience — Dream Byte Solutions', type: 'Section', href: '#experience' },
  { label: 'Education — Credentials', type: 'Section', href: '#education' },
  { label: 'Contact — Send Inquiry', type: 'Section', href: '#contact' }
];

// 0. Timezone-Aware Greeting + First-Load / Refresh "Aleem" -> Logo Intro Animation
(function initGreetingAndSplash() {
  const greetingEl = document.getElementById('heroGreeting');
  if (greetingEl) {
    const now = new Date();
    const hour = now.getHours();
    let period = 'Good Evening';
    if (hour >= 5 && hour < 12) period = 'Good Morning';
    else if (hour >= 12 && hour < 17) period = 'Good Afternoon';
    else if (hour >= 17 && hour < 21) period = 'Good Evening';
    else period = 'Good Night';

    greetingEl.textContent = period;
  }

  const splash = document.getElementById('introSplash');
  const splashWord = document.getElementById('splashWord');
  const targetBadge = document.getElementById('logoBadge');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    document.querySelectorAll('.hero-bg video').forEach((v) => v.pause());
  }

  if (!splash || !splashWord || !targetBadge || reduceMotion) {
    if (splash) splash.remove();
    return;
  }

  setTimeout(() => {
    const fromRect = splashWord.getBoundingClientRect();
    const toRect = targetBadge.getBoundingClientRect();
    const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
    const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);

    splashWord.classList.add('is-flying');
    splashWord.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.24)`;
    splashWord.style.opacity = '0';
    splash.classList.add('is-fading');

    setTimeout(() => {
      targetBadge.classList.add('is-landed');
      splash.remove();
    }, 620);
  }, 620);
})();

// 1. Light/Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'editorial' : 'dark');
  });
}

// 2. Scroll Rail Fallback
if (!CSS.supports('animation-timeline: scroll()')) {
  const railFill = document.querySelector('.scroll-rail-fill');
  const syncRail = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (railFill) railFill.style.transform = `scaleY(${Math.min(1, Math.max(0, ratio))})`;
  };
  window.addEventListener('scroll', syncRail, { passive: true });
  syncRail();
}

// 2b. Shrink Navbar on Scroll + Collapsing Title
const syncScrollState = () => {
  document.body.classList.toggle('is-scrolled', window.scrollY > 56);
};
window.addEventListener('scroll', syncScrollState, { passive: true });
syncScrollState();

// 3. Active Section Tracking + Collapsing Breadcrumb Title
const navLinks = document.querySelectorAll('.nav-item');
const breadcrumb = document.getElementById('navBreadcrumb');
const crumbSection = document.getElementById('crumbSection');
const observedSections = document.querySelectorAll('section[data-nav]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const key = entry.target.dataset.nav;
      const label = entry.target.dataset.label || 'Home';

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.section === key);
      });

      if (crumbSection) crumbSection.textContent = label;
      if (breadcrumb) breadcrumb.classList.toggle('is-visible', key !== 'home');
    }
  },
  { rootMargin: '-40% 0px -45% 0px' }
);

observedSections.forEach((sec) => sectionObserver.observe(sec));

// 4. Push-Over Mobile Drawer
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

function setDrawerOpen(open) {
  if (!mobileDrawer || !mobileMenuBtn) return;
  mobileDrawer.hidden = !open;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('drawer-open', open);
}

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    setDrawerOpen(mobileDrawer.hidden);
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setDrawerOpen(false));
  });
}

// 4b. Hold for Shortcuts / Grows into a Menu on AA Logo Badge
const logoBadge = document.getElementById('logoBadge');
const shortcutsMenu = document.getElementById('shortcutsMenu');

function toggleShortcuts(show) {
  if (!shortcutsMenu || !logoBadge) return;
  const open = typeof show === 'boolean' ? show : shortcutsMenu.hidden;
  shortcutsMenu.hidden = !open;
  logoBadge.setAttribute('aria-expanded', String(open));
}

if (logoBadge && shortcutsMenu) {
  let holdTimer = null;
  let held = false;

  logoBadge.addEventListener('pointerdown', () => {
    held = false;
    holdTimer = setTimeout(() => {
      held = true;
      toggleShortcuts(true);
    }, 420);
  });

  logoBadge.addEventListener('pointerup', () => clearTimeout(holdTimer));
  logoBadge.addEventListener('pointercancel', () => clearTimeout(holdTimer));
  logoBadge.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    toggleShortcuts();
  });

  logoBadge.addEventListener('click', () => {
    if (held) return;
    if (!shortcutsMenu.hidden) {
      toggleShortcuts(false);
    } else {
      document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  shortcutsMenu.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-shortcut]');
    if (!btn) return;
    const action = btn.dataset.shortcut;
    if (action === 'copy-email') await navigator.clipboard?.writeText('creativealeem90@gmail.com');
    if (action === 'copy-phone') await navigator.clipboard?.writeText('+91 6396 256 857');
    if (action === 'toggle-theme') themeToggle?.click();
    toggleShortcuts(false);
  });

  document.addEventListener('click', (e) => {
    if (!shortcutsMenu.hidden && !e.target.closest('.nav-left')) {
      toggleShortcuts(false);
    }
  });
}

// 4c. Swipe Between Tabs (#projects) & Swipe Back Anywhere (Modals / Drawer)
let swipeStartX = 0;
let swipeStartY = 0;

document.addEventListener('pointerdown', (e) => {
  swipeStartX = e.clientX;
  swipeStartY = e.clientY;
});

document.addEventListener('pointerup', (e) => {
  const dx = e.clientX - swipeStartX;
  const dy = e.clientY - swipeStartY;
  if (Math.abs(dx) < 75 || Math.abs(dy) > Math.abs(dx) * 0.75) return;

  // Swipe back anywhere to close open dialogs or push-over drawer
  if (dx > 75) {
    if (document.body.classList.contains('drawer-open')) {
      setDrawerOpen(false);
      return;
    }
    const openDialog = document.querySelector('dialog[open]');
    if (openDialog) {
      openDialog.close();
      return;
    }
  }

  // Swipe between project tabs when swiping inside #projects
  if (e.target.closest('#projects')) {
    const tabs = Array.from(document.querySelectorAll('.filter-pill'));
    const activeIdx = tabs.findIndex((t) => t.classList.contains('is-active'));
    if (activeIdx !== -1) {
      const nextIdx = dx < 0 ? Math.min(tabs.length - 1, activeIdx + 1) : Math.max(0, activeIdx - 1);
      tabs[nextIdx]?.click();
    }
  }
});

// 5. Interactive Creative Universe Nodes
const universeReadout = document.getElementById('universeReadout');
const universeNodes = document.querySelectorAll('.u-node');
universeNodes.forEach((node) => {
  const showTool = () => {
    universeNodes.forEach((n) => n.classList.remove('is-selected'));
    node.classList.add('is-selected');
    if (universeReadout) universeReadout.textContent = node.dataset.tool || '';
  };
  node.addEventListener('mouseenter', showTool);
  node.addEventListener('focus', showTool);
  node.addEventListener('click', showTool);
});

// 6. Projects Horizontal Marquee + Filter + Pause/Play
const projectsTrack = document.getElementById('projectsTrack');
const projectsMarquee = document.getElementById('projectsMarquee');
const carouselToggle = document.getElementById('carouselToggle');
const filterPills = document.querySelectorAll('.filter-pill');

if (projectsTrack) {
  // Duplicate cards once for seamless infinite marquee when viewing "All"
  const originals = Array.from(projectsTrack.children);
  originals.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('data-clone', 'true');
    clone.setAttribute('aria-hidden', 'true');
    projectsTrack.appendChild(clone);
  });
  projectsTrack.classList.add('is-animated');
}

if (carouselToggle && projectsMarquee) {
  carouselToggle.addEventListener('click', () => {
    const paused = projectsMarquee.classList.toggle('is-paused');
    carouselToggle.textContent = paused ? 'Play' : 'Pause';
    carouselToggle.setAttribute('aria-label', paused ? 'Play scrolling projects' : 'Pause scrolling projects');
  });
}

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const filter = pill.dataset.filter;
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });

    if (!projectsTrack) return;
    const isAll = filter === 'all';
    projectsTrack.classList.toggle('is-animated', isAll);
    projectsTrack.querySelectorAll('.proj-card').forEach((card) => {
      if (card.hasAttribute('data-clone')) {
        card.hidden = !isAll;
      } else {
        card.hidden = !isAll && card.dataset.category !== filter;
      }
    });
  });
});

// 7. Light-Dismiss Polyfill Helper for <dialog>
function enableLightDismissFallback(dlg) {
  if (!dlg || 'closedBy' in HTMLDialogElement.prototype) return;
  dlg.addEventListener('click', (event) => {
    if (event.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    const inside = r.top <= event.clientY && event.clientY <= r.bottom && r.left <= event.clientX && event.clientX <= r.right;
    if (!inside) dlg.close();
  });
}

// 8. Case Study Dialog
const projectDialog = document.getElementById('projectDialog');
const dialogClose = document.getElementById('dialogClose');
const dialogImage = document.getElementById('dialogImage');
const dialogBadge = document.getElementById('dialogBadge');
const dialogTitle = document.getElementById('dialogTitle');
const dialogSummary = document.getElementById('dialogSummary');
const dialogDeliverables = document.getElementById('dialogDeliverables');
const dialogTools = document.getElementById('dialogTools');
const dialogBookBtn = document.getElementById('dialogBookBtn');

enableLightDismissFallback(projectDialog);

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-project]');
  if (!trigger || !projectDialog) return;
  const data = PROJECTS[trigger.dataset.openProject];
  if (!data) return;

  dialogImage.src = data.image;
  dialogImage.alt = data.title;
  dialogBadge.textContent = data.badge;
  dialogTitle.textContent = data.title;
  dialogSummary.textContent = data.summary;
  dialogDeliverables.innerHTML = data.deliverables.map((d) => `<li>${d}</li>`).join('');
  dialogTools.innerHTML = data.tools.map((t) => `<span>${t}</span>`).join('');
  projectDialog.showModal();
});

dialogClose?.addEventListener('click', () => projectDialog?.close());
dialogBookBtn?.addEventListener('click', () => projectDialog?.close());

// 9. Intro Dialog
const introDialog = document.getElementById('introDialog');
const openIntroBtn = document.getElementById('openIntroBtn');
const introClose = document.getElementById('introClose');
const introToProjects = document.getElementById('introToProjects');
const introToContact = document.getElementById('introToContact');

enableLightDismissFallback(introDialog);
openIntroBtn?.addEventListener('click', () => introDialog?.showModal());
introClose?.addEventListener('click', () => introDialog?.close());
introToProjects?.addEventListener('click', () => introDialog?.close());
introToContact?.addEventListener('click', () => introDialog?.close());

// 9b. Subtle 3D Mouse Parallax on the Hero Studio Stage
const heroSection = document.getElementById('home');
const heroStage = document.querySelector('.hero-stage-16x9');
const allowParallax =
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  window.matchMedia('(pointer: fine)').matches;

if (heroSection && heroStage && allowParallax) {
  heroSection.addEventListener('pointermove', (e) => {
    const r = heroSection.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    heroStage.style.transform = `translate(calc(-50% + ${(-nx * 14).toFixed(1)}px), calc(-50% + ${(-ny * 10).toFixed(1)}px)) scale(1.02)`;
  });
  heroSection.addEventListener('pointerleave', () => {
    heroStage.style.transform = 'translate(-50%, -50%)';
  });
}

// 10. Command Palette (⌘K / Ctrl+K)
const cmdTrigger = document.getElementById('cmdTrigger');
const cmdDialog = document.getElementById('cmdDialog');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');
const cmdClose = document.getElementById('cmdClose');

enableLightDismissFallback(cmdDialog);

function renderCmdItems(query = '') {
  if (!cmdList) return;
  const q = query.trim().toLowerCase();
  const matches = NAV_ITEMS_CMD.filter((item) => item.label.toLowerCase().includes(q));
  cmdList.innerHTML = matches
    .map(
      (item) =>
        `<li><button type="button" data-href="${item.href}"><span>${item.label}</span><span class="cmd-type">${item.type}</span></button></li>`
    )
    .join('');
}

function openCmd() {
  if (!cmdDialog) return;
  renderCmdItems('');
  if (cmdInput) cmdInput.value = '';
  cmdDialog.showModal();
  cmdInput?.focus();
}

cmdTrigger?.addEventListener('click', openCmd);
cmdClose?.addEventListener('click', () => cmdDialog?.close());
cmdInput?.addEventListener('input', (e) => renderCmdItems(e.target.value));
cmdList?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-href]');
  if (!btn) return;
  cmdDialog?.close();
  document.querySelector(btn.dataset.href)?.scrollIntoView({ behavior: 'smooth' });
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdDialog?.open) cmdDialog.close();
    else openCmd();
  }
});

// 11. Copy Chips & Inquiry Form
document.querySelectorAll('.copy-chip').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy || '');
      const prev = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = prev; }, 1600);
    } catch {
      btn.textContent = 'Copy failed';
    }
  });
});

const inquiryForm = document.getElementById('inquiryForm');
const formFeedback = document.getElementById('formFeedback');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!inquiryForm.reportValidity()) return;
    const fd = new FormData(inquiryForm);
    const subject = encodeURIComponent(`Portfolio Inquiry: ${fd.get('type')} — ${fd.get('name')}`);
    const body = encodeURIComponent(
      `Hi Aleem,\n\nName: ${fd.get('name')}\nEmail: ${fd.get('email')}\nService: ${fd.get('type')}\n\nDetails:\n${fd.get('notes')}\n`
    );
    if (formFeedback) formFeedback.textContent = 'Opening your email client…';
    window.location.href = `mailto:creativealeem90@gmail.com?subject=${subject}&body=${body}`;
  });
}
