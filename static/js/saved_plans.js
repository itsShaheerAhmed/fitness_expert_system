/**
 * saved_plans.js
 * ══════════════
 * Save workout + diet plans to localStorage.
 * Users can view history, re-open saved plans, and clear all.
 */

const PLANS_KEY = "fitexpert_saved_plans";

function getSavedPlans() {
  try {
    return JSON.parse(localStorage.getItem(PLANS_KEY)) || [];
  } catch { return []; }
}

function savePlansToStorage(plans) {
  localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
}

/** Called from Save Plan button on results page */
function saveCurrentPlan() {
  if (!state.lastData) {
    alert("No plan to save yet. Complete the questionnaire first!");
    return;
  }

  const plans = getSavedPlans();
  const now   = new Date();
  const label = `${state.lastData.summary.goal} · ${state.lastData.summary.level} · ${state.lastData.summary.location}`;

  // Prevent duplicate save within 10 seconds
  const last = plans[0];
  if (last && (now.getTime() - new Date(last.savedAt).getTime()) < 10000 && last.label === label) {
    showToast("This plan was just saved!", "warn");
    return;
  }

  plans.unshift({
    id:      now.getTime(),
    savedAt: now.toISOString(),
    label,
    summary: state.lastData.summary,
    workout: state.lastData.workout,
    diet:    state.lastData.diet,
  });

  // Keep max 20 saved plans
  if (plans.length > 20) plans.pop();
  savePlansToStorage(plans);

  // Visual feedback
  const btn = document.querySelector('[onclick="saveCurrentPlan()"]');
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = "✓ Saved!";
    btn.style.background = "#22c55e";
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = "var(--sage)"; }, 2000);
  }
}

function deletePlan(id) {
  const plans = getSavedPlans().filter(p => p.id !== id);
  savePlansToStorage(plans);
  showSaved();
}

function clearAllPlans() {
  if (confirm("Delete all saved plans? This cannot be undone.")) {
    localStorage.removeItem(PLANS_KEY);
    showSaved();
  }
}

function loadSavedPlan(id) {
  const plan = getSavedPlans().find(p => p.id === id);
  if (!plan) return;
  state.lastData = { summary: plan.summary, workout: plan.workout, diet: plan.diet };
  state.dayIndex = 0;
  // Pre-fill answers from summary
  const goalMap = { "Weight Loss": "weight_loss", "Muscle Gain": "muscle_gain", "Maintain Fitness": "maintain" };
  const lvlMap  = { "Beginner": "beginner", "Intermediate": "intermediate", "Advanced": "advanced" };
  const locMap  = { "Home": "home", "Gym": "gym" };
  state.answers.goal     = goalMap[plan.summary.goal]     || "maintain";
  state.answers.level    = lvlMap[plan.summary.level]     || "beginner";
  state.answers.location = locMap[plan.summary.location]  || "gym";
  clearNavActive();
  renderResults(state.lastData);
}

function formatSavedDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function showSaved() {
  setNav("savedBtn");
  const plans = getSavedPlans();

  const intensityColors = { LOW: "#22c55e", MEDIUM: "#f59e0b", HIGH: "#ef4444" };

  const cardList = plans.length === 0
    ? `<div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <div class="empty-state-title">No saved plans yet</div>
        <div class="empty-state-sub">Complete the questionnaire and click <strong>💾 Save plan</strong> on your results page to store it here.</div>
        <button class="home-start-btn" onclick="startAssessment()" style="font-size:13px;padding:11px 24px;">
          Get my plan →
        </button>
       </div>`
    : plans.map(p => {
        const intensity = p.workout.intensity || "MEDIUM";
        const col = intensityColors[intensity] || "#22c55e";
        return `
          <div class="saved-card">
            <div class="saved-card-left">
              <div class="saved-card-badge" style="background:${col}18; color:${col}; border-color:${col}40;">
                ${intensity}
              </div>
              <div class="saved-card-title">${p.workout.name}</div>
              <div class="saved-card-meta">
                <span>🎯 ${p.summary.goal}</span>
                <span>💪 ${p.summary.level}</span>
                <span>📍 ${p.summary.location}</span>
                <span>⏱ ${p.summary.time}/session</span>
                <span>📅 ${p.workout.sessions_per_week}×/week</span>
              </div>
              <div class="saved-card-diet">🥗 ${p.diet.label}</div>
              <div class="saved-card-date">Saved: ${formatSavedDate(p.savedAt)}</div>
            </div>
            <div class="saved-card-actions">
              <button class="saved-load-btn" onclick="loadSavedPlan(${p.id})">View plan →</button>
              <button class="saved-del-btn"  onclick="deletePlan(${p.id})">✕ Delete</button>
            </div>
          </div>`;
      }).join("");

  document.getElementById("mainArea").innerHTML = `
    <div class="about-screen">

      <div class="calc-hero" style="margin-bottom:24px;">
        <div class="about-hero-tag">History</div>
        <div class="about-hero-title" style="font-size:26px;">Saved Plans</div>
        <div class="about-hero-sub" style="font-size:13px;">
          All your saved workout and diet plans. Click any plan to view it again.
        </div>
      </div>

      ${plans.length > 0 ? `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <div style="font-size:13px;color:var(--muted);">${plans.length} saved plan${plans.length !== 1 ? "s" : ""}</div>
        <button class="log-del" onclick="clearAllPlans()"
          style="width:auto;padding:6px 14px;border-radius:8px;font-size:12px;font-weight:600;">
          🗑 Clear all plans
        </button>
      </div>` : ""}

      <div class="saved-list">${cardList}</div>

    </div>`;
}