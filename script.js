(() => {
  'use strict';

  // Privacy-first: all selections live in temporary memory only (zero browser storage or cookies).
  const $ = (id) => document.getElementById(id);

  // Documented SMILE Camp 2026 memories grounded in the facilitation package & itinerary
  const MEMORIES = {
    family: {
      title: 'Family Groups',
      bg: '#fff1e6',
      border: '#f2c7a5',
      accent: '#b84c20',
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
      bg: '#e7f4fb',
      border: '#aed5ea',
      accent: '#1a5f80',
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
      bg: '#e8f5e6',
      border: '#b2dbb0',
      accent: '#24683b',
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
      bg: '#fef6dc',
      border: '#ecd182',
      accent: '#8f5e0c',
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
      bg: '#f2ecfc',
      border: '#cbbbe9',
      accent: '#5a3b8c',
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
      bg: '#e3f6f2',
      border: '#a3d9ce',
      accent: '#166659',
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
      bg: '#fcece9',
      border: '#e9beb6',
      accent: '#9c3e32',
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
      bg: '#fef0e2',
      border: '#efc092',
      accent: '#a84914',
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

  const heroPhoto = $('hero-photo');
  const heroFallback = $('hero-fallback');
  const memoryCards = [...document.querySelectorAll('.memory-card[data-memory]')];
  const surpriseBtn = $('surprise-btn');

  const stage = $('experience-stage');
  const stageArt = $('stage-art');
  const stageTitle = $('stage-title');
  const stageRemember = $('stage-remember');
  const stageLearn = $('stage-learn');
  const stageWhy = $('stage-why');
  const stageTakeaway = $('stage-takeaway');
  const changeMemoryBtn = $('change-memory');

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

  const state = {
    memoryId: null,
    action: '',
    when: ''
  };

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');

  // Graceful hero photo fallback when gitignored local photo is absent
  function showHeroFallback() {
    if (heroPhoto) heroPhoto.hidden = true;
    if (heroFallback) heroFallback.hidden = false;
  }

  if (heroPhoto) {
    heroPhoto.addEventListener('error', showHeroFallback);
    if (heroPhoto.complete && heroPhoto.naturalWidth === 0) {
      showHeroFallback();
    }
  }

  function cleanPhrase(text) {
    return text.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
  }

  function buildPromiseText() {
    const cleanAction = cleanPhrase(state.action).replace(/^I will\s+/i, '');
    const cleanWhen = cleanPhrase(state.when);
    return `I will ${cleanAction} ${cleanWhen}.`;
  }

  function openMemory(memoryId, shouldScroll = true) {
    const data = MEMORIES[memoryId];
    if (!data) return;

    state.memoryId = memoryId;
    state.action = '';
    state.when = '';

    // Highlight selected card
    memoryCards.forEach((card) => {
      card.setAttribute('aria-pressed', String(card.dataset.memory === memoryId));
    });

    // Apply memory theme colors to stage
    stage.style.setProperty('--stage-bg', data.bg);
    stage.style.setProperty('--stage-border', data.border);
    stage.style.setProperty('--stage-accent', data.accent);

    // Clone the card's SVG illustration into the stage header
    const sourceCard = memoryCards.find((c) => c.dataset.memory === memoryId);
    const sourceSvg = sourceCard?.querySelector('.memory-art svg');
    stageArt.textContent = '';
    if (sourceSvg) {
      stageArt.appendChild(sourceSvg.cloneNode(true));
    }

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

      btn.addEventListener('click', () => {
        chooseActivity(item.action, btn);
      });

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
    promiseStatus.textContent = '';

    stage.hidden = false;

    if (shouldScroll) {
      stage.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      stageTitle.focus({ preventScroll: true });
    }
  }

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
      customTimeBox.hidden = false;
      customTimeInput.focus();
      return;
    }

    customTimeBox.hidden = true;
    state.when = whenValue;
    renderPromise(true);
  }

  function renderPromise(shouldScroll) {
    const data = MEMORIES[state.memoryId];
    if (!data || !state.action || !state.when) return;

    const sentence = buildPromiseText();
    promiseStatement.textContent = sentence;
    promiseEdit.value = sentence;
    promiseReflect.textContent = data.reflect;
    promiseStatus.textContent = '';
    promiseStage.hidden = false;

    if (shouldScroll) {
      promiseStage.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
    }
  }

  // Wire up the 8 camp memory cards
  memoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      openMemory(card.dataset.memory, true);
    });
  });

  // Secondary surprise memory picker
  surpriseBtn.hidden = false;
  let lastSurpriseId = '';

  surpriseBtn.addEventListener('click', () => {
    const ids = Object.keys(MEMORIES).filter((id) => id !== lastSurpriseId);
    const pickedId = ids[Math.floor(Math.random() * ids.length)] || 'family';
    lastSurpriseId = pickedId;
    openMemory(pickedId, true);
  });

  // Return to memory grid
  changeMemoryBtn.addEventListener('click', () => {
    $('memories').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    const currentCard = memoryCards.find((c) => c.dataset.memory === state.memoryId) || memoryCards[0];
    if (currentCard) currentCard.focus({ preventScroll: true });
  });

  // Wire up timing pills
  whenPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      chooseWhen(pill.dataset.when, pill);
    });
  });

  function applyCustomTime() {
    const val = cleanPhrase(customTimeInput.value);
    if (!val) {
      customTimeInput.focus();
      return;
    }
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
    if (isOpening) {
      promiseEdit.focus();
    }
  });

  promiseEdit.addEventListener('input', () => {
    const cleaned = promiseEdit.value.trim();
    promiseStatement.textContent = cleaned || buildPromiseText();
    promiseStatus.textContent = '';
  });

  // Copy, Print, Start again
  copyPromiseBtn.addEventListener('click', async () => {
    const text = `${promiseStatement.textContent}\nReflect: ${promiseReflect.textContent}`;
    try {
      await navigator.clipboard.writeText(text);
      promiseStatus.textContent = 'Copied! Write it in your SMILE journal or paste it in your notes.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(promiseStatement);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
      promiseStatus.textContent = 'Promise selected — press Ctrl+C (or Cmd+C) to copy.';
    }
  });

  printPromiseBtn.addEventListener('click', () => {
    window.print();
  });

  startAgainBtn.addEventListener('click', () => {
    state.memoryId = null;
    state.action = '';
    state.when = '';
    memoryCards.forEach((card) => card.setAttribute('aria-pressed', 'false'));
    stage.hidden = true;
    $('memories').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    if (memoryCards[0]) memoryCards[0].focus({ preventScroll: true });
  });
})();
