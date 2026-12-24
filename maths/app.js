// ============================================================
// Primary 1 Maths — Interactive App Controller
// ============================================================

const STORAGE_KEY = 'p1_maths_progress_v1';

const state = {
  lang: 'both',       // 'both' | 'en' | 'zh'
  activeTerm: 'all',  // 'all' | '1' | '2' | '3' | '4'
  profileId: '',
  userName: '',
  userAvatar: '🐼',
  progress: {},       // { u1: { stars: 3, bestScore: 10 }, ... }
  currentUnit: null,
  questions: [],
  qIndex: 0,
  score: 0,
  streak: 0,
  answered: false,
  mistakes: []
};

// ---- Shared Profile Sync (linked with /chinese/ localStorage) ----
function loadSharedProfile() {
  try {
    state.profileId = localStorage.getItem('chineseLearnerActiveProfileId') || '';
    state.userName = localStorage.getItem('chineseLearnerUserName') || '';
    state.userAvatar = localStorage.getItem('chineseLearnerUserAvatar') || '🐼';

    // If profileId exists in shared directory, prefer its latest name/avatar
    if (state.profileId) {
      const rawDir = localStorage.getItem('chineseLearnerProfiles');
      if (rawDir) {
        const dir = JSON.parse(rawDir);
        const p = dir[state.profileId];
        if (p) {
          if (p.name) state.userName = p.name;
          if (p.avatar) state.userAvatar = p.avatar;
        }
      }
    }
  } catch (e) {}
  renderSharedProfileUI();
}

function renderSharedProfileUI() {
  const avatarEl = document.getElementById('maths-user-avatar');
  const nameEl = document.getElementById('maths-user-name');
  const speechEl = document.getElementById('mascot-speech');

  const displayName = state.userName || 'Student';
  if (avatarEl) avatarEl.textContent = state.userAvatar || '🐼';
  if (nameEl) nameEl.textContent = displayName;

  if (speechEl && state.userName) {
    speechEl.innerHTML = `
      <p class="lang-en">Hi <strong>${state.userName}</strong>! I'm <strong>Owl Ollie</strong> — ready for Singapore P1 Maths? 🎉</p>
      <p class="lang-zh">你好，<strong>${state.userName}</strong>！我是<strong>猫头鹰老师</strong>，一起来挑战一年级数学吧！🎉</p>
    `;
  }
}

function editSharedProfileName() {
  const nextName = prompt('Enter your name (synced with Chinese & Maths) / 输入名字（华语和数学通用）：', state.userName || '');
  if (nextName === null) return;
  const clean = nextName.trim();
  if (!clean) return;
  state.userName = clean;
  try {
    localStorage.setItem('chineseLearnerUserName', clean);
    if (state.profileId) {
      const rawDir = localStorage.getItem('chineseLearnerProfiles');
      if (rawDir) {
        const dir = JSON.parse(rawDir);
        if (dir[state.profileId]) {
          dir[state.profileId].name = clean;
          localStorage.setItem('chineseLearnerProfiles', JSON.stringify(dir));
        }
      }
    }
  } catch (e) {}
  renderSharedProfileUI();
}

function getScopedStorageKey() {
  return state.profileId ? `${STORAGE_KEY}_${state.profileId}` : STORAGE_KEY;
}

// ---- Persistence (strictly per-profile so new profiles start fresh at 0%) ----
function loadState() {
  loadSharedProfile();
  state.progress = {};
  try {
    const key = getScopedStorageKey();
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.progress = parsed.progress || {};
      state.lang = parsed.lang || 'both';
    } else {
      // Keep preferred language even for a brand-new profile, but progress stays empty (0%)
      const savedLang = localStorage.getItem('p1_maths_lang');
      if (savedLang) state.lang = savedLang;
    }
  } catch (e) {
    console.warn('Could not load saved maths progress', e);
  }
}

function saveState() {
  try {
    const payload = JSON.stringify({
      progress: state.progress,
      lang: state.lang
    });
    localStorage.setItem(getScopedStorageKey(), payload);
    localStorage.setItem('p1_maths_lang', state.lang);
  } catch (e) {}
}

// ---- Language Switcher ----
function setLanguage(lang) {
  state.lang = lang;
  document.body.setAttribute('data-lang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  saveState();
}

// ---- Header Stats & Progress ----
function updateHeaderStats() {
  let totalStars = 0;
  let completedCount = 0;
  MATHS_UNITS.forEach(u => {
    const rec = state.progress[u.id];
    if (rec && rec.stars > 0) {
      totalStars += rec.stars;
      completedCount++;
    }
  });
  document.getElementById('total-stars-count').textContent = totalStars;
  const pct = Math.round((completedCount / MATHS_UNITS.length) * 100);
  document.getElementById('overall-progress-fill').style.width = `${pct}%`;
  document.getElementById('overall-progress-text').textContent = `${completedCount} / ${MATHS_UNITS.length} (${pct}%)`;
}

// ---- View Navigation ----
function showView(viewId) {
  ['view-units', 'view-practice', 'view-summary', 'view-write-numbers'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- Render Units Map ----
function renderUnitsGrid() {
  const grid = document.getElementById('units-grid');
  grid.innerHTML = '';

  const filtered = MATHS_UNITS.filter(u =>
    state.activeTerm === 'all' || String(u.term) === state.activeTerm
  );

  filtered.forEach(unit => {
    const rec = state.progress[unit.id] || { stars: 0, bestScore: 0 };
    const starsStr = '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars);
    const pillLabel = unit.isReview
      ? `<span class="lang-en">Review ${unit.num}</span> <span class="lang-zh">复习 ${unit.num}</span>`
      : `<span class="lang-en">Unit ${unit.num}</span> <span class="lang-zh">第${unit.num}单元</span>`;

    const card = document.createElement('div');
    card.className = `unit-card ${unit.isReview ? 'review-card' : ''} ${rec.stars > 0 ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="unit-card-top">
        <span class="unit-num-pill">${pillLabel}</span>
        <span class="unit-stars">${starsStr}</span>
      </div>
      <div class="unit-card-body">
        <div class="unit-icon">${unit.icon}</div>
        <div class="unit-titles">
          <span class="unit-title-en lang-en">${unit.en}</span>
          <span class="unit-title-zh lang-zh">${unit.zh}</span>
          <div class="unit-sub">
            <span class="lang-en">${unit.descEn}</span>
            <span class="lang-zh">${unit.descZh}</span>
          </div>
        </div>
      </div>
      <div class="unit-card-footer">
        <span>${rec.bestScore > 0 ? `🏆 ${rec.bestScore}/10` : '<span class="lang-en">10 Questions</span><span class="lang-zh">10题</span>'}</span>
        <span class="unit-start-tag">
          <span class="lang-en">Start ▶</span>
          <span class="lang-zh">开始练习 ▶</span>
        </span>
      </div>
    `;
    card.addEventListener('click', () => startUnit(unit));
    grid.appendChild(card);
  });
}

// ---- Start a Unit Session ----
function startUnit(unit) {
  state.currentUnit = unit;
  state.questions = generateSessionQuestions(unit, 10);
  state.qIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.mistakes = [];
  state.answered = false;

  document.getElementById('practice-unit-badge').innerHTML = unit.isReview
    ? `${unit.icon} <span class="lang-en">${unit.en}</span><span class="lang-zh">${unit.zh}</span>`
    : `${unit.icon} <span class="lang-en">Unit ${unit.num}: ${unit.en}</span><span class="lang-zh">第${unit.num}单元：${unit.zh}</span>`;

  showView('view-practice');
  renderCurrentQuestion();
}

// ---- Render Current Question ----
function renderCurrentQuestion() {
  const q = state.questions[state.qIndex];
  state.answered = false;

  // Counters & progress bar
  document.getElementById('practice-counter').textContent = `${state.qIndex + 1} / ${state.questions.length}`;
  document.getElementById('streak-badge').textContent = `🔥 ${state.streak}`;
  document.getElementById('quiz-progress-fill').style.width = `${(state.qIndex / state.questions.length) * 100}%`;

  // Tag & Prompt
  document.getElementById('q-type-tag').innerHTML = `<span class="lang-en">${q.tagEn}</span> <span class="lang-zh">${q.tagZh}</span>`;
  document.getElementById('question-prompt').innerHTML = `
    <span class="lang-en">${q.promptEn}</span>
    <span class="lang-zh">${q.promptZh}</span>
  `;

  // Visual
  document.getElementById('question-visual').innerHTML = q.visual || '';

  // Hint & Feedback reset
  const hintBox = document.getElementById('hint-box');
  hintBox.classList.add('hidden');
  hintBox.innerHTML = `<span class="lang-en">💡 ${q.hintEn}</span><br class="lang-zh"><span class="lang-zh">💡 ${q.hintZh}</span>`;

  const fbPanel = document.getElementById('feedback-panel');
  fbPanel.classList.add('hidden');
  fbPanel.classList.remove('is-correct', 'is-wrong');

  // Answer Area
  const area = document.getElementById('answer-area');
  area.innerHTML = '';

  if (q.inputType === 'mcq') {
    const grid = document.createElement('div');
    grid.className = 'mcq-grid';
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'mcq-option';
      btn.dataset.val = opt.value;
      btn.innerHTML = `
        <span class="lang-en">${opt.en}</span>
        ${opt.zh && opt.zh !== opt.en ? `<span class="opt-zh lang-zh">${opt.zh}</span>` : `<span class="lang-zh">${opt.en}</span>`}
      `;
      btn.addEventListener('click', () => submitAnswer(opt.value, btn));
      grid.appendChild(btn);
    });
    area.appendChild(grid);
  } else {
    // Kid-friendly number keypad + input
    const wrap = document.createElement('div');
    wrap.className = 'keypad-container';
    wrap.innerHTML = `
      <div class="answer-display-row">
        <input type="text" inputmode="numeric" class="num-answer-input" id="num-answer-input" placeholder="?" autocomplete="off" />
        ${q.unitSuffix ? `<span class="unit-suffix">${q.unitSuffix}</span>` : ''}
      </div>
      <div class="numpad-grid">
        ${['1','2','3','4','5','6','7','8','9','⌫','0','✓'].map(k => {
          const cls = k === '⌫' ? 'key-del' : (k === '✓' ? 'key-submit' : '');
          return `<button type="button" class="numpad-key ${cls}" data-key="${k}">${k}</button>`;
        }).join('')}
      </div>
    `;
    area.appendChild(wrap);

    const inputEl = document.getElementById('num-answer-input');
    wrap.querySelectorAll('.numpad-key').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        const k = btn.dataset.key;
        if (k === '⌫') {
          inputEl.value = inputEl.value.slice(0, -1);
        } else if (k === '✓') {
          if (inputEl.value.trim() !== '') submitAnswer(inputEl.value.trim());
        } else {
          if (inputEl.value.length < 4) inputEl.value += k;
        }
      });
    });

    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !state.answered && inputEl.value.trim() !== '') {
        submitAnswer(inputEl.value.trim());
      }
    });
  }
}

// ---- Submit & Evaluate Answer ----
function submitAnswer(userVal, clickedBtn = null) {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.qIndex];
  const isCorrect = String(userVal).trim() === String(q.answer).trim();

  if (isCorrect) {
    state.score++;
    state.streak++;
    if (typeof SoundEffects !== 'undefined') SoundEffects.playCorrect();
  } else {
    state.streak = 0;
    state.mistakes.push({ q, userVal });
    if (typeof SoundEffects !== 'undefined') SoundEffects.playTryAgain();
  }

  document.getElementById('streak-badge').textContent = `🔥 ${state.streak}`;

  // Highlight UI
  if (q.inputType === 'mcq') {
    document.querySelectorAll('.mcq-option').forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.val === q.answer) btn.classList.add('correct');
      else if (btn === clickedBtn && !isCorrect) btn.classList.add('wrong');
    });
  } else {
    const inputEl = document.getElementById('num-answer-input');
    if (inputEl) {
      inputEl.disabled = true;
      inputEl.classList.add(isCorrect ? 'correct' : 'wrong');
    }
  }

  // Show Feedback + Step-by-Step Worked Solution
  const fbPanel = document.getElementById('feedback-panel');
  fbPanel.classList.remove('hidden');
  fbPanel.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

  document.getElementById('feedback-status').innerHTML = isCorrect
    ? `✅ <span class="lang-en">Correct! Well done!</span> <span class="lang-zh">答对啦！真棒！</span>`
    : `❌ <span class="lang-en">Not quite! Correct answer: <b>${q.answer}${q.unitSuffix || ''}</b></span> <span class="lang-zh">再接再厉！正确答案是：<b>${q.answer}${q.unitSuffix || ''}</b></span>`;

  document.getElementById('worked-solution').innerHTML = `
    <span class="lang-en">📖 ${q.solEn}</span>
    <span class="lang-zh">📖 ${q.solZh}</span>
  `;

  const nextBtn = document.getElementById('next-q-btn');
  const isLast = state.qIndex === state.questions.length - 1;
  nextBtn.innerHTML = isLast
    ? `<span class="lang-en">See Results 🏆</span> <span class="lang-zh">查看成绩 🏆</span>`
    : `<span class="lang-en">Next Question →</span> <span class="lang-zh">下一题 →</span>`;
}

// ---- Finish Session & Summary ----
function showSummary() {
  const total = state.questions.length;
  const pct = Math.round((state.score / total) * 100);
  const stars = pct >= 90 ? 3 : (pct >= 70 ? 2 : (pct >= 40 ? 1 : 0));

  // Save best progress
  const prev = state.progress[state.currentUnit.id] || { stars: 0, bestScore: 0 };
  state.progress[state.currentUnit.id] = {
    stars: Math.max(prev.stars, stars),
    bestScore: Math.max(prev.bestScore, state.score)
  };
  saveState();
  updateHeaderStats();

  if (stars >= 2 && typeof SoundEffects !== 'undefined') {
    SoundEffects.playVictory();
  }

  document.getElementById('summary-trophy').textContent = stars === 3 ? '🏆' : (stars >= 1 ? '🎉' : '💪');
  document.getElementById('summary-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
  document.getElementById('summary-score-num').textContent = `${state.score} / ${total}`;
  document.getElementById('summary-score-pct').textContent = `${pct}%`;

  document.getElementById('summary-title').innerHTML = stars === 3
    ? `<span class="lang-en">Maths Superstar!</span> <span class="lang-zh">数学小天才！</span>`
    : (stars >= 1
      ? `<span class="lang-en">Great Effort!</span> <span class="lang-zh">做得很好！</span>`
      : `<span class="lang-en">Keep Practicing!</span> <span class="lang-zh">继续加油！</span>`);

  // Mistakes review
  const mistakesBox = document.getElementById('summary-mistakes');
  const mistakesList = document.getElementById('mistakes-list');
  if (state.mistakes.length > 0) {
    mistakesBox.classList.remove('hidden');
    mistakesList.innerHTML = state.mistakes.map(m => `
      <div class="mistake-item">
        <div><span class="lang-en">${m.q.promptEn}</span> <span class="lang-zh">${m.q.promptZh}</span></div>
        <div style="margin-top:0.25rem;color:#059669;">
          <span class="lang-en">${m.q.solEn}</span>
          <span class="lang-zh">${m.q.solZh}</span>
        </div>
      </div>
    `).join('');
  } else {
    mistakesBox.classList.add('hidden');
  }

  // Next unit button availability
  const idx = MATHS_UNITS.findIndex(u => u.id === state.currentUnit.id);
  const nextBtn = document.getElementById('next-unit-btn');
  if (idx >= 0 && idx < MATHS_UNITS.length - 1) {
    nextBtn.classList.remove('hidden');
    nextBtn.onclick = () => startUnit(MATHS_UNITS[idx + 1]);
  } else {
    nextBtn.classList.add('hidden');
  }

  showView('view-summary');
}

// ---- Read Question Aloud (Web Speech API) ----
function speakCurrentQuestion() {
  if (!('speechSynthesis' in window)) return;
  const q = state.questions[state.qIndex];
  if (!q) return;
  window.speechSynthesis.cancel();

  const speakUtterance = (text, langCode, onEnd) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = langCode;
    u.rate = 0.92;
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  };

  if (state.lang === 'en') {
    speakUtterance(q.promptEn, 'en-US');
  } else if (state.lang === 'zh') {
    speakUtterance(q.promptZh, 'zh-CN');
  } else {
    speakUtterance(q.promptEn, 'en-US', () => speakUtterance(q.promptZh, 'zh-CN'));
  }
}

// ---- Modal: Formulae Sheet or Single Unit Notes ----
function openModal(singleUnit = null) {
  const modal = document.getElementById('formulae-modal');
  const body = document.getElementById('modal-body');
  const list = singleUnit ? [singleUnit] : MATHS_UNITS.filter(u => !u.isReview);

  body.innerHTML = list.map(u => `
    <div class="note-card">
      <h4>${u.icon} <span class="lang-en">Unit ${u.num}: ${u.en}</span> <span class="lang-zh">第${u.num}单元：${u.zh}</span></h4>
      <p class="lang-en">${u.tipEn}</p>
      <p class="lang-zh">${u.tipZh}</p>
    </div>
  `).join('');

  modal.classList.remove('hidden');
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setLanguage(state.lang);
  updateHeaderStats();
  renderUnitsGrid();

  // Profile badge click
  const profileBadge = document.getElementById('maths-profile-badge');
  if (profileBadge) profileBadge.addEventListener('click', editSharedProfileName);

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Term filter tabs
  document.querySelectorAll('.term-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.activeTerm = tab.dataset.term;
      document.querySelectorAll('.term-tab').forEach(t => t.classList.toggle('active', t === tab));
      renderUnitsGrid();
    });
  });

  // Toolbar actions
  if (typeof initWriteNumbersStudio === 'function') initWriteNumbersStudio();
  document.getElementById('open-write-numbers-btn').addEventListener('click', () => {
    showView('view-write-numbers');
    selectWriteDigit(writeState.currentDigit);
  });
  document.getElementById('write-back-btn').addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    clearDemoAnimations();
    showView('view-units');
  });
  document.getElementById('open-formulae-btn').addEventListener('click', () => openModal(null));
  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    if (confirm('Reset all Primary 1 Maths progress? / 确定要重置所有数学进度吗？')) {
      state.progress = {};
      saveState();
      updateHeaderStats();
      renderUnitsGrid();
    }
  });

  // Practice buttons
  document.getElementById('back-to-units-btn').addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    renderUnitsGrid();
    showView('view-units');
  });
  document.getElementById('unit-tip-btn').addEventListener('click', () => openModal(state.currentUnit));
  document.getElementById('shuffle-q-btn').addEventListener('click', () => {
    if (!state.currentUnit) return;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const exclude = new Set(state.questions.map(q => getQuestionFingerprint(q)));
    const { q } = generateFreshQuestion(state.currentUnit, exclude);
    state.questions[state.qIndex] = q;
    renderCurrentQuestion();
  });
  document.getElementById('speak-q-btn').addEventListener('click', speakCurrentQuestion);
  document.getElementById('hint-toggle-btn').addEventListener('click', () => {
    document.getElementById('hint-box').classList.toggle('hidden');
  });
  document.getElementById('next-q-btn').addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (state.qIndex < state.questions.length - 1) {
      state.qIndex++;
      renderCurrentQuestion();
    } else {
      showSummary();
    }
  });

  // Summary buttons
  document.getElementById('retry-unit-btn').addEventListener('click', () => startUnit(state.currentUnit));
  document.getElementById('summary-home-btn').addEventListener('click', () => {
    renderUnitsGrid();
    showView('view-units');
  });

  // Modal close
  document.getElementById('modal-close-btn').addEventListener('click', () => {
    document.getElementById('formulae-modal').classList.add('hidden');
  });
  document.getElementById('formulae-modal').addEventListener('click', (e) => {
    if (e.target.id === 'formulae-modal') e.target.classList.add('hidden');
  });
});
