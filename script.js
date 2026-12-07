(() => {
  'use strict';

  // Privacy-first: all selections live in temporary memory only (zero browser storage or cookies).
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;

  // Documented SMILE Camp 2026 memories grounded in the facilitation package & itinerary.
  // (Card colours live in the HTML as --c / --c-dark / --c-soft custom properties.)
  const MEMORIES = {
    family: {
      title: 'Family Groups',
      remember: 'You met your SMILE family, played the Shoulder Name Game and sat with someone new during meal challenges.',
      learn: 'Everyone deserves to feel welcome and included.',
      why: 'One friendly hello can turn a lonely hallway or lunch table into a place where someone feels like they belong.',
      takeaway: '',
      activities: [
        { label: 'Invite someone new to sit with you', action: 'invite someone new to sit with me' },
        { label: 'Ask someone to join your game or group', action: 'ask someone to join our game or group' },
        { label: 'Say hi to someone you do not usually talk to', action: 'say hi to someone I do not usually talk to' }
      ],
      reflect: 'How did the other person react, and how did it make you feel?'
    },
    rope: {
      title: 'Rope Challenges',
      remember: 'You balanced straws together in the Straw Web and moved as one team holding the rope during Rope Orienteering.',
      learn: 'Great teams listen first and give everyone a chance to help.',
      why: 'School projects, teams and games feel better when every voice counts — not just the loudest one.',
      takeaway: '',
      activities: [
        { label: 'Ask for someone’s idea before sharing yours', action: 'ask for someone else’s idea before sharing mine' },
        { label: 'Make sure everyone in your group gets a turn', action: 'make sure everyone in my group gets a turn' },
        { label: 'Cheer on a classmate when something feels tricky', action: 'cheer on a classmate when something feels tricky' }
      ],
      reflect: 'What changed when you slowed down and really listened?'
    },
    trust: {
      title: 'Trust Walk',
      remember: 'You guided a blindfolded partner and group outdoors using calm, clear words on the Trust Walk.',
      learn: 'Trust grows when our words and actions match.',
      why: 'Community starts when people know they can count on you to be honest, kind and reliable.',
      takeaway: '',
      activities: [
        { label: 'Keep a promise you make to someone', action: 'keep a promise I make to someone' },
        { label: 'Walk away from gossip and protect a friend’s privacy', action: 'walk away from gossip and protect a friend’s privacy' },
        { label: 'Do your part when your group counts on you', action: 'do my part when my group counts on me' }
      ],
      reflect: 'What did you do that helped someone feel safe counting on you?'
    },
    silhouettes: {
      title: 'Silhouettes',
      remember: 'You traced your silhouette with a flashlight, wrote your “I AM” strengths inside and read the love your family wrote outside.',
      learn: 'You have real gifts and inner beauty — and others do too.',
      why: 'Many classmates doubt themselves. Pointing out one real strength can stick with someone all week.',
      takeaway: '',
      activities: [
        { label: 'Tell someone one real strength you notice in them', action: 'tell someone one real strength I notice in them' },
        { label: 'Write 3 strengths about yourself in your SMILE journal', action: 'write three strengths about myself in my SMILE journal' },
        { label: 'Say something kind if someone puts themselves down', action: 'say something kind if someone puts themselves down' }
      ],
      reflect: 'What strength did you notice in yourself or someone else?'
    },
    follower: {
      title: 'First Follower',
      remember: 'You watched how one brave person joining in turned a solo dancer into a whole movement in First Follower.',
      learn: 'Leaders use their influence to lift other people up.',
      why: 'You don’t need a title to lead — being the first person to back up something positive gives others courage.',
      takeaway: '',
      activities: [
        { label: 'Let someone else pick, speak or lead', action: 'let someone else pick, speak or lead' },
        { label: 'Be the first to back up a classmate’s good idea', action: 'be the first person to back up a classmate’s good idea' },
        { label: 'Ask a teacher to share a 5-minute SMILE game', action: 'ask a teacher if I can share a 5-minute SMILE game' }
      ],
      reflect: 'How did sharing the spotlight change the mood of the group?'
    },
    molecules: {
      title: 'Molecules',
      remember: 'Remember playing Molecules? We had to form groups. Sometimes people were included, and sometimes people were left out.',
      learn: 'We play Molecules every day. Think about lunchtime, recess, group projects and hanging out with friends. Every time we choose who gets to join us, we can either include someone or leave them out. A community grows when we make room for others.',
      why: 'Nobody likes feeling left out. You have the power to help someone feel like they belong.',
      takeaway: 'Don’t leave people out. Bring people in.',
      activities: [
        { label: 'Invite someone who is alone to join my group', action: 'invite someone who is alone to join my group' },
        { label: 'Include someone I don’t usually hang out with', action: 'include someone I don’t usually hang out with' },
        { label: 'Make sure nobody is left out during a group activity', action: 'make sure nobody is left out during a group activity' }
      ],
      reflect: 'Who did you help feel included? What happened when you made room for them?'
    },
    gratitude: {
      title: 'Gratitude Rocks',
      remember: 'You shared family prayers, held your Gratitude Rock and saw how a thankful mindset changes a day in 2 Perspectives.',
      learn: 'Small acts of kindness and gratitude can brighten someone’s whole day.',
      why: 'Saying thank you and helping quietly reminds people at your school that they are seen and appreciated.',
      takeaway: '',
      activities: [
        { label: 'Help someone without waiting for a thank-you', action: 'help someone without waiting for a thank-you' },
        { label: 'Thank a teacher, custodian, bus driver or classmate', action: 'thank a teacher, custodian, bus driver or classmate' },
        { label: 'Name one thing you are grateful for in the morning', action: 'name one thing I am grateful for in the morning' }
      ],
      reflect: 'How did choosing kindness or gratitude change your day?'
    },
    fire: {
      title: 'Fire Ceremony',
      remember: 'You let go of a negative belief at the Fire Ceremony and wrote personal Self Promises in your SMILE journal.',
      learn: 'You can let go of doubt and take one brave, positive step forward.',
      why: 'Growing takes courage. One small step outside your comfort zone helps you become a stronger friend and leader.',
      takeaway: '',
      activities: [
        { label: 'Try one small thing you’ve been nervous to try, safely', action: 'try one small thing I have been nervous to try, safely' },
        { label: 'Swap a negative thought for a true strength', action: 'swap a negative thought for a true strength' },
        { label: 'Re-read your Self Promises in your SMILE journal', action: 're-read my Self Promises in my SMILE journal' }
      ],
      reflect: 'What felt hard at first, and what are you proud of trying?'
    }
  };

  const FAMILIES = {
    sun: 'Sun', moon: 'Moon', earth: 'Earth', water: 'Water', fire: 'Fire', air: 'Air', stars: 'Stars'
  };

  // ---------- Element references ----------
  const heroPhoto = $('hero-photo');
  const heroPicture = $('hero-picture');
  const heroFallback = $('hero-fallback');
  const memoryGrid = $('memory-grid');
  const memoryCards = [...document.querySelectorAll('.memory-card[data-memory]')];
  const surpriseBtn = $('surprise-btn');
  const rouletteStatus = $('roulette-status');

  const stage = $('experience-stage');
  const stageArt = $('stage-art');
  const stageTitle = $('stage-title');
  const stageRemember = $('stage-remember');
  const stageLearn = $('stage-learn');
  const stageWhy = $('stage-why');
  const stageTakeaway = $('stage-takeaway');
  const changeMemoryBtn = $('change-memory');
  const closeBtn = $('drawer-close');

  const activityOptions = $('activity-options');
  const whenStep = $('when-step');
  const whenHeading = $('when-heading');
  const whenPills = [...document.querySelectorAll('.when-pill')];
  const customTimeBox = $('custom-time-box');
  const customTimeInput = $('custom-time-input');
  const applyCustomTimeBtn = $('apply-custom-time');

  const promiseStage = $('promise-stage');
  const promiseStatement = $('promise-statement');
  const promiseEdit = $('promise-edit');
  const customizeBox = $('customize-box');
  const toggleCustomizeBtn = $('toggle-customize');
  const promiseReflect = $('promise-reflect');
  const copyPromiseBtn = $('copy-promise');
  const printPromiseBtn = $('print-promise');
  const startAgainBtn = $('start-again');
  const promiseStatus = $('promise-status');
  const useSuggestedPromiseBtn = $('use-suggested-promise');
  const copyFallback = $('copy-fallback');
  const copyText = $('copy-text');

  const state = { memoryId: null, action: '', when: '', customizedPromise: '', timingPending: false };
  let drawerOpener = null;
  let copyRequest = 0;

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reduceQuery.matches;
  const scrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');
  const hasGsap = () => typeof window.gsap !== 'undefined';

  // ---------- Small motion helpers ----------
  // Spring an element in from a start state. CSS transitions are paused while GSAP drives the transform.
  function springFrom(el, from, to) {
    if (!el || !hasGsap() || prefersReducedMotion()) return;
    el.classList.add('is-animating');
    window.gsap.fromTo(el, from, Object.assign({
      duration: 0.9,
      ease: 'elastic.out(1, 0.45)',
      clearProps: 'transform,opacity',
      overwrite: 'auto',
      onComplete: () => el.classList.remove('is-animating')
    }, to || {}));
  }

  const CONFETTI_COLORS = ['#F59E0B', '#FB923C', '#FACC15', '#22A453', '#38B6E8', '#C050D8', '#EF4B2B'];

  function originFor(el) {
    if (!el) return { x: 0.5, y: 0.6 };
    const r = el.getBoundingClientRect();
    return { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight };
  }

  function burst(el, opts, fn) {
    const fire = fn || window.confetti;
    if (typeof fire !== 'function' || prefersReducedMotion()) return;
    fire(Object.assign({
      particleCount: 90,
      spread: 80,
      startVelocity: 40,
      ticks: 190,
      gravity: 1.1,
      scalar: 1,
      origin: originFor(el),
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true
    }, opts || {}));
  }

  let confettiLoad;
  function loadConfetti() {
    if (!confettiLoad) {
      confettiLoad = new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'vendor/confetti.browser.js';
        script.onload = resolve;
        script.onerror = resolve;
        document.head.appendChild(script);
      });
    }
    return confettiLoad;
  }

  let dialogConfetti = null;

  // ---------- Hero photo fallback ----------
  function showHeroFallback() {
    heroPicture.hidden = true;
    heroFallback.removeAttribute('hidden');
  }
  if (heroPhoto) {
    heroPhoto.addEventListener('error', showHeroFallback);
    if (heroPhoto.complete && heroPhoto.naturalWidth === 0) showHeroFallback();
  }

  // =========================================================
  // SEVEN FAMILIES BADGE DOCK
  // =========================================================
  const dock = $('badge-dock');
  const badges = dock ? [...dock.querySelectorAll('.badge[data-family]')] : [];
  const banner = $('family-banner');
  const bannerEmblem = $('family-banner-emblem');
  const bannerText = $('family-banner-text');
  const chip = $('family-chip');
  const chipEmblem = $('family-chip-emblem');
  const chipText = $('family-chip-text');

  // Static copy of a badge coin (decorative) for the banner, chip and reunion row.
  function emblemFor(badge) {
    const wrap = document.createElement('span');
    wrap.className = 'emblem';
    wrap.setAttribute('style', badge.getAttribute('style') || '');
    wrap.appendChild(badge.querySelector('.badge-coin').cloneNode(true));
    return wrap;
  }

  const reunionEmblems = $('reunion-emblems');
  if (reunionEmblems) {
    badges.forEach((badge) => {
      const mini = emblemFor(badge);
      mini.classList.add('emblem-mini');
      reunionEmblems.appendChild(mini);
    });
  }

  const badgeTimers = new WeakMap();

  function selectFamily(badge) {
    const id = badge.dataset.family;
    const name = FAMILIES[id];
    root.dataset.family = id;

    badges.forEach((b) => b.setAttribute('aria-pressed', String(b === badge)));

    bannerEmblem.textContent = '';
    bannerEmblem.appendChild(emblemFor(badge));
    bannerText.textContent = `You’re in the ${name} family! Tap another badge to switch.`;
    banner.dataset.empty = 'false';

    chipEmblem.textContent = '';
    chipEmblem.appendChild(emblemFor(badge));
    chipText.textContent = `${name} family`;
    chip.hidden = false;

    window.clearTimeout(badgeTimers.get(badge));
    badge.classList.add('is-playing');
    badgeTimers.set(badge, window.setTimeout(() => badge.classList.remove('is-playing'), 1800));

    const coin = badge.querySelector('.badge-coin');
    springFrom(coin, { scale: 0.6, rotate: -25 });
    springFrom(banner, { scale: 0.88, y: 14 }, { duration: 0.8 });
    springFrom(chip, { scale: 0.4, y: 20 }, { duration: 0.8 });
  }

  badges.forEach((badge) => badge.addEventListener('click', () => selectFamily(badge)));

  // Hide the floating family chip while the Seven Families section or footer is in view
  const familiesSection = $('families');
  const footerEl = document.querySelector('.site-footer');
  if (chip && 'IntersectionObserver' in window) {
    let familiesVisible = false;
    let footerVisible = false;
    const syncChip = () => chip.classList.toggle('is-obscured', familiesVisible || footerVisible);
    const chipObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === familiesSection) familiesVisible = entry.isIntersecting;
        if (entry.target === footerEl) footerVisible = entry.isIntersecting;
      });
      syncChip();
    }, { threshold: 0 });
    if (familiesSection) chipObserver.observe(familiesSection);
    if (footerEl) chipObserver.observe(footerEl);
  }

  // =========================================================
  // MEMORY DRAWER + SMILE PROMISE BUILDER (logic preserved)
  // =========================================================
  function cleanPhrase(text) {
    return text.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
  }

  function buildPromiseText() {
    const cleanAction = cleanPhrase(state.action).replace(/^I will\s+/i, '');
    const cleanWhen = cleanPhrase(state.when);
    return `I will ${cleanAction} ${cleanWhen}.`;
  }

  function openMemory(memoryId, opener) {
    const data = MEMORIES[memoryId];
    if (!data) return;

    state.memoryId = memoryId;
    state.action = '';
    state.when = '';
    state.customizedPromise = '';
    state.timingPending = false;
    drawerOpener = opener;

    memoryCards.forEach((card) => {
      card.setAttribute('aria-pressed', String(card.dataset.memory === memoryId));
    });

    const sourceCard = memoryCards.find((c) => c.dataset.memory === memoryId);
    if (sourceCard) {
      sourceCard.classList.add('is-seen'); // in-memory only — never stored
      ['--c', '--c-dark', '--c-soft'].forEach((prop) => {
        const val = sourceCard.style.getPropertyValue(prop);
        const target = { '--c': '--stage-c', '--c-dark': '--stage-dark', '--c-soft': '--stage-soft' }[prop];
        if (val) stage.style.setProperty(target, val);
      });
    }

    // Clone the card's SVG illustration into the drawer header
    const sourceSvg = sourceCard?.querySelector('.memory-art svg');
    stageArt.textContent = '';
    if (sourceSvg) stageArt.appendChild(sourceSvg.cloneNode(true));

    stageTitle.textContent = data.title;
    stageRemember.textContent = data.remember;
    stageLearn.textContent = data.learn;
    stageWhy.textContent = data.why || '';
    if (data.takeaway) {
      stageTakeaway.textContent = data.takeaway;
      stageTakeaway.hidden = false;
    } else {
      stageTakeaway.textContent = '';
      stageTakeaway.hidden = true;
    }

    // Render 3 big selectable activity buttons
    activityOptions.textContent = '';
    data.activities.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'activity-btn';
      btn.setAttribute('aria-pressed', 'false');

      const labelSpan = document.createElement('span');
      labelSpan.textContent = item.label;

      const tagSpan = document.createElement('span');
      tagSpan.className = 'activity-tag';
      tagSpan.textContent = 'Pick this →';

      btn.append(labelSpan, tagSpan);
      btn.addEventListener('click', () => chooseActivity(item.action, btn));
      activityOptions.appendChild(btn);
    });

    // Reset downstream progressive steps
    whenStep.hidden = true;
    customTimeBox.hidden = true;
    customTimeInput.value = '';
    whenPills.forEach((pill) => pill.setAttribute('aria-pressed', 'false'));

    promiseStage.hidden = true;
    customizeBox.hidden = true;
    toggleCustomizeBtn.setAttribute('aria-expanded', 'false');
    updatePromiseActions();

    if (!stage.open) {
      stage.showModal();
      root.classList.add('dialog-open');
    }
    stage.scrollTop = 0;
    stageTitle.focus({ preventScroll: true });
  }

  function closeDrawer() {
    if (stage.open) stage.close();
  }

  stage.addEventListener('close', () => {
    root.classList.remove('dialog-open');
    updatePromiseActions();
    dialogConfetti?.reset();
    drawerOpener?.focus();
    drawerOpener = null;
  });

  // Tapping the dimmed backdrop closes the drawer
  stage.addEventListener('click', (event) => {
    if (event.target === stage) closeDrawer();
  });
  closeBtn.addEventListener('click', closeDrawer);

  function chooseActivity(actionText, activeBtn) {
    state.action = actionText;

    activityOptions.querySelectorAll('.activity-btn').forEach((btn) => {
      const isSelected = btn === activeBtn;
      btn.setAttribute('aria-pressed', String(isSelected));
      const tag = btn.querySelector('.activity-tag');
      if (tag) tag.textContent = isSelected ? 'Chosen ✓' : 'Pick this →';
    });

    whenStep.hidden = false;

    // If the student already chose a time earlier, update their promise immediately
    if (state.when) {
      renderPromise(false);
    } else {
      whenStep.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
      whenHeading.focus({ preventScroll: true });
    }
  }

  function chooseWhen(whenValue, activePill) {
    whenPills.forEach((pill) => pill.setAttribute('aria-pressed', String(pill === activePill)));

    if (whenValue === 'custom') {
      state.timingPending = true;
      updatePromiseActions();
      customTimeBox.hidden = false;
      customTimeInput.focus();
      return;
    }

    customTimeBox.hidden = true;
    state.timingPending = false;
    state.when = whenValue;
    renderPromise(true);
  }

  function updatePromiseActions() {
    copyRequest += 1;
    copyFallback.hidden = true;
    copyText.value = '';
    copyPromiseBtn.disabled = state.timingPending;
    printPromiseBtn.disabled = state.timingPending;
    promiseStatus.textContent = state.timingPending ? 'Use your new time to finish your promise.' : '';
  }

  function renderPromise(shouldScroll) {
    const data = MEMORIES[state.memoryId];
    if (!data || !state.action || !state.when) return;

    const wasHidden = promiseStage.hidden;
    const sentence = state.customizedPromise || buildPromiseText();
    promiseStatement.textContent = sentence;
    promiseEdit.value = sentence;
    useSuggestedPromiseBtn.hidden = !state.customizedPromise;
    promiseReflect.textContent = data.reflect;
    updatePromiseActions();
    promiseStage.hidden = false;

    if (shouldScroll) {
      promiseStage.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
    }
    if (wasHidden && !prefersReducedMotion()) {
      const memory = state.memoryId;
      const opener = drawerOpener;
      loadConfetti().then(() => {
        if (!stage.open || drawerOpener !== opener || state.memoryId !== memory ||
            promiseStage.hidden || prefersReducedMotion() || typeof window.confetti?.create !== 'function') return;
        dialogConfetti ||= window.confetti.create($('dialog-confetti'), { resize: true, disableForReducedMotion: true });
        burst(promiseStage, { particleCount: 70, ticks: 110, spread: 70, startVelocity: 34, origin: { x: 0.5, y: 0.7 } }, dialogConfetti);
      });
    }
  }

  memoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      cancelRoulette();
      openMemory(card.dataset.memory, card);
    });
  });

  changeMemoryBtn.addEventListener('click', () => {
    drawerOpener = memoryCards.find((card) => card.dataset.memory === state.memoryId);
    closeDrawer();
  });

  // Wire up timing pills
  whenPills.forEach((pill) => {
    pill.addEventListener('click', () => chooseWhen(pill.dataset.when, pill));
  });

  function applyCustomTime() {
    const val = cleanPhrase(customTimeInput.value);
    if (!val) {
      customTimeInput.focus();
      return;
    }
    state.timingPending = false;
    state.when = val;
    renderPromise(true);
  }

  applyCustomTimeBtn.addEventListener('click', applyCustomTime);
  customTimeInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      applyCustomTime();
    }
  });

  // Customize promise inline
  toggleCustomizeBtn.addEventListener('click', () => {
    const isOpening = customizeBox.hidden;
    customizeBox.hidden = !isOpening;
    toggleCustomizeBtn.setAttribute('aria-expanded', String(isOpening));
    if (isOpening) promiseEdit.focus();
  });

  promiseEdit.addEventListener('input', () => {
    state.customizedPromise = promiseEdit.value.trim();
    promiseStatement.textContent = state.customizedPromise || buildPromiseText();
    useSuggestedPromiseBtn.hidden = !state.customizedPromise;
    updatePromiseActions();
  });

  useSuggestedPromiseBtn.addEventListener('click', () => {
    state.customizedPromise = '';
    renderPromise(false);
    promiseEdit.focus();
  });

  copyPromiseBtn.addEventListener('click', async () => {
    const text = `${promiseStatement.textContent}\nReflect: ${promiseReflect.textContent}`;
    const request = ++copyRequest;
    try {
      await navigator.clipboard.writeText(text);
      if (stage.open && request === copyRequest) {
        promiseStatus.textContent = 'Copied! Write it in your SMILE journal or paste it in your notes.';
      }
    } catch {
      if (!stage.open || request !== copyRequest) return;
      copyText.value = text;
      copyFallback.hidden = false;
      promiseStatus.textContent = 'Touch and hold the text to copy it, or press Ctrl+C (Cmd+C on a Mac).';
      copyText.focus();
      copyText.select();
    }
  });

  printPromiseBtn.addEventListener('click', () => window.print());

  startAgainBtn.addEventListener('click', () => {
    state.memoryId = null;
    state.action = '';
    state.when = '';
    state.customizedPromise = '';
    state.timingPending = false;
    memoryCards.forEach((card) => card.setAttribute('aria-pressed', 'false'));
    drawerOpener = memoryCards[0];
    closeDrawer();
  });

  // =========================================================
  // SURPRISE MEMORY ROULETTE
  // =========================================================
  let lastSurpriseId = '';
  let roulette = null;

  function cancelRoulette() {
    if (!roulette) return;
    window.clearTimeout(roulette.timer);
    if (roulette.celebrating) window.confetti?.reset?.();
    roulette = null;
    surpriseBtn.removeAttribute('aria-disabled');
    rouletteStatus.textContent = '';
    memoryCards.forEach((card) => card.classList.remove('is-roulette'));
    memoryGrid.classList.remove('is-roulette-on');
  }

  function finishRoulette() {
    const target = roulette.target;
    cancelRoulette();
    lastSurpriseId = target.dataset.memory;
    rouletteStatus.textContent = `Surprise! ${MEMORIES[lastSurpriseId].title}.`;
    openMemory(lastSurpriseId, surpriseBtn);
  }

  surpriseBtn.addEventListener('click', () => {
    if (roulette) return;

    const choices = memoryCards.filter((card) => card.dataset.memory !== lastSurpriseId);
    const target = choices[Math.floor(Math.random() * choices.length)] || memoryCards[0];
    const spin = { target, timer: 0, celebrating: false };
    roulette = spin;
    if (prefersReducedMotion()) {
      finishRoulette();
      return;
    }

    surpriseBtn.setAttribute('aria-disabled', 'true');
    rouletteStatus.textContent = 'Picking a surprise memory…';
    const confettiReady = loadConfetti();

    const gridRect = memoryGrid.getBoundingClientRect();
    if (gridRect.top < 90 || gridRect.bottom > window.innerHeight) {
      memoryGrid.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
    }
    memoryGrid.classList.add('is-roulette-on');

    const total = memoryCards.length;
    let index = Math.floor(Math.random() * total);
    const steps = total + (memoryCards.indexOf(target) - index + total) % total;
    let step = 0;

    function tick() {
      memoryCards.forEach((card) => card.classList.remove('is-roulette'));
      memoryCards[index].classList.add('is-roulette');

      if (step === steps) {
        rouletteStatus.textContent = `Landed on ${MEMORIES[target.dataset.memory].title}!`;
        confettiReady.then(() => {
          if (roulette !== spin || prefersReducedMotion()) return;
          spin.celebrating = true;
          burst(target, { particleCount: 85, ticks: 85, spread: 100, startVelocity: 40 });
        });
        spin.timer = window.setTimeout(finishRoulette, 600);
        return;
      }
      index = (index + 1) % total;
      step += 1;
      spin.timer = window.setTimeout(tick, 60 + Math.pow(step / steps, 2.6) * 200);
    }

    tick();
  });

  reduceQuery.addEventListener('change', () => {
    if (!prefersReducedMotion()) return;
    if (roulette) finishRoulette();
    dialogConfetti?.reset();
  });

  if (typeof stage.showModal === 'function') {
    memoryGrid.hidden = false;
    surpriseBtn.hidden = false;
    $('memory-fallback').hidden = true;
  }

  // =========================================================
  // NAV: animated active pill that follows the page section
  // =========================================================
  const nav = $('site-nav');
  const navPill = $('nav-pill');
  if (nav && navPill && 'IntersectionObserver' in window) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sectionMap = new Map();
    const mapTo = (selector, index) => {
      const el = document.querySelector(selector);
      if (el) sectionMap.set(el, index);
    };
    mapTo('#top', -1);
    mapTo('#families', -1);
    mapTo('#mission', 0);
    mapTo('#trail-section', 0);
    mapTo('#memories', 1);
    mapTo('#toolkit', 1);
    mapTo('#reunion', 2);
    mapTo('#quests', 3);

    const setActive = (index) => {
      links.forEach((a, i) => {
        if (i === index) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      if (index >= 0) navPill.style.setProperty('--i', String(index));
      navPill.classList.toggle('is-on', index >= 0);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(sectionMap.get(entry.target));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sectionMap.forEach((_, el) => observer.observe(el));

    links.forEach((a, i) => a.addEventListener('click', () => setActive(i)));
  }

  // =========================================================
  // CAMP TRAIL (SVG path that draws itself)
  // =========================================================
  const trail = $('trail');
  const trailReveal = $('trail-reveal');
  const trailPaths = trail ? [$('trail-base'), $('trail-glow'), $('trail-lit'), trailReveal] : [];
  const checkpoints = trail ? [...trail.querySelectorAll('.checkpoint')] : [];
  let trailPoints = [];
  let trailLength = 0;
  let trailProgress = 0;

  function layoutTrail() {
    if (!trail || !checkpoints.length) return;
    const width = trail.clientWidth;
    const height = trail.clientHeight;
    if (!width || !height) return;

    trailPoints = checkpoints.map((el) => ({
      x: el.offsetLeft + el.offsetWidth / 2,
      y: el.offsetTop + el.offsetHeight / 2
    }));

    let d = `M ${trailPoints[0].x} ${trailPoints[0].y}`;
    for (let i = 1; i < trailPoints.length; i += 1) {
      const a = trailPoints[i - 1];
      const b = trailPoints[i];
      const dy = b.y - a.y;
      d += ` C ${a.x} ${a.y + dy * 0.6}, ${b.x} ${b.y - dy * 0.6}, ${b.x} ${b.y}`;
    }

    $('trail-svg').setAttribute('viewBox', `0 0 ${width} ${height}`);
    trailPaths.forEach((p) => p.setAttribute('d', d));
    trailLength = trailReveal.getTotalLength();
    trailReveal.style.strokeDasharray = String(trailLength);
    trail.classList.add('is-live');
    setTrailProgress(trailProgress);
  }

  function setTrailProgress(p) {
    trailProgress = Math.max(0, Math.min(1, p));
    if (!trailLength) return;
    trailReveal.style.strokeDashoffset = String(trailLength * (1 - trailProgress));
    const headY = trailReveal.getPointAtLength(trailProgress * trailLength).y;

    checkpoints.forEach((node, i) => {
      const shouldLight = trailProgress > 0.002 && headY >= trailPoints[i].y - 6;
      const isLit = node.classList.contains('is-lit');
      if (shouldLight && !isLit) {
        node.classList.add('is-lit');
        springFrom(node, { scale: 0.7 }, { duration: 0.9 });
      } else if (!shouldLight && isLit) {
        node.classList.remove('is-lit');
      }
    });
  }

  function showFullTrail() {
    layoutTrail();
    setTrailProgress(1);
  }

  // =========================================================
  // ROAD TO REUNION (stepping stones + embers)
  // =========================================================
  const stones = $('stones');
  const stoneBtns = stones ? [...stones.querySelectorAll('.stone')] : [];

  function lightStonesUpTo(index) {
    stoneBtns.forEach((s, i) => { if (i <= index) s.classList.add('is-lit'); });
  }

  stoneBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      stones.classList.add('is-live');
      lightStonesUpTo(index);
      if (!prefersReducedMotion()) {
        btn.classList.remove('is-hop');
        void btn.offsetWidth; // restart the hop animation
        btn.classList.add('is-hop');
      }
    });
    btn.addEventListener('animationend', () => btn.classList.remove('is-hop'));
  });

  function buildEmbers() {
    const host = $('embers');
    if (!host || prefersReducedMotion()) return;
    for (let i = 0; i < 18; i += 1) {
      const e = document.createElement('span');
      e.className = 'ember';
      e.style.setProperty('--x', `${4 + Math.random() * 92}%`);
      e.style.setProperty('--s', `${3 + Math.random() * 5}px`);
      e.style.setProperty('--d', `${3 + Math.random() * 2}s`);
      e.style.setProperty('--dl', `${-Math.random() * 2}s`);
      e.style.setProperty('--dx', `${(Math.random() - 0.5) * 90}px`);
      host.appendChild(e);
    }
  }

  // =========================================================
  // MOTION (GSAP + ScrollTrigger) — progressive enhancement
  // =========================================================
  function heroIntro(g) {
    const sprung = [...document.querySelectorAll('.hero-chip, .hero-lead, .hero-prompt, .hero-tagline')];
    sprung.forEach((el) => el.classList.add('is-animating'));

    const tl = g.timeline({ defaults: { ease: 'back.out(1.8)' } });
    tl.from('.hero-chip', { opacity: 0, y: -26, scale: 0.6, duration: 0.6 })
      .from('.hero-title .word', {
        opacity: 0,
        y: 90,
        scale: 0.55,
        rotation: (i) => (i % 2 ? 9 : -9),
        duration: 1.15,
        stagger: 0.09,
        ease: 'elastic.out(1, 0.6)'
      }, '-=0.3')
      .from('.hero-lead', { opacity: 0, y: 30, duration: 0.7 }, '-=0.7')
      .from('.hero-prompt', { y: 10, duration: 0.5 }, '-=0.45')
      .from('.hero-tagline', { opacity: 0, y: 12, duration: 0.6 }, '-=0.5')
      .from('#polaroid-stage', { y: 24, duration: 1.2, ease: 'back.out(1.5)' }, 0.25)
      .from('.tape', { scaleX: 0, duration: 0.45, stagger: 0.12, ease: 'back.out(2.4)' }, '-=0.6');

    tl.eventCallback('onComplete', () => {
      sprung.forEach((el) => el.classList.remove('is-animating'));
      g.set(sprung, { clearProps: 'transform,opacity' });
      g.set('.hero-title .word', { clearProps: 'transform,opacity' });
    });
  }

  function initPolaroid(g, context) {
    const stageEl = $('polaroid-stage');
    const card = $('polaroid');
    if (!stageEl || !card) return;

    const listeners = new AbortController();
    const { signal } = listeners;
    const rotX = g.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const rotY = g.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
    const rotZ = g.quickTo(card, 'rotation', { duration: 0.6, ease: 'power3.out' });
    const scaleX = g.quickTo(card, 'scaleX', { duration: 0.5, ease: 'power3.out' });
    const scaleY = g.quickTo(card, 'scaleY', { duration: 0.5, ease: 'power3.out' });

    stageEl.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = stageEl.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      rotY(px * 18);
      rotX(-py * 14);
      rotZ(-3 + px * 4);
      scaleX(1.04);
      scaleY(1.04);
    }, { signal });
    stageEl.addEventListener('pointerleave', () => {
      rotX(0); rotY(0); rotZ(-3); scaleX(1); scaleY(1);
    }, { signal });

    context.add('wobblePolaroid', (e) => {
      if (e.pointerType !== 'touch') return;
      g.timeline()
        .to(card, { rotation: 2, duration: 0.12, ease: 'power2.out', overwrite: 'auto' })
        .to(card, { rotation: -6, duration: 0.12, ease: 'power2.inOut' })
        .to(card, { rotation: -3, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
    });
    card.addEventListener('pointerdown', context.wobblePolaroid, { signal });
    return () => listeners.abort();
  }

  function scrollMotion(g) {
    // Generic section reveals
    g.utils.toArray('[data-reveal]').forEach((el) => {
      if (el.matches('details') || el.querySelector('a, button, summary')) return;
      const pop = el.dataset.reveal === 'pop';
      el.classList.add('is-animating');
      g.from(el, {
        opacity: 0,
        y: pop ? 50 : 36,
        scale: pop ? 0.82 : 1,
        duration: pop ? 0.9 : 0.8,
        ease: pop ? 'back.out(1.8)' : 'power3.out',
        clearProps: 'transform,opacity',
        onComplete: () => el.classList.remove('is-animating'),
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    // Trail: checkpoints bounce in, path draws as you scroll
    document.querySelectorAll('.trail-stop').forEach((stop, i) => {
      const node = stop.querySelector('.checkpoint');
      const card = stop.querySelector('.trail-card');
      const side = i % 2 === 0 ? -1 : 1;
      const trigger = { trigger: stop, start: 'top 86%', once: true };
      [node, card].forEach((el) => el.classList.add('is-animating'));
      g.from(node, { scale: 0, rotation: -120, duration: 1, ease: 'back.out(2.6)', clearProps: 'transform', onComplete: () => node.classList.remove('is-animating'), scrollTrigger: trigger });
      g.from(card, { opacity: 0, y: 40, x: side * 40, duration: 0.8, delay: 0.12, ease: 'back.out(1.5)', clearProps: 'transform,opacity', onComplete: () => card.classList.remove('is-animating'), scrollTrigger: trigger });
    });

    if (trail) {
      const driver = { p: 0 };
      g.to(driver, {
        p: 1,
        ease: 'none',
        onUpdate: () => setTrailProgress(driver.p),
        scrollTrigger: { trigger: trail, start: 'top 62%', end: 'bottom 72%', scrub: 0.6 }
      });
    }

    const camp = $('campfire-banner');
    if (camp) {
      camp.classList.add('is-animating');
      g.from(camp, {
        opacity: 0, y: 70, scale: 0.92,
        duration: 1,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity',
        onComplete: () => camp.classList.remove('is-animating'),
        scrollTrigger: { trigger: camp, start: 'top 88%', once: true }
      });
    }
  }

  function initMotion() {
    if (!trail) return;
    const g = window.gsap;

    if (!g) {
      // No animation library: everything stays visible, trail fully drawn.
      showFullTrail();
      window.addEventListener('resize', showFullTrail);
      return;
    }

    const ST = window.ScrollTrigger;
    if (ST) g.registerPlugin(ST);

    const mm = g.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', (context) => {
      layoutTrail();
      heroIntro(g);
      if (ST) scrollMotion(g);
      else showFullTrail();
      const stopPolaroid = initPolaroid(g, context);
      return () => {
        stopPolaroid?.();
        document.querySelectorAll('.is-animating').forEach((el) => el.classList.remove('is-animating'));
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      showFullTrail();
    });

    // Keep the trail aligned if layout changes (resize, fonts, orientation)
    let rafId = 0;
    const relayout = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        layoutTrail();
        if (ST) ST.refresh();
      });
    };
    if ('ResizeObserver' in window) new ResizeObserver(relayout).observe(trail);
    window.addEventListener('resize', relayout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  }

  buildEmbers();
  initMotion();
})();
