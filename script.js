(() => {
  'use strict';

  // Lesson data mirrors the static HTML cards so the page works with or without JS.
  // No personal data is stored or transmitted (no localStorage, sessionStorage, or cookies).
  const $ = (id) => document.getElementById(id);

  const cards = [...document.querySelectorAll('.lesson[data-lesson]')];
  const lessonSelect = $('lesson-select');
  const suggestionsWrap = $('suggestions-wrap');
  const actionChips = $('action-chips');
  const actionInput = $('action');
  const actionError = $('action-error');
  const whenSelect = $('when');
  const customWrap = $('custom-wrap');
  const customWhenInput = $('custom-when');
  const customWhenError = $('custom-when-error');
  const goalForm = $('goal-form');
  const goalHeading = $('goal-heading');
  const goalLessonLabel = $('goal-lesson-label');
  const goalText = $('goal-text');
  const goalReflect = $('goal-reflect');
  const copyBtn = $('copy');
  const printBtn = $('print');
  const resetBtn = $('reset-goal');
  const statusEl = $('status');
  const surpriseBtn = $('surprise');
  const randomBanner = $('random-banner');

  const DEFAULT_REFLECT = 'What happened when you tried it, and how did it make you feel?';

  const touched = {
    action: false,
    customWhen: false
  };

  // Build lesson lookup directly from the rendered cards (single source of truth).
  const lessons = new Map();
  cards.forEach((card) => {
    const id = card.dataset.lesson;
    const title = card.dataset.title || '';
    const reflect = card.dataset.reflect || DEFAULT_REFLECT;
    const choices = [...card.querySelectorAll('.try-choice')].map((btn) => ({
      action: btn.dataset.action || '',
      label: btn.querySelector('span')?.textContent?.trim() || btn.dataset.action || ''
    }));
    lessons.set(id, { id, title, reflect, choices, card });
  });

  function cleanPhrase(value) {
    return value
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/, '')
      .trim();
  }

  function setFieldError(input, errorEl, message) {
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  function renderChips(lessonId) {
    const lesson = lessons.get(lessonId);
    actionChips.textContent = '';

    if (!lesson || !lesson.choices.length) {
      suggestionsWrap.hidden = true;
      return;
    }

    suggestionsWrap.hidden = false;
    const currentAction = cleanPhrase(actionInput.value).toLowerCase();

    lesson.choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = choice.label.replace(/\.$/, '');
      btn.dataset.action = choice.action;
      const isActive = cleanPhrase(choice.action).toLowerCase() === currentAction;
      btn.setAttribute('aria-pressed', String(isActive));

      btn.addEventListener('click', () => {
        actionInput.value = choice.action;
        touched.action = true;
        syncChipStates();
        updateGoal();
      });

      actionChips.appendChild(btn);
    });
  }

  function syncChipStates() {
    const currentAction = cleanPhrase(actionInput.value).toLowerCase();
    actionChips.querySelectorAll('.chip').forEach((chip) => {
      const matches = cleanPhrase(chip.dataset.action || '').toLowerCase() === currentAction;
      chip.setAttribute('aria-pressed', String(matches));
    });
  }

  function updateGoal(showErrors = false) {
    const lesson = lessons.get(lessonSelect.value);
    const isCustomWhen = whenSelect.value === 'custom';

    customWrap.hidden = !isCustomWhen;
    customWhenInput.required = isCustomWhen;

    const cleanedAction = cleanPhrase(actionInput.value);
    const cleanedWhen = cleanPhrase(isCustomWhen ? customWhenInput.value : whenSelect.value);

    const actionInvalid = !cleanedAction;
    const whenInvalid = isCustomWhen && !cleanedWhen;

    if (touched.action || showErrors) {
      setFieldError(
        actionInput,
        actionError,
        actionInvalid ? 'Write one small action you want to try.' : ''
      );
    } else {
      setFieldError(actionInput, actionError, '');
    }

    if (isCustomWhen && (touched.customWhen || showErrors)) {
      setFieldError(
        customWhenInput,
        customWhenError,
        whenInvalid ? 'Add when you plan to try this goal.' : ''
      );
    } else {
      setFieldError(customWhenInput, customWhenError, '');
    }

    const isValid = Boolean(cleanedAction && cleanedWhen);

    goalLessonLabel.textContent = lesson ? lesson.title : 'My own SMILE idea';
    goalReflect.innerHTML = '';
    const reflectStrong = document.createElement('strong');
    reflectStrong.textContent = 'Journal check-in: ';
    goalReflect.append(reflectStrong, document.createTextNode(lesson ? lesson.reflect : DEFAULT_REFLECT));

    if (isValid) {
      const normalizedAction = cleanedAction.replace(/^I will\s+/i, '');
      goalText.textContent = `I will ${normalizedAction} ${cleanedWhen}.`;
    } else {
      goalText.textContent = 'Choose an action and a time to build your SMILE goal.';
    }

    copyBtn.disabled = !isValid;
    printBtn.disabled = !isValid;
    statusEl.textContent = '';

    return isValid;
  }

  function highlightCard(lessonId) {
    cards.forEach((card) => {
      card.classList.toggle('is-highlighted', card.dataset.lesson === lessonId);
    });
  }

  function selectLessonAndAction(lessonId, actionText, shouldScroll = false) {
    const lesson = lessons.get(lessonId);
    lessonSelect.value = lesson ? lessonId : 'custom';

    if (typeof actionText === 'string') {
      actionInput.value = actionText;
    } else if (lesson && lesson.choices.length) {
      actionInput.value = lesson.choices[0].action;
    } else {
      actionInput.value = '';
    }

    touched.action = false;
    renderChips(lessonSelect.value);
    updateGoal();
    highlightCard(lessonId);

    if (shouldScroll) {
      goalHeading.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      goalHeading.focus({ preventScroll: true });
    }
  }

  // Lesson card interactions: clicking any of the 3 "Try it" options or the "Make it my goal" CTA
  cards.forEach((card) => {
    const lessonId = card.dataset.lesson;

    card.querySelectorAll('.try-choice').forEach((choiceBtn) => {
      choiceBtn.addEventListener('click', () => {
        randomBanner.hidden = true;
        selectLessonAndAction(lessonId, choiceBtn.dataset.action, true);
      });
    });

    const goalLink = card.querySelector('.use-goal');
    if (goalLink) {
      goalLink.addEventListener('click', (event) => {
        event.preventDefault();
        randomBanner.hidden = true;
        selectLessonAndAction(lessonId, goalLink.dataset.defaultAction, true);
      });
    }
  });

  // Goal builder form interactions
  lessonSelect.addEventListener('change', () => {
    const lesson = lessons.get(lessonSelect.value);
    actionInput.value = lesson && lesson.choices.length ? lesson.choices[0].action : '';
    touched.action = false;
    renderChips(lessonSelect.value);
    updateGoal();
    highlightCard(lessonSelect.value);
  });

  actionInput.addEventListener('input', () => {
    syncChipStates();
    updateGoal();
  });

  actionInput.addEventListener('blur', () => {
    touched.action = true;
    updateGoal();
  });

  whenSelect.addEventListener('change', () => {
    touched.customWhen = false;
    updateGoal();
    if (whenSelect.value === 'custom') {
      customWhenInput.focus();
    }
  });

  customWhenInput.addEventListener('input', () => updateGoal());
  customWhenInput.addEventListener('blur', () => {
    touched.customWhen = true;
    updateGoal();
  });

  goalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    updateGoal(true);
  });

  // Random challenge selector (progressive enhancement — revealed when JS runs)
  surpriseBtn.hidden = false;
  let lastRandomKey = '';

  surpriseBtn.addEventListener('click', () => {
    const allOptions = [];
    lessons.forEach((lesson) => {
      lesson.choices.forEach((choice) => {
        allOptions.push({ lessonId: lesson.id, title: lesson.title, action: choice.action });
      });
    });

    const pool = allOptions.filter((opt) => `${opt.lessonId}:${opt.action}` !== lastRandomKey);
    const picked = pool[Math.floor(Math.random() * pool.length)] || allOptions[0];
    if (!picked) return;

    lastRandomKey = `${picked.lessonId}:${picked.action}`;
    selectLessonAndAction(picked.lessonId, picked.action, false);

    randomBanner.textContent = '';
    const msg = document.createElement('span');
    msg.textContent = `Challenge picked: ${picked.title} — "I will ${picked.action}."`;
    const jumpLink = document.createElement('a');
    jumpLink.className = 'btn small';
    jumpLink.href = '#goal';
    jumpLink.textContent = 'Customize my goal →';
    jumpLink.addEventListener('click', (event) => {
      event.preventDefault();
      goalHeading.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      goalHeading.focus({ preventScroll: true });
    });

    randomBanner.append(msg, jumpLink);
    randomBanner.hidden = false;
  });

  // Copy, Print, and Reset actions
  copyBtn.addEventListener('click', async () => {
    if (!updateGoal(true)) return;
    const textToCopy = `${goalText.textContent}\n${goalReflect.textContent}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      statusEl.textContent = 'Copied! Paste it into your notes or write it in your SMILE journal.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(goalText);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      statusEl.textContent = 'Goal text selected — press Ctrl+C (or Cmd+C) to copy it.';
    }
  });

  printBtn.addEventListener('click', () => {
    if (updateGoal(true)) {
      window.print();
    }
  });

  resetBtn.addEventListener('click', () => {
    whenSelect.value = 'at lunch this week';
    customWhenInput.value = '';
    touched.action = false;
    touched.customWhen = false;
    randomBanner.hidden = true;
    selectLessonAndAction('belong', 'invite someone new to sit with me', false);
    statusEl.textContent = 'Cleared and ready for a fresh goal.';
  });

  // Initialize builder state
  renderChips(lessonSelect.value);
  updateGoal();
})();
