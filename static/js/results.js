/**
 * results.js
 * ══════════
 * Handles rendering the full results screen after the
 * Python inference engine returns its recommendation.
 * Includes muscle diagram SVG and macro pie chart.
 */

const DAYS_OF_WEEK  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const INT_ICON      = { LOW: "🟢", MEDIUM: "🟡", HIGH: "🔴" };
const INT_TEXT      = { LOW: "Low intensity", MEDIUM: "Medium intensity", HIGH: "High intensity" };

// Maps muscle group names to SVG body part IDs
const MUSCLE_MAP = {
  "Chest":             ["chest-l","chest-r"],
  "Pectorals":         ["chest-l","chest-r"],
  "Back":              ["back-upper","back-lower"],
  "Lats":              ["lats-l","lats-r"],
  "Mid-Back":          ["back-upper"],
  "Rhomboids":         ["back-upper"],
  "Traps":             ["traps"],
  "Shoulders":         ["shoulder-l","shoulder-r"],
  "Deltoids":          ["shoulder-l","shoulder-r"],
  "Anterior Deltoids": ["shoulder-l","shoulder-r"],
  "Medial Deltoids":   ["shoulder-l","shoulder-r"],
  "All Deltoid Heads": ["shoulder-l","shoulder-r"],
  "Rear Deltoids":     ["shoulder-l","shoulder-r"],
  "Biceps":            ["bicep-l","bicep-r"],
  "Triceps":           ["tricep-l","tricep-r"],
  "Core":              ["core"],
  "Abs":               ["core"],
  "Obliques":          ["core"],
  "Quads":             ["quad-l","quad-r"],
  "Hamstrings":        ["hamstring-l","hamstring-r"],
  "Glutes":            ["glute-l","glute-r"],
  "Calves":            ["calf-l","calf-r"],
  "Full Body":         ["chest-l","chest-r","back-upper","shoulder-l","shoulder-r","core","quad-l","quad-r"],
  "Cardiovascular":    ["core"],
  "Legs":              ["quad-l","quad-r","hamstring-l","hamstring-r"],
};

/**
 * Returns which weekday indices (0=Mon … 6=Sun) should be
 * marked as training days based on sessions_per_week.
 */
function getActiveDays(sessions) {
  const map = { 3: [0,2,4], 4: [0,1,3,4], 5: [0,1,2,3,4] };
  return map[sessions] || [0, 2, 4];
}

/**
 * Builds the muscle body SVG diagram with highlighted muscles.
 */
function buildMuscleDiagram(muscleGroups) {
  // Collect all SVG IDs to highlight
  const toHighlight = new Set();
  muscleGroups.forEach(mg => {
    (MUSCLE_MAP[mg] || []).forEach(id => toHighlight.add(id));
  });

  // Helper: fill color based on whether highlighted
  const f = id => toHighlight.has(id) ? "#2d7d5e" : "#e2ddd5";
  const fo = id => toHighlight.has(id) ? "0.9" : "0.4";

  return `
    <svg viewBox="0 0 160 280" xmlns="http://www.w3.org/2000/svg" class="muscle-svg">
      <!-- HEAD -->
      <ellipse cx="80" cy="22" rx="16" ry="18" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1.5"/>

      <!-- NECK -->
      <rect x="74" y="36" width="12" height="10" rx="4" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1"/>

      <!-- TRAPS -->
      <ellipse id="traps" cx="80" cy="50" rx="22" ry="8" fill="${f("traps")}" opacity="${fo("traps")}" stroke="white" stroke-width="0.5"/>

      <!-- SHOULDERS -->
      <ellipse id="shoulder-l" cx="50" cy="58" rx="13" ry="11" fill="${f("shoulder-l")}" opacity="${fo("shoulder-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="shoulder-r" cx="110" cy="58" rx="13" ry="11" fill="${f("shoulder-r")}" opacity="${fo("shoulder-r")}" stroke="white" stroke-width="0.5"/>

      <!-- CHEST -->
      <ellipse id="chest-l" cx="68" cy="72" rx="16" ry="14" fill="${f("chest-l")}" opacity="${fo("chest-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="chest-r" cx="92" cy="72" rx="16" ry="14" fill="${f("chest-r")}" opacity="${fo("chest-r")}" stroke="white" stroke-width="0.5"/>

      <!-- BICEPS -->
      <ellipse id="bicep-l" cx="43" cy="82" rx="8" ry="16" fill="${f("bicep-l")}" opacity="${fo("bicep-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="bicep-r" cx="117" cy="82" rx="8" ry="16" fill="${f("bicep-r")}" opacity="${fo("bicep-r")}" stroke="white" stroke-width="0.5"/>

      <!-- BACK UPPER (shown as overlay) -->
      <ellipse id="back-upper" cx="80" cy="68" rx="18" ry="14" fill="${f("back-upper")}" opacity="${fo("back-upper")}" stroke="white" stroke-width="0.5"/>

      <!-- LATS -->
      <ellipse id="lats-l" cx="57" cy="90" rx="10" ry="18" fill="${f("lats-l")}" opacity="${fo("lats-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="lats-r" cx="103" cy="90" rx="10" ry="18" fill="${f("lats-r")}" opacity="${fo("lats-r")}" stroke="white" stroke-width="0.5"/>

      <!-- TRICEPS -->
      <ellipse id="tricep-l" cx="36" cy="95" rx="7" ry="14" fill="${f("tricep-l")}" opacity="${fo("tricep-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="tricep-r" cx="124" cy="95" rx="7" ry="14" fill="${f("tricep-r")}" opacity="${fo("tricep-r")}" stroke="white" stroke-width="0.5"/>

      <!-- CORE / ABS -->
      <rect id="core" x="66" y="88" width="28" height="36" rx="8" fill="${f("core")}" opacity="${fo("core")}" stroke="white" stroke-width="0.5"/>
      <!-- Abs lines -->
      <line x1="80" y1="92" x2="80" y2="120" stroke="white" stroke-width="0.8" opacity="0.6"/>
      <line x1="68" y1="100" x2="92" y2="100" stroke="white" stroke-width="0.8" opacity="0.6"/>
      <line x1="68" y1="110" x2="92" y2="110" stroke="white" stroke-width="0.8" opacity="0.6"/>

      <!-- FOREARMS -->
      <ellipse cx="32" cy="115" rx="6" ry="14" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1"/>
      <ellipse cx="128" cy="115" rx="6" ry="14" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1"/>

      <!-- HANDS -->
      <ellipse cx="30" cy="132" rx="7" ry="5" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1"/>
      <ellipse cx="130" cy="132" rx="7" ry="5" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1"/>

      <!-- GLUTES -->
      <ellipse id="glute-l" cx="70" cy="136" rx="16" ry="14" fill="${f("glute-l")}" opacity="${fo("glute-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="glute-r" cx="90" cy="136" rx="16" ry="14" fill="${f("glute-r")}" opacity="${fo("glute-r")}" stroke="white" stroke-width="0.5"/>

      <!-- BACK LOWER -->
      <ellipse id="back-lower" cx="80" cy="120" rx="14" ry="10" fill="${f("back-lower")}" opacity="${fo("back-lower")}" stroke="white" stroke-width="0.5"/>

      <!-- QUADS -->
      <ellipse id="quad-l" cx="67" cy="175" rx="14" ry="32" fill="${f("quad-l")}" opacity="${fo("quad-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="quad-r" cx="93" cy="175" rx="14" ry="32" fill="${f("quad-r")}" opacity="${fo("quad-r")}" stroke="white" stroke-width="0.5"/>

      <!-- HAMSTRINGS -->
      <ellipse id="hamstring-l" cx="67" cy="178" rx="11" ry="28" fill="${f("hamstring-l")}" opacity="${fo("hamstring-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="hamstring-r" cx="93" cy="178" rx="11" ry="28" fill="${f("hamstring-r")}" opacity="${fo("hamstring-r")}" stroke="white" stroke-width="0.5"/>

      <!-- KNEES -->
      <ellipse cx="67" cy="210" rx="10" ry="7" fill="#f0ece5" stroke="#c8c0b4" stroke-width="1"/>
      <ellipse cx="93" cy="210" rx="10" ry="7" fill="#f0ece5" stroke="#c8c0b4" stroke-width="1"/>

      <!-- CALVES -->
      <ellipse id="calf-l" cx="67" cy="236" rx="9" ry="22" fill="${f("calf-l")}" opacity="${fo("calf-l")}" stroke="white" stroke-width="0.5"/>
      <ellipse id="calf-r" cx="93" cy="236" rx="9" ry="22" fill="${f("calf-r")}" opacity="${fo("calf-r")}" stroke="white" stroke-width="0.5"/>

      <!-- FEET -->
      <ellipse cx="63" cy="260" rx="11" ry="5" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1"/>
      <ellipse cx="97" cy="260" rx="11" ry="5" fill="#f5f2ec" stroke="#c8c0b4" stroke-width="1"/>
    </svg>`;
}

/**
 * Builds a macro pie chart using SVG.
 * protein=green, carbs=amber, fat=blue
 */
function buildMacroPie(goal) {
  // IF-THEN rules for macro ratios based on goal
  let protein, carbs, fat;
  if (goal === "Muscle Gain") {
    protein = 35; carbs = 45; fat = 20;
  } else if (goal === "Weight Loss") {
    protein = 40; carbs = 30; fat = 30;
  } else {
    protein = 30; carbs = 45; fat = 25;
  }

  const macros = [
    { label: "Protein",  pct: protein, color: "#2d7d5e" },
    { label: "Carbs",    pct: carbs,   color: "#c97b2a" },
    { label: "Fats",     pct: fat,     color: "#3b82f6" },
  ];

  // Build SVG pie slices
  const cx = 60, cy = 60, r = 50;
  let startAngle = -90;
  const slices = macros.map(m => {
    const angle   = (m.pct / 100) * 360;
    const endAngle = startAngle + angle;
    const large    = angle > 180 ? 1 : 0;
    const x1 = cx + r * Math.cos((startAngle * Math.PI) / 180);
    const y1 = cy + r * Math.sin((startAngle * Math.PI) / 180);
    const x2 = cx + r * Math.cos((endAngle * Math.PI) / 180);
    const y2 = cy + r * Math.sin((endAngle * Math.PI) / 180);
    const d  = `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`;
    startAngle = endAngle;
    return `<path d="${d}" fill="${m.color}" opacity="0.85"/>`;
  }).join("");

  const legend = macros.map(m => `
    <div class="pie-legend-item">
      <span class="pie-dot" style="background:${m.color}"></span>
      <span class="pie-label">${m.label}</span>
      <span class="pie-pct">${m.pct}%</span>
    </div>`).join("");

  return `
    <div class="macro-pie-wrap">
      <svg viewBox="0 0 120 120" class="macro-pie-svg">
        ${slices}
        <circle cx="${cx}" cy="${cy}" r="28" fill="white"/>
        <text x="${cx}" y="${cy-4}" text-anchor="middle" font-size="8" fill="#7a756c" font-weight="600">MACROS</text>
        <text x="${cx}" y="${cy+8}" text-anchor="middle" font-size="7" fill="#7a756c">${goal}</text>
      </svg>
      <div class="pie-legend">${legend}</div>
    </div>`;
}

/**
 * Main results renderer.
 */
function renderResults(data) {
  clearNavActive();
  updateSidebar();

  const w          = data.workout;
  const d          = data.diet;
  const s          = data.summary;
  const activeDays = getActiveDays(w.sessions_per_week);
  const dayIndex   = state.dayIndex;
  const day        = w.days[dayIndex];

  // Day tabs
  const trainTabs = w.days.map((day, i) => `
    <button class="day-tab${i === dayIndex ? " active" : ""}"
            onclick="switchDay(${i})">
      ${day.day}: ${day.focus}
    </button>`).join("");
  const restTabs = (w.rest_days || []).map(r =>
    `<span class="day-tab rest">😴 ${r}</span>`).join("");

  // Exercise table
  const exRows = day.exercises.map((ex, i) => `
    <tr>
      <td style="width:36px; padding-right:12px;">
        <div class="ex-num">${i + 1}</div>
      </td>
      <td>
        <div class="ex-name">${ex.name}</div>
        <div class="ex-note">${ex.note}</div>
      </td>
      <td style="text-align:center; width:64px;">
        <div class="ex-sets">${ex.sets}<span>sets</span></div>
      </td>
      <td style="text-align:center; width:90px;">
        <div class="ex-reps">${ex.reps}<span>reps / time</span></div>
      </td>
    </tr>`).join("");

  // Muscle chips
  const muscleChips = day.muscle_groups
    .map(mg => `<span class="muscle-chip">${mg}</span>`).join("");

  // Weekly schedule
  const weekGrid = DAYS_OF_WEEK.map((name, i) => {
    const on = activeDays.includes(i);
    return `
      <div class="wday ${on ? "on" : "off"}">
        <div class="wday-name">${name}</div>
        <div class="wday-ico">${on ? "💪" : "😴"}</div>
        <div class="wday-label">${on ? "Train" : "Rest"}</div>
      </div>`;
  }).join("");

  // Food grid
  const foodGrid = d.foods.map(f => `<div class="food-item">${f}</div>`).join("");

  // Hero pills
  const heroPills = [s.goal, s.level, s.location, s.time + "/session", w.sessions_per_week + "×/week"]
    .map(t => `<span class="rh-pill">${t}</span>`).join("");

  // Muscle diagram
  const muscleDiagram = buildMuscleDiagram(day.muscle_groups);

  // Macro pie
  const macroPie = buildMacroPie(s.goal);

  document.getElementById("mainArea").innerHTML = `
    <div class="results-screen">

      <!-- Hero banner -->
      <div class="res-hero">
        <div>
          <div class="rh-tag">Your personalised plan is ready</div>
          <div class="rh-title">${w.name}</div>
          <div class="rh-pills">${heroPills}</div>
        </div>
        <div class="int-pill ${w.intensity}">
          ${INT_ICON[w.intensity]} ${INT_TEXT[w.intensity]}
        </div>
      </div>

      <!-- Day tabs -->
      <div class="day-tabs-wrap">
        <div class="day-tabs-label">Select a training day to view exercises and targeted muscles</div>
        <div class="day-tabs">${trainTabs}${restTabs}</div>
      </div>

      <!-- Daily workout card + muscle diagram side by side -->
      <div class="workout-with-diagram">

        <div class="day-card" style="flex:1;">
          <div class="dc-header">
            <div>
              <div class="dc-focus">${day.day} — ${day.focus}</div>
              <div class="muscle-chips" style="margin-top:8px;">${muscleChips}</div>
            </div>
            <div class="sessions-badge">⚡ ${w.sessions_per_week} sessions / week</div>
          </div>
          <table class="ex-table">
            <thead>
              <tr>
                <th></th>
                <th>Exercise &amp; targeted muscle</th>
                <th style="text-align:center;">Sets</th>
                <th style="text-align:center;">Reps / Time</th>
              </tr>
            </thead>
            <tbody>${exRows}</tbody>
          </table>
        </div>

        <!-- Muscle diagram panel -->
        <div class="diagram-panel">
          <div class="section-lbl" style="margin-bottom:8px; text-align:center;">Muscles worked today</div>
          ${muscleDiagram}
          <div class="diagram-legend">
            <span class="diag-dot active"></span> Active today
            <span class="diag-dot" style="margin-left:10px;"></span> Rest
          </div>
        </div>

      </div>

      <!-- Diet card + macro pie side by side -->
      <div class="diet-with-pie">

        <div class="diet-card" style="flex:1;">
          <div class="dc2-header">
            <div class="section-lbl">Diet recommendation</div>
            <div class="kcal-pill">🔥 ${d.calories}</div>
          </div>
          <div class="dc-focus" style="margin-bottom:12px;">${d.label}</div>
          <div class="food-grid">${foodGrid}</div>
          <div class="diet-tip">💡 ${d.tip}</div>
        </div>

        <!-- Macro pie chart -->
        <div class="diagram-panel">
          <div class="section-lbl" style="margin-bottom:8px; text-align:center;">Macro split</div>
          ${macroPie}
        </div>

      </div>

      <!-- Weekly schedule -->
      <div class="week-card">
        <div class="section-lbl">Suggested weekly schedule — ${w.sessions_per_week} active days</div>
        <div class="week-grid">${weekGrid}</div>
      </div>

      <!-- Actions -->
      <div class="action-row">
        <button class="print-btn" onclick="window.print()">🖨 Print plan</button>
        <button class="print-btn" style="margin-left:8px;" onclick="logCurrentDay()">📅 Log this workout</button>
        <button class="print-btn" style="margin-left:8px; background:var(--sage); color:#fff; border-color:var(--sage);" onclick="saveCurrentPlan()">💾 Save plan</button>
      </div>

    </div>`;
}

/** Called when user clicks a day tab */
function switchDay(index) {
  state.dayIndex = index;
  if (state.lastData) renderResults(state.lastData);
}
/**
 * Logs only the currently viewed workout day (not the whole plan).
 * Passes a descriptive note like "Push Day — Chest & Triceps" to the tracker.
 */
function logCurrentDay() {
  if (!state.lastData) { showTracker(); return; }
  const w   = state.lastData.workout;
  const day = w.days[state.dayIndex];
  if (!day) { showTracker(); return; }

  // Build a short label: "Day 1 — Push (Chest & Triceps)"
  const muscles = (day.muscle_groups || []).slice(0, 2).join(" & ");
  const note = muscles
    ? `${day.day} — ${day.focus} (${muscles})`
    : `${day.day} — ${day.focus}`;

  logWorkout(note, true); // stay on results page
}