const TOTAL_LEVELS = 100;
const WORDS_PER_LEVEL = 200;
const PASS_RATIO = 0.6;
const QUESTION_SECONDS = 15;
const BASE_POINTS = 10;
const SPEED_BONUS_PER_SEC = 2;
const MAX_SPEED_BONUS = 20;
const STORAGE_KEY = "khmer_riddle_progress_v2";

const ADMIN_PIN = "1234";
const CUSTOM_RIDDLES_KEY = "khmer_riddle_custom_riddles_v1";
const ADMIN_CONFIG_KEY = "khmer_riddle_admin_config_v1";

const runtimeConfig = {
  questionSeconds: QUESTION_SECONDS,
  basePoints: BASE_POINTS,
  bonusPerSec: SPEED_BONUS_PER_SEC,
  maxBonus: MAX_SPEED_BONUS,
  passRatio: PASS_RATIO
};

const BASE_RIDDLES = [
  { q: "ដូងអើយដូងទេ ដូងដុះកណ្តាលទន្លេ គេហៅដូងអី?", opts: ["បេះដូង", "ដូងតុកកែ", "ខ្មៅដូង", "ដើមដូង"], ans: 1, hint: "ជាសត្វល្មូនដែលស្រែក «តុកកែ»។", tag: "សត្វ" },
  { q: "អ្វីទៅដើរទាំងយប់ទាំងថ្ងៃ តែមិនដែលចេញពីកន្លែង?", opts: ["នាឡិកា", "ទឹកហូរ", "ខ្យល់", "ពពក"], ans: 0, hint: "មានទ្រនិចម៉ោង និងនាទី។", tag: "ឧបករណ៍" },
  { q: "ផ្ទះមួយគ្មានទ្វារ គ្មានបង្អួច តែមានមនុស្សនៅខាងក្នុង?", opts: ["ពងមាន់", "ប្រអប់", "ផ្ទះខ្មែរ", "រថយន្ត"], ans: 0, hint: "អាចយកមកចៀន ឬស្ងោរបាន។", tag: "ម្ហូប" },
  { q: "កាលនៅក្មេងស្លៀកពាក់បៃតង ចាស់មកប្រែជាលឿង?", opts: ["ចេក", "ស្វាយ", "ស្លឹកឈើ", "ពោត"], ans: 0, hint: "ផ្លែឈើដែលស្វាចូលចិត្ត។", tag: "ផ្លែឈើ" },
  { q: "មានភ្នែកតែមើលមិនឃើញ មានជើងតែដើរមិនបាន?", opts: ["ម្ជុល", "កៅអី", "តុ", "កញ្ចក់"], ans: 0, hint: "ប្រើសម្រាប់ដេរសម្លៀកបំពាក់។", tag: "ឧបករណ៍" },
  { q: "កាត់ក្បាលនៅសល់ខ្លួន កាត់ខ្លួននៅសល់ក្បាល តើជាអ្វី?", opts: ["ត្រី", "ពស់", "ក្តាម", "អណ្តើក"], ans: 0, hint: "រស់នៅក្នុងទឹក។", tag: "សត្វ" },
  { q: "មាត់ធំជាងគេ តែមិនដែលនិយាយ?", opts: ["ទន្លេ", "ឆ្នាំង", "ពាង", "រូងភ្នំ"], ans: 1, hint: "ប្រើសម្រាប់ដាំបាយ។", tag: "ផ្ទះបាយ" },
  { q: "កាលនៅរស់គ្មានឆ្អឹង លុះស្លាប់ទៅមានឆ្អឹង?", opts: ["ទឹកកក", "ដីឥដ្ឋ", "ធ្យូង", "ក្រដាស"], ans: 0, hint: "រលាយពេលត្រូវកម្តៅ។", tag: "ធម្មជាតិ" },
  { q: "ឡើងភ្នំមិនហត់ ចុះភ្នំមិននឿយ តែប៉ះដីរលាយបាត់?", opts: ["ពពក", "ស្រមោល", "អ័ព្ទ", "ផ្សែង"], ans: 1, hint: "មាននៅពេលមានពន្លឺ។", tag: "ធម្មជាតិ" },
  { q: "មានស្លាបតែហោះមិនបាន មានកន្ទុយតែមិនមែនសត្វ?", opts: ["យន្តហោះក្រដាស", "ខ្លែង", "កង្ហារ", "ទូកក្តោង"], ans: 1, hint: "បង្ហោះនៅវាលស្រែពេលមានខ្យល់។", tag: "ល្បែង" },
  { q: "រាងមូលដូចចាន មានលេខជុំវិញ ប្រាប់ពេលវេលា?", opts: ["នាឡិកាជញ្ជាំង", "កាក់", "ត្រីវិស័យ", "កង់"], ans: 0, hint: "ព្យួរលើជញ្ជាំងផ្ទះ។", tag: "ឧបករណ៍" },
  { q: "កើតមកស ពេលធំប្រែជាខ្មៅ ហើយក្លាយជាផេះ?", opts: ["ធ្យូង", "ក្រដាស", "ឈើ", "អំបិល"], ans: 2, hint: "ដុតក្នុងចង្ក្រាន។", tag: "ធម្មជាតិ" },
  { q: "បើកភ្នែកមើលឃើញ បិទភ្នែកបាត់ មិនអាចចាប់បាន?", opts: ["សុបិន", "ពន្លឺ", "ស្រមោល", "រូបភាព"], ans: 0, hint: "កើតឡើងពេលគេង។", tag: "អារម្មណ៍" },
  { q: "មានធ្មេញតែមិនដែលទំពា ជួយសម្រួលសក់?", opts: ["ក្រាស់", "រណារ", "ឈើចាក់ធ្មេញ", "សោ"], ans: 0, hint: "ប្រើរៀងរាល់ព្រឹក។", tag: "ប្រចាំថ្ងៃ" },
  { q: "សំបកក្រាស់ ទឹកខាងក្នុងផ្អែម មានសក់ពណ៌ត្នោត?", opts: ["ដូង", "ខ្នុរ", "ទុរេន", "ក្រូច"], ans: 0, hint: "ផ្លែឈើល្បីនៅកម្ពុជា។", tag: "ផ្លែឈើ" },
  { q: "ហូរមិនចេះឈប់ តែគ្មានជើងដើរ?", opts: ["ទឹកទន្លេ", "ពេលវេលា", "ខ្យល់", "ភ្លៀង"], ans: 0, hint: "ផ្តល់ត្រី និងដីល្បាប់។", tag: "ធម្មជាតិ" }
];

let RIDDLES_POOL = [...BASE_RIDDLES];
let customRiddles = [];
let adminUnlocked = false;

function rebuildAnswerPool() {
  return Array.from(new Set(RIDDLES_POOL.flatMap((r) => r.opts)));
}

let ALL_ANSWERS = rebuildAnswerPool();

function mergeCustomRiddlesIntoPool() {
  const existingQ = new Set(BASE_RIDDLES.map((r) => r.q));
  RIDDLES_POOL = [...BASE_RIDDLES];

  for (const item of customRiddles) {
    if (!item || !existingQ.has(item.q)) {
      RIDDLES_POOL.push(item);
      existingQ.add(item.q);
    }
  }
  ALL_ANSWERS = rebuildAnswerPool();
}

async function loadExtraRiddles() {
  try {
    const res = await fetch("riddles.json", { cache: "no-store" });
    if (!res.ok) return;
    const extra = await res.json();
    if (!Array.isArray(extra) || extra.length === 0) return;

    const existingQ = new Set(RIDDLES_POOL.map((r) => r.q));
    for (const item of extra) {
      const valid =
        item &&
        typeof item.q === "string" &&
        Array.isArray(item.opts) &&
        item.opts.length >= 2 &&
        typeof item.ans === "number" &&
        item.ans >= 0 &&
        item.ans < item.opts.length;
      if (!valid || existingQ.has(item.q)) continue;

      RIDDLES_POOL.push({
        q: item.q,
        opts: item.opts,
        ans: item.ans,
        hint: item.hint || "គិតបន្ថែមទៀត។",
        tag: item.tag || "ទូទៅ"
      });
      existingQ.add(item.q);
    }

    ALL_ANSWERS = rebuildAnswerPool();
  } catch (_) {}
}

function getTier(level) {
  if (level <= 20) return { key: "easy", label: "ងាយស្រួល" };
  if (level <= 40) return { key: "medium", label: "មធ្យម" };
  if (level <= 60) return { key: "hard", label: "ពិបាក" };
  if (level <= 80) return { key: "very-hard", label: "ពិបាកខ្លាំង" };
  return { key: "master", label: "មហាបណ្ឌិត" };
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickDistractors(correctText, baseOpts, rng) {
  const pool = ALL_ANSWERS.filter((x) => x !== correctText);
  const chosen = [];
  for (const opt of baseOpts) {
    if (opt !== correctText && !chosen.includes(opt)) chosen.push(opt);
  }
  while (chosen.length < 3 && pool.length > 0) {
    const idx = Math.floor(rng() * pool.length);
    const cand = pool.splice(idx, 1)[0];
    if (!chosen.includes(cand)) chosen.push(cand);
  }
  return chosen.slice(0, 3);
}

function buildUniqueQuestion(level, index) {
  const globalIndex = (level - 1) * WORDS_PER_LEVEL + index;
  const rng = mulberry32(globalIndex * 2654435761 + level * 977);
  const poolLen = RIDDLES_POOL.length;
  const base = RIDDLES_POOL[(globalIndex + Math.floor(rng() * poolLen)) % poolLen];
  const correctText = base.opts[base.ans];
  const mode = globalIndex % 4;

  let qText = base.q;
  let hintText = base.hint;

  if (mode === 1) {
    qText = `តើ «${base.hint}» សំដៅទៅលើអ្វី?`;
    hintText = `ក្រុម៖ ${base.tag} • ចាប់ផ្តើមដោយពាក្យទាក់ទងនឹង ${correctText.slice(0, 2)}`;
  } else if (mode === 2) {
    qText = `បំពេញពាក្យបណ្តៅ៖ ${base.q.replace(/\?$/, "")} — ចម្លើយគឺ?`;
    hintText = `គិតដល់ ${base.tag} ក្នុងជីវិតប្រចាំថ្ងៃ។`;
  } else if (mode === 3) {
    qText = `កូដសំណួរ #${globalIndex + 1} (${base.tag}): ${base.q}`;
    hintText = `ជំនួយ៖ ${base.hint}`;
  }

  const distractors = pickDistractors(correctText, base.opts, rng);
  const rawOpts = [correctText, ...distractors];

  for (let i = rawOpts.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [rawOpts[i], rawOpts[j]] = [rawOpts[j], rawOpts[i]];
  }

  return {
    q: `[កម្រិត ${level} • #${index + 1}] ${qText}`,
    opts: rawOpts,
    ans: rawOpts.indexOf(correctText),
    hint: hintText
  };
}

function buildLevelQuestions(level) {
  const list = [];
  for (let i = 0; i < WORDS_PER_LEVEL; i++) {
    list.push(buildUniqueQuestion(level, i));
  }
  return list;
}

const state = {
  sound: true,
  autoVoice: false,
  unlockedUpTo: TOTAL_LEVELS,
  levelScores: {},
  completedLevels: {},
  currentLevel: 1,
  currentIndex: 0,
  correctCount: 0,
  score: 0,
  lives: 5,
  timeLeft: runtimeConfig.questionSeconds,
  answered: false,
  gameOver: false,
  filterTier: "all",
  questions: []
};

let audioCtx = null;
let timerId = null;

const btnUnlockAll = document.getElementById("btnUnlockAll");
const btnAutoVoice = document.getElementById("btnAutoVoice");
const btnSound = document.getElementById("btnSound");
const btnReset = document.getElementById("btnReset");

function isLevelPassed() {
  const requiredCorrect = Math.ceil(WORDS_PER_LEVEL * runtimeConfig.passRatio);
  return state.correctCount >= requiredCorrect;
}

function getCompletedCount() {
  return Object.values(state.completedLevels).filter(Boolean).length;
}

function calculateCorrectPoints() {
  const remaining = Math.max(0, state.timeLeft || 0);
  const bonus = Math.min(runtimeConfig.maxBonus, remaining * runtimeConfig.bonusPerSec);
  return { base: runtimeConfig.basePoints, bonus, total: runtimeConfig.basePoints + bonus };
}

function updateUnlockButtonLabel() {
  if (!btnUnlockAll) return;
  const doneCount = getCompletedCount();
  btnUnlockAll.textContent = `បើកទាំងអស់ (${doneCount}/${TOTAL_LEVELS} ចប់)`;
}

function updateSoundButtonLabel() {
  if (!btnSound) return;
  btnSound.textContent = `សំឡេង៖ ${state.sound ? "បើក" : "បិទ"}`;
}

function updateAutoVoiceButtonLabel() {
  if (!btnAutoVoice) return;
  btnAutoVoice.textContent = `សំឡេង Auto៖ ${state.autoVoice ? "បើក" : "បិទ"}`;
}

function updateTimerPill() {
  const el = document.getElementById("pillTimer");
  if (!el) return;
  el.textContent = `ពេលវេលា (${state.timeLeft}s)`;
  el.classList.toggle("danger", state.timeLeft <= 5);
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  stopTimer();
  state.timeLeft = runtimeConfig.questionSeconds;
  updateTimerPill();

  timerId = setInterval(() => {
    if (state.answered || state.gameOver) {
      stopTimer();
      return;
    }
    state.timeLeft -= 1;
    updateTimerPill();
    if (state.timeLeft <= 0) {
      stopTimer();
      handleTimeOut();
    }
  }, 1000);
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.levelScores && typeof saved.levelScores === "object") state.levelScores = saved.levelScores;
    if (saved.completedLevels && typeof saved.completedLevels === "object") state.completedLevels = saved.completedLevels;
    if (typeof saved.sound === "boolean") state.sound = saved.sound;
  } catch (_) {}

  state.unlockedUpTo = TOTAL_LEVELS;
  state.autoVoice = false;
  updateSoundButtonLabel();
  updateAutoVoiceButtonLabel();
  updateUnlockButtonLabel();
  renderLevels();
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      unlockedUpTo: TOTAL_LEVELS,
      levelScores: state.levelScores,
      completedLevels: state.completedLevels,
      sound: state.sound,
      autoVoice: false
    }));
  } catch (_) {}
}

function speakKhmer() {
  return;
}

function playTone(freq, duration = 0.14) {
  if (!state.sound) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    setTimeout(() => {
      osc.stop();
      osc.disconnect();
    }, duration * 1000);
  } catch (_) {}
}

function showScreen(id) {
  if (id !== "screenQuiz") stopTimer();
  if (id !== "screenAdmin" && window.location.hash === "#admin") {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function renderLevels() {
  const grid = document.getElementById("levelsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  for (let lvl = 1; lvl <= TOTAL_LEVELS; lvl++) {
    const tier = getTier(lvl);
    if (state.filterTier !== "all" && tier.key !== state.filterTier) continue;

    const completed = Boolean(state.completedLevels[lvl]);
    const best = state.levelScores[lvl] || 0;
    const pct = Math.min(100, Math.round((best / WORDS_PER_LEVEL) * 100));

    const card = document.createElement("button");
    card.className = `level-card ${completed ? "completed" : ""}`;
    card.disabled = false;
    card.innerHTML = `
      <div class="level-title">${completed ? "✅ " : ""}កម្រិត ${lvl}</div>
      <div class="level-tier">${tier.label} • ${completed ? "ចប់ហើយ" : "មិនទាន់ចប់"} • ${best}/${WORDS_PER_LEVEL}</div>
      <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;
    card.addEventListener("click", () => startLevel(lvl));
    grid.appendChild(card);
  }
}

function startLevel(lvl) {
  stopTimer();
  state.currentLevel = lvl;
  state.currentIndex = 0;
  state.correctCount = 0;
  state.score = 0;
  state.lives = 5;
  state.gameOver = false;
  state.questions = buildLevelQuestions(lvl);

  const btnNext = document.getElementById("btnNext");
  btnNext.textContent = "សំណួរបន្ទាប់";
  btnNext.disabled = true;

  showScreen("screenQuiz");
  renderQuestion();
}

function renderQuestion() {
  const qObj = state.questions[state.currentIndex];
  state.answered = false;

  document.getElementById("pillLevel").textContent = `កម្រិត ${state.currentLevel}`;
  document.getElementById("pillScore").textContent = `ពិន្ទុ (${state.score})`;
  document.getElementById("pillLives").textContent = `ជីវិត (${state.lives})`;
  document.getElementById("pillProgress").textContent = `សំណួរ ${state.currentIndex + 1}/${WORDS_PER_LEVEL}`;
  document.getElementById("questionLabel").textContent = `សំណួរទី ${state.currentIndex + 1}`;
  document.getElementById("questionText").textContent = qObj.q;

  const feedback = document.getElementById("feedbackBox");
  feedback.style.display = "none";
  feedback.classList.remove("success", "error");
  feedback.textContent = "";

  const btnNext = document.getElementById("btnNext");
  btnNext.textContent = state.currentIndex + 1 === WORDS_PER_LEVEL ? "បញ្ចប់កម្រិត" : "សំណួរបន្ទាប់";
  btnNext.disabled = true;

  const labels = ["ក", "ខ", "គ", "ឃ"];
  const box = document.getElementById("optionsBox");
  box.innerHTML = "";

  qObj.opts.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${labels[idx]}. ${opt}`;
    btn.addEventListener("click", () => selectOption(idx, btn));
    box.appendChild(btn);
  });

  startTimer();
}

function handleTimeOut() {
  if (state.answered || state.gameOver) return;
  state.answered = true;

  const qObj = state.questions[state.currentIndex];
  const buttons = document.querySelectorAll(".option-btn");
  const feedback = document.getElementById("feedbackBox");
  const btnNext = document.getElementById("btnNext");

  buttons.forEach((b) => { b.disabled = true; });
  if (buttons[qObj.ans]) buttons[qObj.ans].classList.add("correct");

  state.lives = Math.max(0, state.lives - 1);
  playTone(200, 0.25);

  feedback.style.display = "block";
  feedback.classList.remove("success");
  feedback.classList.add("error");

  if (state.lives === 0) {
    state.gameOver = true;
    feedback.textContent = `អស់ពេល និងអស់ជីវិតហើយ! ចម្លើយត្រឹមត្រូវគឺ «${qObj.opts[qObj.ans]}»។`;
    btnNext.textContent = "ចាប់ផ្តើមម្តងទៀត";
  } else {
    feedback.textContent = `អស់ពេល! ចម្លើយត្រឹមត្រូវគឺ «${qObj.opts[qObj.ans]}»។`;
  }

  saveProgress();
  document.getElementById("pillLives").textContent = `ជីវិត (${state.lives})`;
  btnNext.disabled = false;
}

function selectOption(idx, btn) {
  if (state.answered || state.gameOver) return;
  state.answered = true;
  stopTimer();

  const qObj = state.questions[state.currentIndex];
  const buttons = document.querySelectorAll(".option-btn");
  const feedback = document.getElementById("feedbackBox");
  const btnNext = document.getElementById("btnNext");

  buttons.forEach((b) => { b.disabled = true; });
  feedback.style.display = "block";
  feedback.classList.remove("success", "error");

  if (idx === qObj.ans) {
    btn.classList.add("correct");
    const { base, bonus, total } = calculateCorrectPoints();
    state.score += total;
    state.correctCount += 1;

    const prevBest = state.levelScores[state.currentLevel] || 0;
    if (state.correctCount > prevBest) {
      state.levelScores[state.currentLevel] = state.correctCount;
    }

    playTone(660);
    feedback.classList.add("success");
    feedback.textContent = bonus > 0
      ? `ត្រឹមត្រូវ! +${base} (ល្បឿន +${bonus} = +${total} ពិន្ទុ)`
      : `ត្រឹមត្រូវ! +${base} ពិន្ទុ។`;
  } else {
    btn.classList.add("wrong");
    if (buttons[qObj.ans]) buttons[qObj.ans].classList.add("correct");
    state.lives = Math.max(0, state.lives - 1);
    playTone(240, 0.22);
    feedback.classList.add("error");

    if (state.lives === 0) {
      state.gameOver = true;
      feedback.textContent = `អស់ជីវិតហើយ! ចម្លើយត្រឹមត្រូវគឺ «${qObj.opts[qObj.ans]}»។ ចុចដើម្បីលេងកម្រិតនេះម្តងទៀត។`;
      btnNext.textContent = "ចាប់ផ្តើមម្តងទៀត";
    } else {
      feedback.textContent = `មិនទាន់ត្រូវទេ។ ចម្លើយត្រឹមត្រូវគឺ «${qObj.opts[qObj.ans]}»។`;
    }
  }

  saveProgress();
  document.getElementById("pillScore").textContent = `ពិន្ទុ (${state.score})`;
  document.getElementById("pillLives").textContent = `ជីវិត (${state.lives})`;
  btnNext.disabled = false;
}

document.getElementById("btnHome").addEventListener("click", () => showScreen("screenStart"));
document.getElementById("btnPlay").addEventListener("click", () => { renderLevels(); showScreen("screenLevels"); });
document.getElementById("btnLevels").addEventListener("click", () => { renderLevels(); showScreen("screenLevels"); });

if (btnSound) {
  btnSound.addEventListener("click", () => {
    state.sound = !state.sound;
    updateSoundButtonLabel();
    saveProgress();
  });
}

if (btnAutoVoice) {
  btnAutoVoice.addEventListener("click", () => {
    state.autoVoice = false;
    updateAutoVoiceButtonLabel();
    saveProgress();
  });
}

if (btnUnlockAll) {
  btnUnlockAll.addEventListener("click", () => {
    state.unlockedUpTo = TOTAL_LEVELS;
    saveProgress();
    updateUnlockButtonLabel();
    renderLevels();
    showScreen("screenLevels");
  });
}

if (btnReset) {
  btnReset.addEventListener("click", () => {
    stopTimer();
    state.unlockedUpTo = TOTAL_LEVELS;
    state.levelScores = {};
    state.completedLevels = {};
    localStorage.removeItem(STORAGE_KEY);
    updateUnlockButtonLabel();
    renderLevels();
    showScreen("screenLevels");
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.filterTier = btn.dataset.tier;
    renderLevels();
  });
});

document.getElementById("btnHint").addEventListener("click", () => {
  const qObj = state.questions[state.currentIndex];
  const feedback = document.getElementById("feedbackBox");
  feedback.style.display = "block";
  feedback.classList.remove("success", "error");
  feedback.textContent = `ជំនួយ៖ ${qObj.hint}`;
});

document.getElementById("btnRestartLevel").addEventListener("click", () => startLevel(state.currentLevel));

document.getElementById("btnNext").addEventListener("click", () => {
  if (state.gameOver || state.lives === 0) {
    startLevel(state.currentLevel);
    return;
  }

  if (state.currentIndex + 1 < WORDS_PER_LEVEL) {
    state.currentIndex += 1;
    renderQuestion();
    return;
  }

  stopTimer();
  const requiredCorrect = Math.ceil(WORDS_PER_LEVEL * runtimeConfig.passRatio);
  if (isLevelPassed()) {
    state.completedLevels[state.currentLevel] = true;
    saveProgress();
    updateUnlockButtonLabel();
    alert(
      `🎉 លេងចប់ និងឈ្នះកម្រិត ${state.currentLevel}!\n` +
      `ត្រូវ៖ ${state.correctCount}/${WORDS_PER_LEVEL} (ត្រូវការ ${requiredCorrect})\n` +
      `ពិន្ទុសរុប៖ ${state.score}`
    );
  } else {
    alert(
      `លេងចប់កម្រិត ${state.currentLevel} តែមិនទាន់ជាប់ទេ។\n` +
      `ត្រូវ៖ ${state.correctCount}/${WORDS_PER_LEVEL} (ត្រូវការយ៉ាងហោចណាស់ ${requiredCorrect})។ សូមលេងម្តងទៀត!`
    );
  }

  renderLevels();
  showScreen("screenLevels");
});

function syncAdminInputs() {
  const s = document.getElementById("adminSeconds");
  const b = document.getElementById("adminBasePoints");
  const p = document.getElementById("adminBonusPerSec");
  const m = document.getElementById("adminMaxBonus");
  const r = document.getElementById("adminPassRatio");
  if (s) s.value = runtimeConfig.questionSeconds;
  if (b) b.value = runtimeConfig.basePoints;
  if (p) p.value = runtimeConfig.bonusPerSec;
  if (m) m.value = runtimeConfig.maxBonus;
  if (r) r.value = runtimeConfig.passRatio;
}

function renderAdminCustomList() {
  const box = document.getElementById("adminCustomList");
  const countEl = document.getElementById("adminCustomCount");
  if (countEl) countEl.textContent = String(customRiddles.length);
  if (!box) return;

  box.innerHTML = "";
  customRiddles.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "admin-item";
    row.innerHTML = `
      <div><strong>#${idx + 1}</strong> ${item.q} <small>(ចម្លើយ៖ ${item.opts[item.ans]})</small></div>
      <button class="btn-danger" type="button" data-del="${idx}">លុប</button>
    `;
    row.querySelector("[data-del]").addEventListener("click", () => {
      customRiddles.splice(idx, 1);
      saveAdminData();
      mergeCustomRiddlesIntoPool();
      renderAdminCustomList();
    });
    box.appendChild(row);
  });
}

function saveAdminData() {
  try {
    localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(runtimeConfig));
    localStorage.setItem(CUSTOM_RIDDLES_KEY, JSON.stringify(customRiddles));
  } catch (_) {}
}

function loadAdminData() {
  try {
    const cfg = JSON.parse(localStorage.getItem(ADMIN_CONFIG_KEY) || "{}");
    if (typeof cfg.questionSeconds === "number" && cfg.questionSeconds >= 5) runtimeConfig.questionSeconds = cfg.questionSeconds;
    if (typeof cfg.basePoints === "number" && cfg.basePoints >= 1) runtimeConfig.basePoints = cfg.basePoints;
    if (typeof cfg.bonusPerSec === "number" && cfg.bonusPerSec >= 0) runtimeConfig.bonusPerSec = cfg.bonusPerSec;
    if (typeof cfg.maxBonus === "number" && cfg.maxBonus >= 0) runtimeConfig.maxBonus = cfg.maxBonus;
    if (typeof cfg.passRatio === "number" && cfg.passRatio > 0 && cfg.passRatio <= 1) runtimeConfig.passRatio = cfg.passRatio;
  } catch (_) {}

  try {
    const list = JSON.parse(localStorage.getItem(CUSTOM_RIDDLES_KEY) || "[]");
    if (Array.isArray(list)) customRiddles = list;
  } catch (_) {}

  mergeCustomRiddlesIntoPool();
  syncAdminInputs();
  renderAdminCustomList();
}

function openAdminPanel() {
  if (!adminUnlocked) {
    const pin = prompt("បញ្ចូលលេខកូដ Admin:");
    if (pin !== ADMIN_PIN) {
      alert("លេខកូដមិនត្រឹមត្រូវទេ។");
      return;
    }
    adminUnlocked = true;
  }
  syncAdminInputs();
  renderAdminCustomList();
  showScreen("screenAdmin");
}

window.openAdmin = openAdminPanel;

function checkAdminHash() {
  if (window.location.hash === "#admin") {
    openAdminPanel();
  }
}

window.addEventListener("hashchange", checkAdminHash);

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    openAdminPanel();
  }
});

const btnSaveAdminSettings = document.getElementById("btnSaveAdminSettings");
if (btnSaveAdminSettings) {
  btnSaveAdminSettings.addEventListener("click", () => {
    runtimeConfig.questionSeconds = Math.max(5, Number(document.getElementById("adminSeconds").value) || 15);
    runtimeConfig.basePoints = Math.max(1, Number(document.getElementById("adminBasePoints").value) || 10);
    runtimeConfig.bonusPerSec = Math.max(0, Number(document.getElementById("adminBonusPerSec").value) || 0);
    runtimeConfig.maxBonus = Math.max(0, Number(document.getElementById("adminMaxBonus").value) || 0);
    const ratio = Number(document.getElementById("adminPassRatio").value);
    runtimeConfig.passRatio = ratio > 0 && ratio <= 1 ? ratio : 0.6;
    saveAdminData();
    updateTimerPill();
    alert("បានរក្សាទុកការកំណត់ Admin រួចរាល់។");
  });
}

const btnAddRiddle = document.getElementById("btnAddRiddle");
if (btnAddRiddle) {
  btnAddRiddle.addEventListener("click", () => {
    const q = document.getElementById("admQ").value.trim();
    const opts = [
      document.getElementById("admOpt0").value.trim(),
      document.getElementById("admOpt1").value.trim(),
      document.getElementById("admOpt2").value.trim(),
      document.getElementById("admOpt3").value.trim()
    ];
    const ans = Number(document.getElementById("admAns").value);
    const tag = document.getElementById("admTag").value.trim() || "ទូទៅ";
    const hint = document.getElementById("admHint").value.trim() || "គិតបន្ថែមទៀត។";

    if (!q || opts.some((o) => !o)) {
      alert("សូមបំពេញសំណួរ និងជម្រើសទាំង ៤។");
      return;
    }

    customRiddles.push({ q, opts, ans, tag, hint });
    saveAdminData();
    mergeCustomRiddlesIntoPool();
    renderAdminCustomList();

    ["admQ", "admOpt0", "admOpt1", "admOpt2", "admOpt3", "admTag", "admHint"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    alert("បានបន្ថែមសំណួរថ្មីរួចរាល់។");
  });
}

const btnExportRiddles = document.getElementById("btnExportRiddles");
if (btnExportRiddles) {
  btnExportRiddles.addEventListener("click", () => {
    const box = document.getElementById("adminJsonBox");
    if (box) box.value = JSON.stringify(customRiddles, null, 2);
  });
}

const btnImportRiddles = document.getElementById("btnImportRiddles");
if (btnImportRiddles) {
  btnImportRiddles.addEventListener("click", () => {
    const box = document.getElementById("adminJsonBox");
    if (!box) return;
    try {
      const parsed = JSON.parse(box.value);
      if (!Array.isArray(parsed)) throw new Error("Not array");
      customRiddles = parsed.filter(
        (item) => item && typeof item.q === "string" && Array.isArray(item.opts) && item.opts.length >= 2
      );
      saveAdminData();
      mergeCustomRiddlesIntoPool();
      renderAdminCustomList();
      alert("បាន Import JSON រួចរាល់។");
    } catch (_) {
      alert("ទម្រង់ JSON មិនត្រឹមត្រូវទេ។");
    }
  });
}

loadAdminData();
loadProgress();
loadExtraRiddles();
checkAdminHash();
function checkAdminHash() {
  const h = window.location.hash.toLowerCase();
  const full = window.location.href.toLowerCase();
  if (h === "#admin" || full.endsWith("//admin") || full.includes("?admin")) {
    openAdminPanel();
  }
}
