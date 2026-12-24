// ============================================================
// Write Numbers Studio (0–9) — Stroke Order Demo & Tracing Pad
// Bilingual: English + Chinese (简体中文)
// ============================================================

const WRITE_STORAGE_KEY = 'p1_maths_write_v1';

// Clean 260×260 coordinate SVG stroke paths (top=42, mid=130, bot=218)
const NUMBER_STROKES = [
  {
    digit: 0, en: 'zero', zh: '零',
    rhymeEn: 'Start at the top, curve all the way around and close the oval!',
    rhymeZh: '从上方起笔，向左画一个大椭圆，回到起点封口！',
    strokes: [
      { d: 'M 130 46 C 72 46, 68 214, 130 214 C 192 214, 188 46, 130 46', start: [130, 46] }
    ]
  },
  {
    digit: 1, en: 'one', zh: '一',
    rhymeEn: 'Start at the top and pull straight down to the bottom line!',
    rhymeZh: '从上方起笔，笔直向下画到最底线，像根小铅笔！',
    strokes: [
      { d: 'M 130 46 L 130 214', start: [130, 46] }
    ]
  },
  {
    digit: 2, en: 'two', zh: '二',
    rhymeEn: 'Curve around like a duck, slide down left, then straight across!',
    rhymeZh: '像只小鸭水上漂：先画弯弯的头，斜向左下，再向右横！',
    strokes: [
      { d: 'M 80 86 C 80 42, 180 42, 178 90 C 176 130, 118 164, 76 214 L 184 214', start: [80, 86] }
    ]
  },
  {
    digit: 3, en: 'three', zh: '三',
    rhymeEn: 'Around the top tree, around the bottom tree — that makes 3!',
    rhymeZh: '像只小耳朵：上面画半圆，下面再画一个大一点的半圆！',
    strokes: [
      { d: 'M 84 74 C 92 42, 174 42, 174 84 C 174 114, 140 126, 118 128 C 148 130, 182 146, 182 178 C 182 216, 100 224, 80 192', start: [84, 74] }
    ]
  },
  {
    digit: 4, en: 'four', zh: '四',
    rhymeEn: 'Stroke 1: Down and across. Stroke 2: Straight down from the top!',
    rhymeZh: '第1笔：斜向下再向右横；第2笔：从上方笔直向下穿过！',
    strokes: [
      { d: 'M 148 46 L 74 164 L 190 164', start: [130, 68] },
      { d: 'M 152 46 L 152 214', start: [162, 46] }
    ]
  },
  {
    digit: 5, en: 'five', zh: '五',
    rhymeEn: 'Stroke 1: Down and give it a big round belly. Stroke 2: Put a hat on top!',
    rhymeZh: '第1笔：先往下画，再画一个圆圆的大肚子；第2笔：头上加一横帽子！',
    strokes: [
      { d: 'M 94 48 L 86 126 C 118 106, 182 114, 182 166 C 182 214, 112 224, 80 194', start: [90, 72] },
      { d: 'M 94 48 L 176 48', start: [126, 46] }
    ]
  },
  {
    digit: 6, en: 'six', zh: '六',
    rhymeEn: 'Slide down in a curve from the top and curl into a cozy loop!',
    rhymeZh: '像个小哨子：从右上弯着滑下来，在下方画一个圆圆的肚皮！',
    strokes: [
      { d: 'M 164 48 C 102 52, 74 118, 78 168 C 82 216, 166 222, 178 174 C 186 134, 120 116, 80 156', start: [164, 48] }
    ]
  },
  {
    digit: 7, en: 'seven', zh: '七',
    rhymeEn: 'Across the sky, then slant straight down to the ground!',
    rhymeZh: '像把小镰刀：先向右画一横，再向左下方斜斜画到底！',
    strokes: [
      { d: 'M 78 48 L 184 48 L 110 214', start: [78, 48] }
    ]
  },
  {
    digit: 8, en: 'eight', zh: '八',
    rhymeEn: 'Make an "S" first, then curve right back up to close the gate!',
    rhymeZh: '先画一个字母S，再弯弯曲曲向上连回起点，像个小葫芦！',
    strokes: [
      { d: 'M 130 46 C 78 46, 78 112, 130 128 C 184 144, 184 214, 130 214 C 76 214, 76 144, 130 128 C 182 112, 182 46, 130 46', start: [130, 46] }
    ]
  },
  {
    digit: 9, en: 'nine', zh: '九',
    rhymeEn: 'Make a small circle at the top, then pull straight down to the bottom!',
    rhymeZh: '像个小气球：先在上方画一个小圆圈，再从右边笔直往下拉！',
    strokes: [
      { d: 'M 174 96 C 174 50, 92 44, 84 92 C 78 136, 152 146, 174 104 L 174 214', start: [174, 96] }
    ]
  }
];

const writeState = {
  currentDigit: 0,
  penColor: '#EA580C',
  showGuide: true,
  isDrawing: false,
  hasDrawn: false,
  userStrokes: [],     // Array of strokes, each stroke is [{x, y}, ...]
  completedDigits: {}, // { 0: true, 1: true ... }
  animTimers: []
};

function getScopedWriteKey() {
  try {
    const pid = localStorage.getItem('chineseLearnerActiveProfileId') || '';
    return pid ? `${WRITE_STORAGE_KEY}_${pid}` : WRITE_STORAGE_KEY;
  } catch (e) {
    return WRITE_STORAGE_KEY;
  }
}

function loadWriteProgress() {
  writeState.completedDigits = {};
  try {
    const raw = localStorage.getItem(getScopedWriteKey());
    if (raw) writeState.completedDigits = JSON.parse(raw) || {};
  } catch (e) {}
}

function saveWriteProgress() {
  try {
    localStorage.setItem(getScopedWriteKey(), JSON.stringify(writeState.completedDigits));
  } catch (e) {}
}

// Build static SVG markup for either demo or faint tracing guide
function buildDigitSvg(spec, isDemo = true) {
  const strokeColor = isDemo ? '#CBD5E1' : '#E2E8F0';
  const strokeDash = isDemo ? 'none' : '8 7';
  const pathsHtml = spec.strokes.map((s, idx) => `
    <path class="guide-path" d="${s.d}" fill="none" stroke="${strokeColor}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${strokeDash}"/>
    ${isDemo ? `<path class="anim-stroke-path" data-idx="${idx}" d="${s.d}" fill="none" stroke="#F97316" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" style="opacity:0;"/>` : ''}
  `).join('');

  const startDotsHtml = spec.strokes.map((s, idx) => `
    <g class="start-marker">
      <circle cx="${s.start[0]}" cy="${s.start[1]}" r="12" fill="#EF4444" stroke="white" stroke-width="2.5"/>
      <text x="${s.start[0]}" y="${s.start[1] + 4}" text-anchor="middle" font-size="12" font-weight="900" fill="white">${idx + 1}</text>
    </g>
  `).join('');

  return `
    <svg width="260" height="260" viewBox="0 0 260 260" aria-label="Number ${spec.digit} stroke guide">
      ${pathsHtml}
      ${startDotsHtml}
    </svg>`;
}

function clearDemoAnimations() {
  writeState.animTimers.forEach(t => clearTimeout(t));
  writeState.animTimers = [];
}

function playStrokeDemo() {
  clearDemoAnimations();
  const wrap = document.getElementById('write-demo-svg-wrap');
  const paths = wrap.querySelectorAll('.anim-stroke-path');
  paths.forEach(p => {
    const len = p.getTotalLength();
    p.style.transition = 'none';
    p.style.strokeDasharray = `${len} ${len}`;
    p.style.strokeDashoffset = `${len}`;
    p.style.opacity = '1';
  });

  let delay = 120;
  paths.forEach(p => {
    const len = p.getTotalLength();
    const duration = Math.max(950, Math.min(1800, len * 3.8));
    const t = setTimeout(() => {
      p.style.transition = `stroke-dashoffset ${duration}ms ease-in-out`;
      p.style.strokeDashoffset = '0';
    }, delay);
    writeState.animTimers.push(t);
    delay += duration + 320;
  });
}

function renderNumberPicker() {
  const strip = document.getElementById('num-picker-strip');
  if (!strip) return;
  strip.innerHTML = NUMBER_STROKES.map(item => {
    const done = !!writeState.completedDigits[item.digit];
    const active = item.digit === writeState.currentDigit;
    return `
      <button type="button" class="num-pick-btn ${active ? 'active' : ''}" data-digit="${item.digit}">
        <span>${item.digit}</span>
        <span class="mini-star">${done ? '⭐' : '☆'}</span>
      </button>`;
  }).join('');

  strip.querySelectorAll('.num-pick-btn').forEach(btn => {
    btn.addEventListener('click', () => selectWriteDigit(Number(btn.dataset.digit)));
  });
}

function clearTraceCanvas() {
  const canvas = document.getElementById('write-trace-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  writeState.hasDrawn = false;
  writeState.userStrokes = [];
  const fb = document.getElementById('write-feedback');
  if (fb) fb.classList.add('hidden');
}

function selectWriteDigit(digit) {
  writeState.currentDigit = digit;
  const spec = NUMBER_STROKES[digit];

  document.getElementById('write-digit-pill').textContent = spec.digit;
  document.getElementById('write-word-en').textContent = spec.en;
  document.getElementById('write-word-zh').textContent = spec.zh;
  document.getElementById('write-rhyme-en').textContent = `💡 ${spec.rhymeEn}`;
  document.getElementById('write-rhyme-zh').textContent = `💡 ${spec.rhymeZh}`;
  document.getElementById('write-stars-status').textContent = writeState.completedDigits[digit] ? '⭐ Mastered!' : '☆ Practice';

  document.getElementById('write-demo-svg-wrap').innerHTML = buildDigitSvg(spec, true);
  const guideLayer = document.getElementById('trace-guide-layer');
  guideLayer.innerHTML = buildDigitSvg(spec, false);
  guideLayer.style.opacity = writeState.showGuide ? '1' : '0';

  clearTraceCanvas();
  renderNumberPicker();
  setTimeout(playStrokeDemo, 150);
}

// ---- Canvas Drawing (Pointer / Touch / Mouse) ----
function setupTraceCanvas() {
  const canvas = document.getElementById('write-trace-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    writeState.isDrawing = true;
    writeState.hasDrawn = true;
    const pos = getPos(e);
    writeState.userStrokes.push([pos]);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 18;
    ctx.strokeStyle = writeState.penColor;
    // Draw a dot for single taps
    ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
    ctx.stroke();
  };

  const moveDraw = (e) => {
    if (!writeState.isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    const cur = writeState.userStrokes[writeState.userStrokes.length - 1];
    if (cur) {
      const last = cur[cur.length - 1];
      if (Math.hypot(pos.x - last.x, pos.y - last.y) >= 2) {
        cur.push(pos);
      }
    }
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const endDraw = () => {
    writeState.isDrawing = false;
  };

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);

  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  window.addEventListener('touchend', endDraw);
}

// ---- Resample a polyline into N evenly spaced points ----
function resamplePolyline(pts, n = 28) {
  if (!pts || pts.length === 0) return [];
  if (pts.length === 1) return Array.from({ length: n }, () => ({ ...pts[0] }));

  const segLens = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    segLens.push(total);
  }
  if (total < 1) return Array.from({ length: n }, () => ({ ...pts[0] }));

  const out = [];
  for (let k = 0; k < n; k++) {
    const target = (k / (n - 1)) * total;
    let idx = 0;
    while (idx < segLens.length - 2 && segLens[idx + 1] < target) idx++;
    const segSpan = segLens[idx + 1] - segLens[idx] || 1;
    const t = (target - segLens[idx]) / segSpan;
    out.push({
      x: pts[idx].x + t * (pts[idx + 1].x - pts[idx].x),
      y: pts[idx].y + t * (pts[idx + 1].y - pts[idx].y)
    });
  }
  return out;
}

// ---- Sample an SVG path string into N evenly spaced points ----
function sampleSvgPath(pathD, n = 28) {
  const ns = 'http://www.w3.org/2000/svg';
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', pathD);
  const total = p.getTotalLength();
  const out = [];
  for (let k = 0; k < n; k++) {
    const pt = p.getPointAtLength((k / (n - 1)) * total);
    out.push({ x: pt.x, y: pt.y });
  }
  return { points: out, length: total };
}

// ---- Stroke-by-Stroke Trajectory + Shape Validator ----
function checkNumberWriting() {
  const fb = document.getElementById('write-feedback');
  const spec = NUMBER_STROKES[writeState.currentDigit];
  // Ignore tiny accidental taps (< 12px total travel)
  const strokes = writeState.userStrokes.filter(s => {
    let len = 0;
    for (let i = 1; i < s.length; i++) len += Math.hypot(s[i].x - s[i - 1].x, s[i].y - s[i - 1].y);
    return len >= 12;
  });

  const fail = (en, zh) => {
    fb.className = 'write-feedback retry';
    fb.innerHTML = `❌ <span class="lang-en">${en}</span> <span class="lang-zh">${zh}</span>`;
    if (typeof SoundEffects !== 'undefined') SoundEffects.playTryAgain();
  };

  if (strokes.length === 0) {
    return fail(
      `Trace or write the number ${spec.digit} first!`,
      `请先在方框里写出数字 ${spec.digit} 哦！`
    );
  }

  // 1. Exact stroke count check (prevents extra slashes/scribbles!)
  const expectedCount = spec.strokes.length;
  if (strokes.length !== expectedCount) {
    return fail(
      `Number ${spec.digit} has ${expectedCount} stroke${expectedCount > 1 ? 's' : ''}, but you drew ${strokes.length}. Clear and try again!`,
      `数字 ${spec.digit} 只需要 ${expectedCount} 笔，你画了 ${strokes.length} 笔！请点击“重写”再试一次。`
    );
  }

  // 2. Validate each stroke's direction, start/end, length, and trajectory
  const N = 28;
  for (let i = 0; i < expectedCount; i++) {
    const ref = sampleSvgPath(spec.strokes[i].d, N);
    const userPts = resamplePolyline(strokes[i], N);

    // Total user stroke length
    let userLen = 0;
    for (let j = 1; j < strokes[i].length; j++) {
      userLen += Math.hypot(strokes[i][j].x - strokes[i][j - 1].x, strokes[i][j].y - strokes[i][j - 1].y);
    }

    // Check stroke length ratio (catches incomplete strokes or wild scribbles)
    if (userLen < ref.length * 0.6 || userLen > ref.length * 1.55) {
      return fail(
        `Stroke ${i + 1} is ${userLen < ref.length * 0.6 ? 'too short' : 'too long / extra scribble'}. Follow the guide closely!`,
        `第 ${i + 1} 笔${userLen < ref.length * 0.6 ? '太短了' : '太长或有多余笔画'}，请沿着虚线仔细描一描！`
      );
    }

    // Check start point & end point (catches backwards/wrong direction)
    const startDist = Math.hypot(userPts[0].x - ref.points[0].x, userPts[0].y - ref.points[0].y);
    const endDist = Math.hypot(userPts[N - 1].x - ref.points[N - 1].x, userPts[N - 1].y - ref.points[N - 1].y);

    if (startDist > 48) {
      return fail(
        `Start stroke ${i + 1} at the red dot ${i + 1}!`,
        `第 ${i + 1} 笔请从红色圆点 ${i + 1} 开始起笔哦！`
      );
    }
    if (endDist > 52) {
      return fail(
        `Finish stroke ${i + 1} all the way to the end of the line!`,
        `第 ${i + 1} 笔没有写到正确终点，请看笔顺示范再写一次！`
      );
    }

    // Point-by-point trajectory deviation
    let sumDist = 0;
    let maxDist = 0;
    for (let k = 0; k < N; k++) {
      const d = Math.hypot(userPts[k].x - ref.points[k].x, userPts[k].y - ref.points[k].y);
      sumDist += d;
      if (d > maxDist) maxDist = d;
    }
    const avgDist = sumDist / N;

    if (avgDist > 26 || maxDist > 54) {
      return fail(
        `Stroke ${i + 1} went off the path. Watch the demo and trace carefully!`,
        `第 ${i + 1} 笔偏离轨道啦！先看左边笔顺动画，再跟着虚线描一次吧。`
      );
    }
  }

  // Passed all stroke checks!
  writeState.completedDigits[spec.digit] = true;
  saveWriteProgress();
  renderNumberPicker();
  document.getElementById('write-stars-status').textContent = '⭐ Mastered!';
  fb.className = 'write-feedback pass';
  fb.innerHTML = `🎉 <span class="lang-en">Awesome! Great job writing <b>${spec.digit}</b>! ⭐</span> <span class="lang-zh">太棒了！数字 <b>${spec.digit}</b> 写得真工整！⭐</span>`;
  if (typeof SoundEffects !== 'undefined') SoundEffects.playCorrect();
}

function speakWriteRhyme() {
  if (!('speechSynthesis' in window)) return;
  const spec = NUMBER_STROKES[writeState.currentDigit];
  window.speechSynthesis.cancel();
  const lang = document.body.getAttribute('data-lang') || 'both';

  const say = (text, code, next) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = code;
    u.rate = 0.92;
    if (next) u.onend = next;
    window.speechSynthesis.speak(u);
  };

  if (lang === 'en') {
    say(`Number ${spec.digit}. ${spec.rhymeEn}`, 'en-US');
  } else if (lang === 'zh') {
    say(`数字${spec.zh}。${spec.rhymeZh}`, 'zh-CN');
  } else {
    say(`Number ${spec.digit}. ${spec.rhymeEn}`, 'en-US', () => say(`数字${spec.zh}。${spec.rhymeZh}`, 'zh-CN'));
  }
}

function initWriteNumbersStudio() {
  loadWriteProgress();
  setupTraceCanvas();

  document.getElementById('write-demo-btn').addEventListener('click', playStrokeDemo);
  document.getElementById('write-clear-btn').addEventListener('click', clearTraceCanvas);
  document.getElementById('write-check-btn').addEventListener('click', checkNumberWriting);
  document.getElementById('write-speak-btn').addEventListener('click', speakWriteRhyme);

  document.getElementById('write-next-num-btn').addEventListener('click', () => {
    const next = (writeState.currentDigit + 1) % 10;
    selectWriteDigit(next);
  });

  document.getElementById('toggle-guide-btn').addEventListener('click', (e) => {
    writeState.showGuide = !writeState.showGuide;
    document.getElementById('trace-guide-layer').style.opacity = writeState.showGuide ? '1' : '0';
    e.currentTarget.innerHTML = writeState.showGuide
      ? `👁️ <span class="lang-en">Guide: ON</span><span class="lang-zh">描红：开</span>`
      : `🙈 <span class="lang-en">Guide: OFF</span><span class="lang-zh">描红：关</span>`;
  });

  document.querySelectorAll('#pen-colors .color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      writeState.penColor = dot.dataset.color;
      document.querySelectorAll('#pen-colors .color-dot').forEach(d => d.classList.toggle('active', d === dot));
    });
  });

  renderNumberPicker();
}
