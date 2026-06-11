/**
 * questions.js
 * ════════════
 * Defines the 5 questions shown to the user step by step,
 * and handles rendering the question UI.
 */

// ─────────────────────────────────────────────────────────
//  Question definitions
// ─────────────────────────────────────────────────────────

const QUESTIONS = [
  {
    id: "goal",
    text: "What is your primary fitness goal?",
    cols: "c3",
    opts: [
      { val: "weight_loss",  icon: "🔥", label: "Weight loss",      desc: "Burn fat & slim down" },
      { val: "muscle_gain",  icon: "💪", label: "Muscle gain",      desc: "Build strength & size" },
      { val: "maintain",     icon: "⚖️", label: "Maintain fitness", desc: "Stay fit & healthy" },
    ],
  },
  {
    id: "level",
    text: "What is your current fitness level?",
    cols: "c3",
    opts: [
      { val: "beginner",     icon: "🌱", label: "Beginner",     desc: "Little or no regular exercise" },
      { val: "intermediate", icon: "🔥", label: "Intermediate", desc: "Exercise 2–3× per week" },
      { val: "advanced",     icon: "⚡", label: "Advanced",     desc: "Train 4+ times per week" },
    ],
  },
  {
    id: "time",
    text: "How much time can you spend per workout?",
    cols: "c3",
    opts: [
      { val: "short",  icon: "⏱️", label: "< 30 minutes",  desc: "Quick, focused sessions" },
      { val: "medium", icon: "🕐", label: "30–60 minutes", desc: "Standard workout length" },
      { val: "long",   icon: "🕑", label: "> 60 minutes",  desc: "Extended training" },
    ],
  },
  {
    id: "location",
    text: "Where will you be working out?",
    cols: "c2",
    opts: [
      { val: "home", icon: "🏠", label: "At home",     desc: "Minimal or no equipment" },
      { val: "gym",  icon: "🏋️", label: "At the gym", desc: "Full equipment available" },
    ],
  },
  {
    id: "diet",
    text: "Do you have a dietary preference?",
    cols: "c3",
    opts: [
      { val: "none",         icon: "🍽️", label: "No preference", desc: "Balanced, flexible eating" },
      { val: "high_protein", icon: "🥩",  label: "High protein",  desc: "Protein-focused meals" },
      { val: "low_calorie",  icon: "🥗",  label: "Low calorie",   desc: "Calorie-controlled eating" },
    ],
  },
];

const STEP_LABELS = ["Goal", "Level", "Time", "Location", "Diet"];


// ─────────────────────────────────────────────────────────
//  Render a single question screen
// ─────────────────────────────────────────────────────────

function renderQuestion() {
  updateSidebar();
  const q = QUESTIONS[state.step];

  const opts = q.opts.map(o => `
    <button class="opt${state.answers[q.id] === o.val ? ' sel' : ''}"
            onclick="pickAnswer('${o.val}')">
      <span class="opt-icon">${o.icon}</span>
      <span>
        <span class="opt-label">${o.label}</span>
        <span class="opt-desc">${o.desc}</span>
      </span>
    </button>`).join("");

  document.getElementById("mainArea").innerHTML = `
    <div class="q-screen">
      <div class="q-eyebrow">Step ${state.step + 1} of ${QUESTIONS.length}</div>
      <div class="q-heading">${q.text}</div>
      <div class="opts-grid ${q.cols}">${opts}</div>
      <div class="q-nav">
        ${state.step > 0
          ? `<button class="btn-back" onclick="goBack()">← Back</button>`
          : `<span></span>`}
        <button class="btn-next" onclick="goNext()"
                ${state.answers[q.id] ? "" : "disabled"}>
          ${state.step === QUESTIONS.length - 1 ? "Get my plan →" : "Continue →"}
        </button>
      </div>
    </div>`;
}


// ─────────────────────────────────────────────────────────
//  Answer selection
// ─────────────────────────────────────────────────────────

function pickAnswer(val) {
  state.answers[QUESTIONS[state.step].id] = val;
  updateSidebar();
  renderQuestion();
}

function goNext() {
  if (!state.answers[QUESTIONS[state.step].id]) return;
  if (state.step < QUESTIONS.length - 1) {
    state.step++;
    renderQuestion();
  } else {
    submitAnswers();
  }
}

function goBack() {
  if (state.step > 0) {
    state.step--;
    renderQuestion();
  }
}