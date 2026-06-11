/**
 * sidebar.js
 * ══════════
 * Renders the left sidebar:
 *   - Step navigation with done / active / locked states
 *   - Answer summary pills showing current selections
 *   - View Plan / New Plan buttons when a plan exists
 */

const ANSWER_LABELS = {
  goal:     { weight_loss: "Weight loss", muscle_gain: "Muscle gain", maintain: "Maintain" },
  level:    { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
  time:     { short: "< 30 min", medium: "30–60 min", long: "> 60 min" },
  location: { home: "At home", gym: "At the gym" },
  diet:     { none: "No preference", high_protein: "High protein", low_calorie: "Low calorie" },
};

function updateSidebar() {
  // ── Step navigation ──────────────────────────────────
  const navEl = document.getElementById("stepNav");
  navEl.innerHTML = STEP_LABELS.map((label, i) => {
    const isDone   = i < state.step;
    const isActive = i === state.step;
    const cls      = isDone ? "done" : isActive ? "active" : "locked";
    const numHtml  = isDone
      ? `<span style="font-size:12px;">✓</span>`
      : i + 1;

    return `
      <div class="step-item ${cls}">
        <div class="step-num">${numHtml}</div>
        <span>${label}</span>
      </div>`;
  }).join("");

  // ── Answer pills ─────────────────────────────────────
  const summaryEl = document.getElementById("answerSummary");
  const keys = Object.keys(state.answers);

  if (keys.length === 0) {
    summaryEl.innerHTML = "";
  } else {
    summaryEl.innerHTML = keys.map(k => `
      <div class="ans-pill">
        <span class="ans-key">${k}</span>
        <span class="ans-val">
          ${ANSWER_LABELS[k]?.[state.answers[k]] || state.answers[k]}
        </span>
      </div>`).join("");
  }

  // ── Show / hide plan action buttons ──────────────────
  const planActions = document.getElementById("sidebarPlanActions");
  if (planActions) {
    planActions.style.display = state.lastData ? "flex" : "none";
  }
}