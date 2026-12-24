// ============================================================
// Primary 1 Maths — All 20 Units + 4 Reviews + Question Engine
// Aligned with Singapore Primary 1 Curriculum (SAP Book 1)
// Bilingual: English + Chinese (简体中文)
// ============================================================

const MATHS_UNITS = [
  // ---- TERM 1 ----
  {
    id: 'u1', num: 1, term: 1, icon: '🔢',
    en: 'Numbers within 10', zh: '10以内的数',
    descEn: 'Count, read & write numbers 0 to 10, compare & order',
    descZh: '数数、认读0到10的数字、比大小与排序',
    tipEn: 'Count carefully one by one! "More than" means bigger (+), "fewer/less than" means smaller (-).',
    tipZh: '一个一个仔细数！“多 (more)”用加法，“少 (fewer/less)”用减法。'
  },
  {
    id: 'u2', num: 2, term: 1, icon: '🔗',
    en: 'Fun with Number Bonds', zh: '数的分与合 (Number Bonds)',
    descEn: 'Part + Part = Whole (making 5, 6, 7, 8, 9, 10)',
    descZh: '部分 + 部分 = 整体，轻松掌握10以内分合',
    tipEn: 'A number bond has 2 Parts and 1 Whole. Whole = Part + Part; Missing Part = Whole − Known Part.',
    tipZh: '数的分合由两个“部分”和一个“整体”组成：整体 = 部分 + 部分；缺的部分 = 整体 − 已知部分。'
  },
  {
    id: 'u3', num: 3, term: 1, icon: '➕',
    en: 'Adding Numbers within 10', zh: '10以内加法',
    descEn: 'Count on, addition stories & word problems',
    descZh: '接着数、看图列加法算式与应用题',
    tipEn: 'Start from the bigger number and count on! Example: 3 + 5 → start at 5, count 6, 7, 8.',
    tipZh: '从较大的数开始接着往后数！例如 3 + 5：从5开始数 6、7、8。'
  },
  {
    id: 'u4', num: 4, term: 1, icon: '➖',
    en: 'Subtracting Numbers within 10', zh: '10以内减法',
    descEn: 'Cross out, count back & subtraction stories',
    descZh: '划掉再数、倒数法与减法应用题',
    tipEn: 'Subtraction means taking away or finding how many are left. Count backwards from the bigger number.',
    tipZh: '减法表示拿走或求剩下多少。从较大的数开始倒着数。'
  },
  {
    id: 'u5', num: 5, term: 1, icon: '🔷',
    en: 'Shapes and Patterns', zh: '图形与规律',
    descEn: 'Circle, square, rectangle, triangle & repeating patterns',
    descZh: '认识圆形、正方形、长方形、三角形与找规律',
    tipEn: 'Circle: 0 corners. Triangle: 3 sides. Square: 4 equal sides. Rectangle: 4 sides (opposite sides equal).',
    tipZh: '圆形无角；三角形3条边；正方形4条边一样长；长方形对边相等。'
  },
  {
    id: 'u6', num: 6, term: 1, icon: '🏅',
    en: 'Ordinal Numbers & Positions', zh: '序数与位置',
    descEn: '1st to 10th, left, right, before, after & between',
    descZh: '第1到第10、左起、右起、前面、后面与中间',
    tipEn: 'Always check whether you are counting from the LEFT (←) or from the RIGHT (→)!',
    tipZh: '做题前一定要看清楚是从“左边 (Left)”数起，还是从“右边 (Right)”数起！'
  },
  {
    id: 'r1', num: 'R1', term: 1, isReview: true, covers: ['u1','u2','u3','u4','u5','u6'], icon: '🌟',
    en: 'Review 1 (Units 1–6)', zh: '综合复习 1（第1–6单元）',
    descEn: 'Mixed quiz on numbers within 10, bonds, shapes & positions',
    descZh: '综合练习：10以内加减、分合、图形与序数',
    tipEn: 'Take your time and read every question carefully!',
    tipZh: '慢慢读题，认真检查每一道题！'
  },

  // ---- TERM 2 ----
  {
    id: 'u7', num: 7, term: 2, icon: '🔟',
    en: 'Numbers within 20', zh: '20以内的数',
    descEn: 'Tens and ones (11–20), comparing & number patterns',
    descZh: '十位与个位（11–20）、比大小与数字规律',
    tipEn: '1 ten and 4 ones = 14. Group 10 together first, then count the ones!',
    tipZh: '1个十和4个一就是14。先凑成10，再数剩下的个位！'
  },
  {
    id: 'u8', num: 8, term: 2, icon: '🧮',
    en: 'Add & Subtract within 20', zh: '20以内加减法',
    descEn: 'Make 10 strategy, regrouping & word problems',
    descZh: '凑十法、破十法与20以内加减应用题',
    tipEn: 'Use "Make 10"! For 8 + 5: split 5 into 2 and 3 → 8 + 2 = 10, then 10 + 3 = 13.',
    tipZh: '使用“凑十法”！如 8 + 5：把5分成2和3，8 + 2 = 10，再加3等于13。'
  },
  {
    id: 'u9', num: 9, term: 2, icon: '📏',
    en: 'Length', zh: '长度比较与测量',
    descEn: 'Longer, shorter, tallest & measuring in units',
    descZh: '比较长短高矮，用单位格测量物体长度',
    tipEn: 'Count how many unit blocks match the object from start to end!',
    tipZh: '从头到尾数一数物体占了几个单位格！'
  },
  {
    id: 'r2', num: 'R2', term: 2, isReview: true, covers: ['u7','u8','u9'], icon: '🌟',
    en: 'Review 2 (Units 7–9)', zh: '综合复习 2（第7–9单元）',
    descEn: 'Mixed quiz on numbers within 20 & length',
    descZh: '综合练习：20以内加减法与长度测量',
    tipEn: 'Remember to group tens and count unit blocks carefully!',
    tipZh: '记住凑十法，仔细数单位格！'
  },

  // ---- TERM 3 ----
  {
    id: 'u10', num: 10, term: 3, icon: '🧱',
    en: 'Numbers within 40', zh: '40以内的数',
    descEn: 'Tens & ones up to 40, more/less & ordering',
    descZh: '40以内数的组成、多几个/少几个与排序',
    tipEn: '3 tens and 6 ones = 36. Always compare the TENS digit first, then the ONES digit.',
    tipZh: '3个十和6个一是36。比大小时先看十位，十位相同再看个位。'
  },
  {
    id: 'u11', num: 11, term: 3, icon: '📈',
    en: 'Adding Numbers within 40', zh: '40以内加法',
    descEn: 'Add tens & ones, with and without regrouping',
    descZh: '两位数加法（不进位与进位加法）',
    tipEn: 'Add the ONES first! If ones ≥ 10, regroup 10 ones into 1 ten.',
    tipZh: '先加个位！如果个位满10，就向十位进1。'
  },
  {
    id: 'u12', num: 12, term: 3, icon: '📉',
    en: 'Subtracting Numbers within 40', zh: '40以内减法',
    descEn: 'Subtract tens & ones, with and without regrouping',
    descZh: '两位数减法（不退位与退位减法）',
    tipEn: 'Subtract the ONES first! If not enough ones, borrow 1 ten (= 10 ones).',
    tipZh: '先减个位！如果个位不够减，向十位借1个十（变成10个一）。'
  },
  {
    id: 'u13', num: 13, term: 3, icon: '📊',
    en: 'Picture Graphs', zh: '象形统计图',
    descEn: 'Read picture graphs, find most, fewest & difference',
    descZh: '看懂统计图，找最多、最少与相差多少',
    tipEn: 'Count each symbol in the row. "How many more" means Subtract (Bigger − Smaller).',
    tipZh: '仔细数每一行的图标。“多几个”用减法（大数 − 小数）。'
  },
  {
    id: 'u14', num: 14, term: 3, icon: '✖️',
    en: 'Multiplying', zh: '乘法启蒙',
    descEn: 'Equal groups, repeated addition & multiplication stories',
    descZh: '相同加数连加、几组几个与乘法算式',
    tipEn: '3 groups of 4 = 4 + 4 + 4 = 3 × 4 = 12!',
    tipZh: '3组，每组4个 = 4 + 4 + 4 = 3 × 4 = 12！'
  },
  {
    id: 'u15', num: 15, term: 3, icon: '➗',
    en: 'Dividing', zh: '除法启蒙（平均分）',
    descEn: 'Sharing equally & finding number of groups',
    descZh: '平均分给几人、每份几个与分组问题',
    tipEn: 'Division means sharing equally! 12 sweets shared equally among 3 kids → each gets 4.',
    tipZh: '除法就是“平均分”！12颗糖平均分给3个小朋友，每人分到4颗。'
  },
  {
    id: 'r3', num: 'R3', term: 3, isReview: true, covers: ['u10','u11','u12','u13','u14','u15'], icon: '🌟',
    en: 'Review 3 (Units 10–15)', zh: '综合复习 3（第10–15单元）',
    descEn: 'Mixed quiz on numbers within 40, graphs, × and ÷',
    descZh: '综合练习：40以内加减、统计图与乘除法',
    tipEn: 'Check whether the story asks for total (+/×), difference (−), or equal sharing (÷)!',
    tipZh: '看清题目是求总数（加/乘）、相差（减）还是平均分（除）！'
  },

  // ---- TERM 4 ----
  {
    id: 'u16', num: 16, term: 4, icon: '🕒',
    en: 'Time', zh: '认识时间',
    descEn: 'Tell time to the hour (o\'clock) & half hour (half past)',
    descZh: '认识整点（o\'clock）与半点（half past）',
    tipEn: 'Short hand = Hour. Long hand on 12 = o\'clock (:00). Long hand on 6 = half past (:30)!',
    tipZh: '短针是时针，长针是分针。长针指着12是整点，长针指着6是半点！'
  },
  {
    id: 'u17', num: 17, term: 4, icon: '💯',
    en: 'Numbers within 100', zh: '100以内的数',
    descEn: 'Place value up to 100, skip counting & comparisons',
    descZh: '100以内十位个位、跳数规律与比大小',
    tipEn: '10 tens = 100. Practice counting in 2s, 5s, and 10s!',
    tipZh: '10个十是100。多练习2个2个、5个5个、10个10个数！'
  },
  {
    id: 'u18', num: 18, term: 4, icon: '🚀',
    en: 'Adding Numbers within 100', zh: '100以内加法',
    descEn: 'Add 2-digit numbers within 100 & word problems',
    descZh: '100以内两位数加法与应用题',
    tipEn: 'Line up Tens and Ones. Add Ones first, carry 1 ten if Ones ≥ 10!',
    tipZh: '十位对十位，个位对个位。先算个位，满十向十位进1！'
  },
  {
    id: 'u19', num: 19, term: 4, icon: '🎯',
    en: 'Subtracting Numbers within 100', zh: '100以内减法',
    descEn: 'Subtract 2-digit numbers within 100 & word problems',
    descZh: '100以内两位数减法与应用题',
    tipEn: 'Subtract Ones first. If top Ones < bottom Ones, regroup 1 ten into 10 ones.',
    tipZh: '先算个位。如果不够减，从十位借1当10再减！'
  },
  {
    id: 'u20', num: 20, term: 4, icon: '💰',
    en: 'Money (Singapore $ & ¢)', zh: '新加坡钱币（元与分）',
    descEn: 'Count coins & notes, exchange & shopping word problems',
    descZh: '认识新币硬币纸币、换钱与购物应用题',
    tipEn: '100¢ = $1. Count bigger coins/notes first, then add smaller ones!',
    tipZh: '100分 (100¢) = 1新元 ($1)。先数面值大的钱币，再加小的！'
  },
  {
    id: 'r4', num: 'R4', term: 4, isReview: true, covers: ['u16','u17','u18','u19','u20'], icon: '🏆',
    en: 'Final Review (Units 16–20)', zh: '期末总复习（第16–20单元）',
    descEn: 'Mixed quiz on time, numbers to 100 & Singapore money',
    descZh: '期末综合：时间、100以内加减与新加坡钱币',
    tipEn: 'You made it to the Final Review! Stay sharp and double-check your answers!',
    tipZh: '你已经来到期末总复习啦！细心计算，争取得满分！'
  }
];

// ============================================================
// Helper Utilities
// ============================================================
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const NUM_WORDS_EN = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const NUM_WORDS_ZH = ['零','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];
const ORDINALS_EN = ['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th'];
const ORDINALS_ZH = ['第1','第2','第3','第4','第5','第6','第7','第8','第9','第10'];
const CUTE_ITEMS = [
  { icon: '🍎', en: 'apples', zh: '个苹果' },
  { icon: '⭐', en: 'stars', zh: '颗星星' },
  { icon: '🎈', en: 'balloons', zh: '个气球' },
  { icon: '🐥', en: 'chicks', zh: '只小鸡' },
  { icon: '🍓', en: 'strawberries', zh: '颗草莓' },
  { icon: '🚗', en: 'toy cars', zh: '辆玩具车' },
  { icon: '🍪', en: 'cookies', zh: '块饼干' },
  { icon: '🐟', en: 'fish', zh: '条小鱼' }
];
const KID_NAMES = [
  { en: 'Ali', zh: '阿里' },
  { en: 'Mei Ling', zh: '美玲' },
  { en: 'Ben', zh: '小本' },
  { en: 'Siti', zh: '西蒂' },
  { en: 'Wei Ming', zh: '伟明' },
  { en: 'Priya', zh: '普丽雅' }
];

function makeNumberOptions(correct, min = 0, max = 100, suffix = '') {
  const set = new Set([correct]);
  let guard = 0;
  while (set.size < 4 && guard < 60) {
    guard++;
    const delta = pick([-10, -3, -2, -1, 1, 2, 3, 10]);
    const cand = correct + delta;
    if (cand >= min && cand <= max && cand !== correct) {
      set.add(cand);
    }
  }
  while (set.size < 4) set.add(randInt(min, max));
  return shuffle([...set]).map(v => ({
    value: String(v),
    en: `${v}${suffix}`,
    zh: `${v}${suffix}`
  }));
}

// ---- Visual Builders ----
function svgNumberBond(whole, partA, partB) {
  const wTxt = whole === null ? '?' : whole;
  const aTxt = partA === null ? '?' : partA;
  const bTxt = partB === null ? '?' : partB;
  const wFill = whole === null ? '#FEF3C7' : '#DBEAFE';
  const aFill = partA === null ? '#FEF3C7' : '#DCFCE7';
  const bFill = partB === null ? '#FEF3C7' : '#DCFCE7';
  return `
    <svg width="240" height="150" viewBox="0 0 240 150" aria-label="Number Bond">
      <line x1="120" y1="42" x2="62" y2="112" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
      <line x1="120" y1="42" x2="178" y2="112" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
      <circle cx="120" cy="38" r="28" fill="${wFill}" stroke="#3B82F6" stroke-width="3.5"/>
      <text x="120" y="46" text-anchor="middle" font-size="24" font-weight="800" fill="#1E293B">${wTxt}</text>
      <circle cx="62" cy="112" r="26" fill="${aFill}" stroke="#10B981" stroke-width="3.5"/>
      <text x="62" y="120" text-anchor="middle" font-size="22" font-weight="800" fill="#1E293B">${aTxt}</text>
      <circle cx="178" cy="112" r="26" fill="${bFill}" stroke="#10B981" stroke-width="3.5"/>
      <text x="178" y="120" text-anchor="middle" font-size="22" font-weight="800" fill="#1E293B">${bTxt}</text>
    </svg>`;
}

function svgShape(type, color = '#3B82F6', size = 64) {
  if (type === 'circle') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="${color}" stroke="#1E293B" stroke-width="2.5"/></svg>`;
  }
  if (type === 'square') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="10" y="10" width="44" height="44" rx="3" fill="${color}" stroke="#1E293B" stroke-width="2.5"/></svg>`;
  }
  if (type === 'rectangle') {
    return `<svg width="${size + 18}" height="${size}" viewBox="0 0 82 64"><rect x="6" y="14" width="70" height="36" rx="3" fill="${color}" stroke="#1E293B" stroke-width="2.5"/></svg>`;
  }
  // triangle
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><polygon points="32,8 56,54 8,54" fill="${color}" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
}

function htmlPlaceValue(num) {
  const tens = Math.floor(num / 10);
  const ones = num % 10;
  let rods = '';
  for (let i = 0; i < tens; i++) rods += '<div class="ten-rod"></div>';
  let cubes = '';
  for (let i = 0; i < ones; i++) cubes += '<div class="one-cube"></div>';
  return `
    <div class="place-value-wrap">
      <div class="pv-col">
        <div class="ten-rods-row">${rods || '<span style="color:#94A3B8">—</span>'}</div>
        <div class="pv-label"><span class="lang-en">Tens</span> <span class="lang-zh">十位</span></div>
      </div>
      <div class="pv-col">
        <div class="ones-grid">${cubes || '<span style="color:#94A3B8">—</span>'}</div>
        <div class="pv-label"><span class="lang-en">Ones</span> <span class="lang-zh">个位</span></div>
      </div>
    </div>`;
}

function svgClock(hour, halfPast = false) {
  const minAngle = halfPast ? 180 : 0;
  const hourAngle = ((hour % 12) + (halfPast ? 0.5 : 0)) * 30;
  let ticks = '';
  for (let i = 1; i <= 12; i++) {
    const rad = (i * 30 - 90) * Math.PI / 180;
    const x = 80 + 56 * Math.cos(rad);
    const y = 80 + 56 * Math.sin(rad) + 5;
    ticks += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">${i}</text>`;
  }
  return `
    <svg width="160" height="160" viewBox="0 0 160 160" aria-label="Clock">
      <circle cx="80" cy="80" r="72" fill="#FFFDF7" stroke="#F97316" stroke-width="6"/>
      ${ticks}
      <line x1="80" y1="80" x2="80" y2="34" stroke="#3B82F6" stroke-width="4.5" stroke-linecap="round" transform="rotate(${minAngle} 80 80)"/>
      <line x1="80" y1="80" x2="80" y2="48" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" transform="rotate(${hourAngle} 80 80)"/>
      <circle cx="80" cy="80" r="5" fill="#EF4444"/>
    </svg>`;
}

// ============================================================
// Question Generators per Unit (Units 1–20)
// ============================================================
function generateQuestionForUnit(unitId) {
  switch (unitId) {
    // -------- UNIT 1: Numbers within 10 --------
    case 'u1': {
      const mode = randInt(1, 3);
      if (mode === 1) {
        const n = randInt(3, 10);
        const item = pick(CUTE_ITEMS);
        return {
          tagEn: 'Counting', tagZh: '数一数',
          promptEn: `How many ${item.en} are there?`,
          promptZh: `图中有多少${item.zh}？`,
          visual: `<div class="emoji-group-box">${item.icon.repeat(n)}</div>`,
          inputType: 'keypad',
          answer: String(n),
          hintEn: 'Point and count them one by one from left to right.',
          hintZh: '从左到右一个一个指着数。',
          solEn: `Counting one by one, there are <b>${n}</b> ${item.en} (${NUM_WORDS_EN[n]}).`,
          solZh: `一个一个数，一共有 <b>${n}</b> ${item.zh}（${NUM_WORDS_ZH[n]}）。`
        };
      }
      if (mode === 2) {
        const n = randInt(1, 10);
        return {
          tagEn: 'Number Words', tagZh: '认读数字',
          promptEn: `Which number is "${NUM_WORDS_EN[n]}"?`,
          promptZh: `“${NUM_WORDS_ZH[n]} (${NUM_WORDS_EN[n]})” 是哪个数字？`,
          visual: `<div class="equation-banner">${NUM_WORDS_EN[n]} · ${NUM_WORDS_ZH[n]}</div>`,
          inputType: 'mcq',
          answer: String(n),
          options: makeNumberOptions(n, 0, 10),
          hintEn: `Count from 1 up to "${NUM_WORDS_EN[n]}".`,
          hintZh: `从1开始数到“${NUM_WORDS_ZH[n]}”。`,
          solEn: `"${NUM_WORDS_EN[n]}" is written as <b>${n}</b>.`,
          solZh: `“${NUM_WORDS_ZH[n]}”写作 <b>${n}</b>。`
        };
      }
      const a = randInt(2, 9);
      const isMore = Math.random() > 0.5;
      const ans = isMore ? a + 1 : a - 1;
      return {
        tagEn: 'Comparing', tagZh: '比大小',
        promptEn: `What number is 1 ${isMore ? 'more' : 'less'} than ${a}?`,
        promptZh: `比 ${a} ${isMore ? '多' : '少'} 1 的数是多少？`,
        visual: `<div class="equation-banner">${a} ${isMore ? '+ 1' : '− 1'} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: isMore ? `Count 1 step forward from ${a}.` : `Count 1 step backward from ${a}.`,
        hintZh: isMore ? `从 ${a} 往后数1个。` : `从 ${a} 往前倒数1个。`,
        solEn: `1 ${isMore ? 'more' : 'less'} than ${a} is ${a} ${isMore ? '+' : '−'} 1 = <b>${ans}</b>.`,
        solZh: `比 ${a} ${isMore ? '多' : '少'} 1 是 ${a} ${isMore ? '+' : '−'} 1 = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 2: Fun with Number Bonds --------
    case 'u2': {
      const whole = randInt(4, 10);
      const partA = randInt(1, whole - 1);
      const partB = whole - partA;
      const hideWhole = Math.random() < 0.35;
      if (hideWhole) {
        return {
          tagEn: 'Number Bond', tagZh: '数的合',
          promptEn: `Find the missing whole in the number bond.`,
          promptZh: `找出数的分合中缺少的“整体”数字。`,
          visual: svgNumberBond(null, partA, partB),
          inputType: 'keypad',
          answer: String(whole),
          hintEn: 'Add the two parts together: Part + Part = Whole.',
          hintZh: '把两个部分加起来：部分 + 部分 = 整体。',
          solEn: `${partA} and ${partB} make <b>${whole}</b> (${partA} + ${partB} = ${whole}).`,
          solZh: `${partA} 和 ${partB} 合成 <b>${whole}</b>（${partA} + ${partB} = ${whole}）。`
        };
      }
      return {
        tagEn: 'Number Bond', tagZh: '数的分',
        promptEn: `Find the missing part in the number bond.`,
        promptZh: `找出数的分合中缺少的“部分”数字。`,
        visual: svgNumberBond(whole, partA, null),
        inputType: 'keypad',
        answer: String(partB),
        hintEn: `Think: ${partA} and what number make ${whole}?`,
        hintZh: `想一想：${partA} 和几合成 ${whole}？`,
        solEn: `${whole} − ${partA} = <b>${partB}</b>. So ${partA} and ${partB} make ${whole}.`,
        solZh: `${whole} − ${partA} = <b>${partB}</b>，所以 ${partA} 和 ${partB} 合成 ${whole}。`
      };
    }

    // -------- UNIT 3: Adding within 10 --------
    case 'u3': {
      const a = randInt(1, 7);
      const b = randInt(1, 10 - a);
      const ans = a + b;
      const item = pick(CUTE_ITEMS);
      const isWord = Math.random() > 0.5;
      if (isWord) {
        const kid = pick(KID_NAMES);
        return {
          tagEn: 'Addition Story', tagZh: '加法应用题',
          promptEn: `${kid.en} has ${a} ${item.en}. ${kid.en} gets ${b} more ${item.en}. How many ${item.en} altogether?`,
          promptZh: `${kid.zh}有 ${a} ${item.zh}，又得到了 ${b} ${item.zh}。现在一共有多少${item.zh}？`,
          visual: `<div class="emoji-split-wrap"><div class="emoji-group-box">${item.icon.repeat(a)}</div><span class="math-op-big">+</span><div class="emoji-group-box">${item.icon.repeat(b)}</div></div>`,
          inputType: 'keypad',
          answer: String(ans),
          hintEn: `Count all the ${item.en} together: ${a} + ${b}.`,
          hintZh: `把所有的加在一起：${a} + ${b}。`,
          solEn: `${a} + ${b} = <b>${ans}</b>. ${kid.en} has ${ans} ${item.en} altogether.`,
          solZh: `${a} + ${b} = <b>${ans}</b>。${kid.zh}一共有 ${ans} ${item.zh}。`
        };
      }
      return {
        tagEn: 'Addition', tagZh: '加法计算',
        promptEn: `Add the numbers:`,
        promptZh: `算一算：`,
        visual: `<div class="equation-banner">${a} + ${b} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Start from ${Math.max(a, b)} and count on ${Math.min(a, b)} steps.`,
        hintZh: `从 ${Math.max(a, b)} 开始接着往后数 ${Math.min(a, b)} 个。`,
        solEn: `${a} + ${b} = <b>${ans}</b>.`,
        solZh: `${a} + ${b} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 4: Subtracting within 10 --------
    case 'u4': {
      const a = randInt(4, 10);
      const b = randInt(1, a - 1);
      const ans = a - b;
      const item = pick(CUTE_ITEMS);
      const visualIcons = item.icon.repeat(ans) + `<span class="crossed-emoji">${item.icon.repeat(b)}</span>`;
      return {
        tagEn: 'Subtraction', tagZh: '减法计算',
        promptEn: `There were ${a} ${item.en}. ${b} were taken away. How many are left?`,
        promptZh: `原来有 ${a} ${item.zh}，拿走了 ${b} 个，还剩下多少个？`,
        visual: `<div class="emoji-group-box">${visualIcons}</div><div class="equation-banner">${a} − ${b} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Count only the ${item.en} that are NOT crossed out!`,
        hintZh: `只数没有被划掉的那部分！`,
        solEn: `${a} − ${b} = <b>${ans}</b> ${item.en} left.`,
        solZh: `${a} − ${b} = <b>${ans}</b>，还剩下 ${ans} ${item.zh}。`
      };
    }

    // -------- UNIT 5: Shapes and Patterns --------
    case 'u5': {
      const shapes = [
        { id: 'circle', en: 'Circle', zh: '圆形', sides: 0, color: '#EF4444' },
        { id: 'triangle', en: 'Triangle', zh: '三角形', sides: 3, color: '#10B981' },
        { id: 'square', en: 'Square', zh: '正方形', sides: 4, color: '#3B82F6' },
        { id: 'rectangle', en: 'Rectangle', zh: '长方形', sides: 4, color: '#F59E0B' }
      ];
      if (Math.random() > 0.45) {
        const target = pick(shapes);
        return {
          tagEn: '2D Shapes', tagZh: '认识图形',
          promptEn: `What shape is this?`,
          promptZh: `这是什么图形？`,
          visual: `<div style="padding:0.5rem;">${svgShape(target.id, target.color, 84)}</div>`,
          inputType: 'mcq',
          answer: target.id,
          options: shuffle(shapes).map(s => ({ value: s.id, en: s.en, zh: s.zh })),
          hintEn: `Count its sides and corners!`,
          hintZh: `数一数它有几条边、几个角！`,
          solEn: `This shape is a <b>${target.en}</b>.`,
          solZh: `这个图形是<b>${target.zh}</b>。`
        };
      }
      // Pattern completion
      const pair = shuffle(shapes).slice(0, 2);
      const seq = [pair[0], pair[1], pair[0], pair[1], pair[0]];
      const nextShape = pair[1];
      const visualRow = seq.map(s => svgShape(s.id, s.color, 44)).join('') +
        `<span style="font-size:2rem;font-weight:900;color:#EA580C;padding:0 0.5rem;">?</span>`;
      return {
        tagEn: 'Patterns', tagZh: '图形规律',
        promptEn: `What shape comes next in the pattern?`,
        promptZh: `按照规律，问号处应该是什么图形？`,
        visual: `<div class="emoji-group-box" style="align-items:center;">${visualRow}</div>`,
        inputType: 'mcq',
        answer: nextShape.id,
        options: shuffle(shapes).map(s => ({ value: s.id, en: s.en, zh: s.zh })),
        hintEn: `Look at how the two shapes take turns: A, B, A, B, A, ...`,
        hintZh: `观察两个图形的交替规律：A、B、A、B、A……`,
        solEn: `The pattern repeats (${pair[0].en}, ${pair[1].en}), so next is <b>${nextShape.en}</b>!`,
        solZh: `规律是（${pair[0].zh}、${pair[1].zh}）交替出现，所以下一个是<b>${nextShape.zh}</b>！`
      };
    }

    // -------- UNIT 6: Ordinal Numbers & Positions --------
    case 'u6': {
      const animals = shuffle([
        { icon: '🐶', en: 'Dog', zh: '小狗' },
        { icon: '🐱', en: 'Cat', zh: '小猫' },
        { icon: '🐰', en: 'Rabbit', zh: '小兔' },
        { icon: '🐻', en: 'Bear', zh: '小熊' },
        { icon: '🐼', en: 'Panda', zh: '熊猫' },
        { icon: '🐸', en: 'Frog', zh: '青蛙' },
        { icon: '🦁', en: 'Lion', zh: '狮子' }
      ]).slice(0, 6);
      const fromLeft = Math.random() > 0.45;
      const posIdx = randInt(0, 5); // 0..5 -> 1st..6th
      const targetAnimal = fromLeft ? animals[posIdx] : animals[animals.length - 1 - posIdx];
      const dirEn = fromLeft ? 'LEFT' : 'RIGHT';
      const dirZh = fromLeft ? '左边' : '右边';
      const lineupHtml = `
        <div class="ordinal-row">
          <div class="ordinal-dir-label"><span>⬅ LEFT 左</span><span>RIGHT 右 ➡</span></div>
          ${animals.map(a => `<div class="ordinal-item"><span class="emoji">${a.icon}</span></div>`).join('')}
        </div>`;
      return {
        tagEn: 'Ordinal Position', tagZh: '序数与位置',
        promptEn: `Which animal is ${ORDINALS_EN[posIdx]} from the ${dirEn}?`,
        promptZh: `从${dirZh}数起，${ORDINALS_ZH[posIdx]}只是哪只小动物？`,
        visual: lineupHtml,
        inputType: 'mcq',
        answer: targetAnimal.en,
        options: shuffle(animals.slice(0, 4).includes(targetAnimal) ? animals.slice(0, 4) : [...animals.slice(0, 3), targetAnimal])
          .map(a => ({ value: a.en, en: `${a.icon} ${a.en}`, zh: `${a.zh}` })),
        hintEn: `Start counting 1st, 2nd, 3rd... from the ${dirEn} side.`,
        hintZh: `从${dirZh}开始数：第1、第2、第3……`,
        solEn: `Counting from the ${dirEn}, the ${ORDINALS_EN[posIdx]} animal is <b>${targetAnimal.icon} ${targetAnimal.en}</b>.`,
        solZh: `从${dirZh}数起，${ORDINALS_ZH[posIdx]}只是 <b>${targetAnimal.icon} ${targetAnimal.zh}</b>。`
      };
    }

    // -------- UNIT 7: Numbers within 20 --------
    case 'u7': {
      const n = randInt(11, 20);
      const tens = Math.floor(n / 10);
      const ones = n % 10;
      return {
        tagEn: 'Place Value (≤20)', tagZh: '20以内数的组成',
        promptEn: `Count the tens and ones. What number is shown?`,
        promptZh: `数一数有几个十和几个一，这个数是多少？`,
        visual: htmlPlaceValue(n),
        inputType: 'keypad',
        answer: String(n),
        hintEn: `1 blue rod = 10. Count the orange cubes for ones.`,
        hintZh: `1根蓝色长条 = 10，再数一数橙色小方块有几个。`,
        solEn: `${tens} ten(s) and ${ones} one(s) = ${tens * 10} + ${ones} = <b>${n}</b>.`,
        solZh: `${tens}个十和${ones}个一合起来是 ${tens * 10} + ${ones} = <b>${n}</b>。`
      };
    }

    // -------- UNIT 8: Add & Subtract within 20 --------
    case 'u8': {
      const isAdd = Math.random() > 0.45;
      if (isAdd) {
        const a = randInt(6, 13);
        const b = randInt(Math.max(2, 11 - a), 20 - a);
        const ans = a + b;
        return {
          tagEn: 'Addition ≤ 20', tagZh: '20以内加法',
          promptEn: `Find the sum:`,
          promptZh: `算一算它们的和：`,
          visual: `<div class="equation-banner">${a} + ${b} = ?</div>`,
          inputType: 'keypad',
          answer: String(ans),
          hintEn: a < 10 ? `Make 10 first! ${a} needs ${10 - a} to make 10.` : `Add the ones first, then add 10.`,
          hintZh: a < 10 ? `用凑十法！${a} 还需要 ${10 - a} 就能凑成10。` : `先把个位相加，再加上10。`,
          solEn: `${a} + ${b} = <b>${ans}</b>.`,
          solZh: `${a} + ${b} = <b>${ans}</b>。`
        };
      }
      const a = randInt(12, 20);
      const b = randInt(3, 9);
      const ans = a - b;
      return {
        tagEn: 'Subtraction ≤ 20', tagZh: '20以内减法',
        promptEn: `Subtract:`,
        promptZh: `算一算：`,
        visual: `<div class="equation-banner">${a} − ${b} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Break ${a} into 10 and ${a - 10}, then subtract ${b}.`,
        hintZh: `把 ${a} 分成 10 和 ${a - 10}，用10减去 ${b} 再加上剩下的。`,
        solEn: `${a} − ${b} = <b>${ans}</b>.`,
        solZh: `${a} − ${b} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 9: Length --------
    case 'u9': {
      const lenA = randInt(3, 9);
      let lenB = randInt(2, 9);
      while (lenB === lenA) lenB = randInt(2, 9);
      const blocks = (n, col) => Array.from({ length: n }, () => `<div class="unit-block" style="background:${col};"></div>`).join('');
      const visual = `
        <div class="length-box">
          <div class="length-row"><span class="length-name">✏️ <span class="lang-en">Pencil</span><span class="lang-zh">铅笔</span></span><div class="length-units">${blocks(lenA, '#FBBF24')}</div></div>
          <div class="length-row"><span class="length-name">🖍️ <span class="lang-en">Crayon</span><span class="lang-zh">蜡笔</span></span><div class="length-units">${blocks(lenB, '#60A5FA')}</div></div>
        </div>`;
      if (Math.random() > 0.5) {
        return {
          tagEn: 'Measuring Length', tagZh: '测量长度',
          promptEn: `How many units long is the Pencil?`,
          promptZh: `这支铅笔有几个单位格长？`,
          visual,
          inputType: 'keypad',
          answer: String(lenA),
          hintEn: 'Count the yellow blocks next to the Pencil.',
          hintZh: '数一数铅笔旁边的黄色方块有几个。',
          solEn: `The Pencil is <b>${lenA}</b> units long.`,
          solZh: `铅笔的长度是 <b>${lenA}</b> 个单位格。`
        };
      }
      const diff = Math.abs(lenA - lenB);
      const longerEn = lenA > lenB ? 'Pencil' : 'Crayon';
      const longerZh = lenA > lenB ? '铅笔' : '蜡笔';
      const shorterEn = lenA > lenB ? 'Crayon' : 'Pencil';
      const shorterZh = lenA > lenB ? '蜡笔' : '铅笔';
      return {
        tagEn: 'Compare Length', tagZh: '比较长度',
        promptEn: `The ${longerEn} is how many units longer than the ${shorterEn}?`,
        promptZh: `${longerZh}比${shorterZh}长几个单位格？`,
        visual,
        inputType: 'keypad',
        answer: String(diff),
        hintEn: `Subtract the shorter length from the longer length: ${Math.max(lenA, lenB)} − ${Math.min(lenA, lenB)}.`,
        hintZh: `用长的减去短的：${Math.max(lenA, lenB)} − ${Math.min(lenA, lenB)}。`,
        solEn: `${Math.max(lenA, lenB)} − ${Math.min(lenA, lenB)} = <b>${diff}</b> units longer.`,
        solZh: `${Math.max(lenA, lenB)} − ${Math.min(lenA, lenB)} = <b>${diff}</b> 个单位格。`
      };
    }

    // -------- UNIT 10: Numbers within 40 --------
    case 'u10': {
      const n = randInt(21, 40);
      const tens = Math.floor(n / 10);
      const ones = n % 10;
      if (Math.random() > 0.45) {
        return {
          tagEn: 'Place Value (≤40)', tagZh: '40以内数的组成',
          promptEn: `What number do the tens and ones show?`,
          promptZh: `图中的十位和个位表示多少？`,
          visual: htmlPlaceValue(n),
          inputType: 'keypad',
          answer: String(n),
          hintEn: `Count the blue ten-rods (each is 10), then count the orange cubes.`,
          hintZh: `数一数有几根十位长条，再加上个位的小方块。`,
          solEn: `${tens} tens and ${ones} ones = ${tens * 10} + ${ones} = <b>${n}</b>.`,
          solZh: `${tens}个十和${ones}个一 = ${tens * 10} + ${ones} = <b>${n}</b>。`
        };
      }
      const step = pick([1, 2, 5]);
      const start = randInt(20, 30);
      const ans = start + step * 3;
      return {
        tagEn: 'Number Pattern', tagZh: '数字规律',
        promptEn: `Complete the number pattern:`,
        promptZh: `找出规律，填出问号处的数字：`,
        visual: `<div class="equation-banner">${start}, ${start + step}, ${start + step * 2}, ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Each number increases by ${step} (+${step}).`,
        hintZh: `每个数字都比前一个多 ${step}（+${step}）。`,
        solEn: `Add ${step} each time: ${start + step * 2} + ${step} = <b>${ans}</b>.`,
        solZh: `每次加 ${step}：${start + step * 2} + ${step} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 11: Adding within 40 --------
    case 'u11': {
      const a = randInt(12, 27);
      const b = randInt(4, 40 - a);
      const ans = a + b;
      return {
        tagEn: 'Add ≤ 40', tagZh: '40以内加法',
        promptEn: `Add the two numbers:`,
        promptZh: `计算下面的加法：`,
        visual: `<div class="equation-banner">${a} + ${b} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Add ones (${a % 10} + ${b % 10}) first, then add tens!`,
        hintZh: `先算个位（${a % 10} + ${b % 10}），再算十位！`,
        solEn: `${a} + ${b} = <b>${ans}</b>.`,
        solZh: `${a} + ${b} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 12: Subtracting within 40 --------
    case 'u12': {
      const a = randInt(21, 40);
      const b = randInt(5, a - 4);
      const ans = a - b;
      return {
        tagEn: 'Subtract ≤ 40', tagZh: '40以内减法',
        promptEn: `Subtract the numbers:`,
        promptZh: `计算下面的减法：`,
        visual: `<div class="equation-banner">${a} − ${b} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Subtract the ones first. Regroup 1 ten if needed!`,
        hintZh: `先算个位，如果不够减，向十位借1！`,
        solEn: `${a} − ${b} = <b>${ans}</b>.`,
        solZh: `${a} − ${b} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 13: Picture Graphs --------
    case 'u13': {
      const rows = [
        { en: 'Apples', zh: '苹果', icon: '🍎', count: randInt(2, 7) },
        { en: 'Bananas', zh: '香蕉', icon: '🍌', count: randInt(2, 7) },
        { en: 'Grapes', zh: '葡萄', icon: '🍇', count: randInt(2, 7) }
      ];
      // Ensure distinct counts for clean comparison
      while (rows[1].count === rows[0].count) rows[1].count = randInt(2, 7);
      while (rows[2].count === rows[0].count || rows[2].count === rows[1].count) rows[2].count = randInt(2, 7);

      const tableHtml = `
        <table class="pic-graph">
          <thead><tr>
            <th><span class="lang-en">Fruit</span><span class="lang-zh">水果</span></th>
            <th><span class="lang-en">Number of Fruits (1 icon = 1)</span><span class="lang-zh">数量（每个图标代表1个）</span></th>
          </tr></thead>
          <tbody>
            ${rows.map(r => `<tr><td><b><span class="lang-en">${r.en}</span> <span class="lang-zh">${r.zh}</span></b></td><td class="pg-icons">${r.icon.repeat(r.count)}</td></tr>`).join('')}
          </tbody>
        </table>`;

      const qType = randInt(1, 2);
      if (qType === 1) {
        const total = rows[0].count + rows[1].count + rows[2].count;
        return {
          tagEn: 'Picture Graph', tagZh: '象形统计图',
          promptEn: `How many fruits are there altogether?`,
          promptZh: `图中一共有多少个水果？`,
          visual: tableHtml,
          inputType: 'keypad',
          answer: String(total),
          hintEn: `Add all three rows: ${rows[0].count} + ${rows[1].count} + ${rows[2].count}.`,
          hintZh: `把三行的数量加起来：${rows[0].count} + ${rows[1].count} + ${rows[2].count}。`,
          solEn: `${rows[0].count} + ${rows[1].count} + ${rows[2].count} = <b>${total}</b> fruits.`,
          solZh: `${rows[0].count} + ${rows[1].count} + ${rows[2].count} = <b>${total}</b> 个水果。`
        };
      }
      const sorted = [...rows].sort((x, y) => y.count - x.count);
      const diff = sorted[0].count - sorted[2].count;
      return {
        tagEn: 'Picture Graph', tagZh: '象形统计图',
        promptEn: `How many more ${sorted[0].en} than ${sorted[2].en} are there?`,
        promptZh: `${sorted[0].zh}比${sorted[2].zh}多几个？`,
        visual: tableHtml,
        inputType: 'keypad',
        answer: String(diff),
        hintEn: `Subtract the smaller count from the bigger count: ${sorted[0].count} − ${sorted[2].count}.`,
        hintZh: `用多的减去少的：${sorted[0].count} − ${sorted[2].count}。`,
        solEn: `${sorted[0].en} (${sorted[0].count}) − ${sorted[2].en} (${sorted[2].count}) = <b>${diff}</b> more.`,
        solZh: `${sorted[0].zh}(${sorted[0].count}) − ${sorted[2].zh}(${sorted[2].count}) = <b>${diff}</b> 个。`
      };
    }

    // -------- UNIT 14: Multiplying --------
    case 'u14': {
      const groups = randInt(2, 5);
      const each = randInt(2, 5);
      const total = groups * each;
      const item = pick(CUTE_ITEMS);
      const circles = Array.from({ length: groups }, () => `<div class="group-circle">${item.icon.repeat(each)}</div>`).join('');
      return {
        tagEn: 'Multiplication', tagZh: '乘法启蒙',
        promptEn: `There are ${groups} equal groups of ${each} ${item.en}. How many altogether?`,
        promptZh: `有 ${groups} 组，每组有 ${each} ${item.zh}。一共有多少个？`,
        visual: `<div class="groups-wrap">${circles}</div><div class="equation-banner">${groups} × ${each} = ?</div>`,
        inputType: 'keypad',
        answer: String(total),
        hintEn: `Add ${each} repeatedly ${groups} times: ${Array(groups).fill(each).join(' + ')}.`,
        hintZh: `把 ${groups} 个 ${each} 连加：${Array(groups).fill(each).join(' + ')}。`,
        solEn: `${groups} groups of ${each} = ${Array(groups).fill(each).join(' + ')} = <b>${total}</b>.`,
        solZh: `${groups} × ${each} = ${Array(groups).fill(each).join(' + ')} = <b>${total}</b>。`
      };
    }

    // -------- UNIT 15: Dividing --------
    case 'u15': {
      const kids = randInt(2, 4);
      const each = randInt(2, 5);
      const total = kids * each;
      const item = pick(CUTE_ITEMS);
      return {
        tagEn: 'Division (Sharing)', tagZh: '平均分（除法）',
        promptEn: `Share ${total} ${item.en} equally among ${kids} children. How many does each child get?`,
        promptZh: `把 ${total} ${item.zh}平均分给 ${kids} 个小朋友，每人分到几个？`,
        visual: `<div class="emoji-group-box">${item.icon.repeat(total)}</div><div class="equation-banner">${total} ÷ ${kids} = ?</div>`,
        inputType: 'keypad',
        answer: String(each),
        hintEn: `Think: ${kids} groups of what number equals ${total}?`,
        hintZh: `想一想：${kids} 个几合起来是 ${total}？`,
        solEn: `${total} shared equally into ${kids} groups gives <b>${each}</b> in each group (${kids} × ${each} = ${total}).`,
        solZh: `${total} 平均分成 ${kids} 份，每份有 <b>${each}</b> 个（${kids} × ${each} = ${total}）。`
      };
    }

    // -------- UNIT 16: Time --------
    case 'u16': {
      const hour = randInt(1, 12);
      const halfPast = Math.random() > 0.5;
      const ansEn = halfPast ? `Half past ${hour}` : `${hour} o'clock`;
      const ansZh = halfPast ? `${hour}点半` : `${hour}点整`;
      const ansVal = `${hour}:${halfPast ? '30' : '00'}`;

      const distractors = new Set([ansVal]);
      const opts = [{ value: ansVal, en: `${ansEn} (${ansVal})`, zh: ansZh }];
      while (opts.length < 4) {
        const h2 = randInt(1, 12);
        const hp2 = Math.random() > 0.5;
        const v2 = `${h2}:${hp2 ? '30' : '00'}`;
        if (!distractors.has(v2)) {
          distractors.add(v2);
          opts.push({
            value: v2,
            en: hp2 ? `Half past ${h2} (${v2})` : `${h2} o'clock (${v2})`,
            zh: hp2 ? `${h2}点半` : `${h2}点整`
          });
        }
      }
      return {
        tagEn: 'Telling Time', tagZh: '认识时间',
        promptEn: `What time does the clock show?`,
        promptZh: `钟面上显示的是几点？`,
        visual: svgClock(hour, halfPast),
        inputType: 'mcq',
        answer: ansVal,
        options: shuffle(opts),
        hintEn: halfPast ? 'The long blue hand is on 6 → "half past"!' : 'The long blue hand is on 12 → "o\'clock"!',
        hintZh: halfPast ? '蓝色长针指着6，是“半点”！' : '蓝色长针指着12，是“整点”！',
        solEn: `The short hand points ${halfPast ? `just past ${hour}` : `at ${hour}`} and the long hand is on ${halfPast ? '6' : '12'} → <b>${ansEn} (${ansVal})</b>.`,
        solZh: `短针指着${halfPast ? `${hour}过一点` : `${hour}`}，长针指着${halfPast ? '6' : '12'}，所以是 <b>${ansZh} (${ansVal})</b>。`
      };
    }

    // -------- UNIT 17: Numbers within 100 --------
    case 'u17': {
      const n = randInt(41, 99);
      const tens = Math.floor(n / 10);
      const ones = n % 10;
      if (Math.random() > 0.5) {
        return {
          tagEn: 'Place Value (≤100)', tagZh: '100以内数位',
          promptEn: `What number is ${tens} tens and ${ones} ones?`,
          promptZh: `${tens} 个十和 ${ones} 个一组成的数是多少？`,
          visual: `<div class="equation-banner">${tens} <span style="font-size:1rem;">tens/十</span> + ${ones} <span style="font-size:1rem;">ones/一</span> = ?</div>`,
          inputType: 'keypad',
          answer: String(n),
          hintEn: `${tens} tens = ${tens * 10}. Add ${ones}!`,
          hintZh: `${tens} 个十就是 ${tens * 10}，再加上 ${ones}！`,
          solEn: `${tens * 10} + ${ones} = <b>${n}</b>.`,
          solZh: `${tens * 10} + ${ones} = <b>${n}</b>。`
        };
      }
      const step = pick([2, 5, 10]);
      const start = randInt(30, 65);
      const ans = start + step * 3;
      return {
        tagEn: 'Skip Counting', tagZh: '跳数规律',
        promptEn: `Find the next number in the pattern:`,
        promptZh: `找规律，写出下一个数字：`,
        visual: `<div class="equation-banner">${start}, ${start + step}, ${start + step * 2}, ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Count on in ${step}s (+${step}).`,
        hintZh: `每次增加 ${step}（+${step}）。`,
        solEn: `${start + step * 2} + ${step} = <b>${ans}</b>.`,
        solZh: `${start + step * 2} + ${step} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 18: Adding within 100 --------
    case 'u18': {
      const a = randInt(25, 65);
      const b = randInt(12, 99 - a);
      const ans = a + b;
      return {
        tagEn: 'Add ≤ 100', tagZh: '100以内加法',
        promptEn: `Calculate:`,
        promptZh: `算一算：`,
        visual: `<div class="equation-banner">${a} + ${b} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Add ones (${a % 10} + ${b % 10}) first, then tens (${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10}).`,
        hintZh: `先算个位（${a % 10} + ${b % 10}），再算十位（${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10}）。`,
        solEn: `${a} + ${b} = <b>${ans}</b>.`,
        solZh: `${a} + ${b} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 19: Subtracting within 100 --------
    case 'u19': {
      const a = randInt(45, 99);
      const b = randInt(12, a - 10);
      const ans = a - b;
      return {
        tagEn: 'Subtract ≤ 100', tagZh: '100以内减法',
        promptEn: `Calculate:`,
        promptZh: `算一算：`,
        visual: `<div class="equation-banner">${a} − ${b} = ?</div>`,
        inputType: 'keypad',
        answer: String(ans),
        hintEn: `Subtract the ones first. Remember to borrow 1 ten if needed!`,
        hintZh: `先减个位，不够减时向十位借1！`,
        solEn: `${a} − ${b} = <b>${ans}</b>.`,
        solZh: `${a} − ${b} = <b>${ans}</b>。`
      };
    }

    // -------- UNIT 20: Singapore Money --------
    case 'u20': {
      const isCents = Math.random() > 0.5;
      if (isCents) {
        const coinPool = [
          { val: 5, label: '5¢', cls: 'gold' },
          { val: 10, label: '10¢', cls: 'silver' },
          { val: 20, label: '20¢', cls: 'silver' },
          { val: 50, label: '50¢', cls: 'silver' }
        ];
        const chosen = [pick(coinPool), pick(coinPool), pick(coinPool)];
        const total = chosen.reduce((s, c) => s + c.val, 0);
        const coinsHtml = chosen.map(c => `<div class="sg-coin ${c.cls}">${c.label}</div>`).join('');
        return {
          tagEn: 'Singapore Coins', tagZh: '新加坡硬币',
          promptEn: `How much money is shown (in cents ¢)?`,
          promptZh: `这些硬币一共是多少分 (¢)？`,
          visual: `<div class="money-tray">${coinsHtml}</div>`,
          inputType: 'keypad',
          unitSuffix: '¢',
          answer: String(total),
          hintEn: `Add the values of all coins: ${chosen.map(c => c.val + '¢').join(' + ')}.`,
          hintZh: `把每枚硬币的面值加起来：${chosen.map(c => c.val + '¢').join(' + ')}。`,
          solEn: `${chosen.map(c => c.val + '¢').join(' + ')} = <b>${total}¢</b>.`,
          solZh: `${chosen.map(c => c.val + '¢').join(' + ')} = <b>${total}¢</b>。`
        };
      }
      const notePool = [
        { val: 2, label: '$2', cls: 'n2' },
        { val: 5, label: '$5', cls: 'n5' },
        { val: 10, label: '$10', cls: 'n10' }
      ];
      const chosen = [pick(notePool), pick(notePool), pick(notePool)];
      const total = chosen.reduce((s, c) => s + c.val, 0);
      const notesHtml = chosen.map(n => `<div class="sg-note ${n.cls}">${n.label}</div>`).join('');
      return {
        tagEn: 'Singapore Dollars', tagZh: '新加坡纸币',
        promptEn: `How much money is shown (in dollars $)?`,
        promptZh: `这些纸币一共是多少新元 ($)？`,
        visual: `<div class="money-tray">${notesHtml}</div>`,
        inputType: 'keypad',
        unitSuffix: '$',
        answer: String(total),
        hintEn: `Add the notes together: ${chosen.map(n => '$' + n.val).join(' + ')}.`,
        hintZh: `把纸币金额加起来：${chosen.map(n => '$' + n.val).join(' + ')}。`,
        solEn: `${chosen.map(n => '$' + n.val).join(' + ')} = <b>$${total}</b>.`,
        solZh: `${chosen.map(n => '$' + n.val).join(' + ')} = <b>$${total}</b>。`
      };
    }

    default:
      return generateQuestionForUnit('u1');
  }
}

const _recentUnitQuestions = {};

function getQuestionFingerprint(q) {
  return `${q.tagEn}|${q.promptEn}|${q.visual}|${q.answer}`;
}

function generateFreshQuestion(unit, excludeSet = new Set()) {
  const sourceIds = unit.isReview ? unit.covers : [unit.id];
  let best = null;
  for (let attempt = 0; attempt < 30; attempt++) {
    const uid = pick(sourceIds);
    const q = generateQuestionForUnit(uid);
    best = q;
    const key = getQuestionFingerprint(q);
    if (!excludeSet.has(key)) {
      return { q, key };
    }
  }
  return { q: best, key: getQuestionFingerprint(best) };
}

function generateSessionQuestions(unit, count = 10) {
  const list = [];
  const prevKeys = _recentUnitQuestions[unit.id] || new Set();
  const usedThisRound = new Set();
  const sourceIds = unit.isReview ? unit.covers : [unit.id];

  for (let i = 0; i < count; i++) {
    const uid = sourceIds[i % sourceIds.length];
    let chosen = null;
    let chosenKey = '';

    // First try: avoid both this round AND previous round
    for (let attempt = 0; attempt < 25; attempt++) {
      const q = generateQuestionForUnit(uid);
      const key = getQuestionFingerprint(q);
      if (!usedThisRound.has(key) && !prevKeys.has(key)) {
        chosen = q;
        chosenKey = key;
        break;
      }
    }
    // Fallback: avoid duplicates within this round
    if (!chosen) {
      for (let attempt = 0; attempt < 20; attempt++) {
        const q = generateQuestionForUnit(uid);
        const key = getQuestionFingerprint(q);
        if (!usedThisRound.has(key)) {
          chosen = q;
          chosenKey = key;
          break;
        }
      }
    }
    if (!chosen) {
      chosen = generateQuestionForUnit(uid);
      chosenKey = getQuestionFingerprint(chosen);
    }

    usedThisRound.add(chosenKey);
    list.push(chosen);
  }

  _recentUnitQuestions[unit.id] = usedThisRound;
  return unit.isReview ? shuffle(list) : list;
}
