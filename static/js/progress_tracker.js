/**
 * progress_tracker.js
 * ═══════════════════
 * Workout progress tracker using localStorage.
 * – Logs only the currently viewed workout day (not the full plan)
 * – Edit log entries inline
 * – Streak recalculates correctly on delete
 * – Logs are kept forever; heatmap shows last 30 days
 */

const STORAGE_KEY = "fitexpert_progress";

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { logs: [], streak: 0, lastDate: null };
  } catch { return { logs: [], streak: 0, lastDate: null }; }
}

function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

function formatDate(str) {
  const d = new Date(str + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/** Recalculates streak from the sorted log dates */
function recalcStreak(progress) {
  if (!progress.logs.length) {
    progress.streak  = 0;
    progress.lastDate = null;
    return;
  }
  const dates = [...new Set(progress.logs.map(l => l.date))].sort();
  progress.lastDate = dates[dates.length - 1];

  let streak = 1;
  for (let i = dates.length - 1; i > 0; i--) {
    const curr = new Date(dates[i]     + "T00:00:00");
    const prev = new Date(dates[i - 1] + "T00:00:00");
    if ((curr - prev) / 86400000 === 1) { streak++; } else { break; }
  }

  const today = todayStr();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = yesterday.toISOString().split("T")[0];

  progress.streak = (progress.lastDate === today || progress.lastDate === yStr) ? streak : 0;
}

/**
 * Log the currently viewed workout day.
 * @param {string} note - e.g. "Day 1 — Push (Chest & Triceps)"
 *
 * Duplicate guard: blocks logging if the most recent entry was within
 * the last 24 hours (timestamp-based), so a late-night workout and a
 * next-morning log are both allowed as long as they are 24 h apart.
 */
function logWorkout(note, stayOnPage = false) {
  const progress = getProgress();
  const now      = Date.now();

  // Check the most recent log's timestamp (stored as ms epoch).
  // Fall back to midnight of its date string for old entries that
  // pre-date the timestamp field.
  if (progress.logs.length) {
    const last = progress.logs[0];
    const lastTs = last.ts || new Date(last.date + "T00:00:00").getTime();
    const hoursSinceLast = (now - lastTs) / 3600000;
    if (hoursSinceLast < 24) {
      const hoursLeft = Math.ceil(24 - hoursSinceLast);
      showToast(
        `Already logged! Next log available in ~${hoursLeft}h 💪`,
        "warn"
      );
      return;
    }
  }

  const today = todayStr();
  progress.logs.unshift({ date: today, note: note || "Workout completed", mood: "💪", ts: now });
  recalcStreak(progress);
  saveProgress(progress);

  if (stayOnPage) {
    showToast("Workout logged! 🎉 Streak: " + progress.streak + "🔥");
  } else {
    showTracker();
  }
}

/** Show a brief toast notification */
function showToast(msg, type = "success") {
  const existing = document.getElementById("fitToast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "fitToast";
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:100px; left:50%; transform:translateX(-50%);
    background:${type === "warn" ? "#f59e0b" : "var(--sage)"};
    color:#fff; padding:12px 24px; border-radius:30px;
    font-size:14px; font-weight:600; font-family:inherit;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    z-index:9999; opacity:0; transition:opacity .25s;
    white-space:nowrap; pointer-events:none;
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.style.opacity = "1");
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/** Delete a log entry and recalculate streak */
function deleteLog(index) {
  if (!confirm("Remove this log entry?")) return;
  const progress = getProgress();
  progress.logs.splice(index, 1);
  recalcStreak(progress);
  saveProgress(progress);
  showTracker();
}

/** Begin editing a log entry inline */
function startEditLog(index) {
  const progress = getProgress();
  const log = progress.logs[index];
  if (!log) return;

  const item = document.querySelector(`[data-log-index="${index}"]`);
  if (!item) return;

  item.innerHTML = `
    <div class="log-date">${formatDate(log.date)}</div>
    <input type="text" class="log-input" id="editInput_${index}"
      value="${log.note.replace(/"/g, '&quot;')}"
      style="flex:1; margin:0 8px;"
      onkeydown="if(event.key==='Enter') saveEditLog(${index}); if(event.key==='Escape') showTracker();">
    <button class="log-save-btn" onclick="saveEditLog(${index})" title="Save">✓</button>
    <button class="log-del" onclick="showTracker()" title="Cancel">✕</button>
  `;
  const input = document.getElementById(`editInput_${index}`);
  if (input) { input.focus(); input.select(); }
}

/** Save an edited log entry */
function saveEditLog(index) {
  const input = document.getElementById(`editInput_${index}`);
  if (!input) return;
  const newNote = input.value.trim();
  if (!newNote) return;
  const progress = getProgress();
  if (progress.logs[index]) {
    progress.logs[index].note = newNote;
    saveProgress(progress);
  }
  showTracker();
}

function clearAll() {
  if (confirm("Clear all progress? This cannot be undone.")) {
    localStorage.removeItem(STORAGE_KEY);
    showTracker();
  }
}

function showTracker() {
  clearNavActive();
  document.getElementById("trackerBtn").classList.add("active-nav");

  const progress    = getProgress();
  const today       = todayStr();
  // "logged recently" = most recent entry was within the last 24 hours
  const loggedToday = (() => {
    if (!progress.logs.length) return false;
    const last   = progress.logs[0];
    const lastTs = last.ts || new Date(last.date + "T00:00:00").getTime();
    return (Date.now() - lastTs) < 86400000; // 24 h in ms
  })();

  // Build last 35 days heatmap (5 weeks × 7 days), padded to start on Monday
  const DOW_LABELS = ["Mo","Tu","We","Th","Fr","Sa","Su"];

  // Collect 35 days ending today, padded so grid starts on a Monday
  const allDays = [];
  // Find the Monday on or before (today - 34 days)
  const startBase = new Date();
  startBase.setDate(startBase.getDate() - 34);
  const dowOffset = (startBase.getDay() + 6) % 7; // 0=Mon
  startBase.setDate(startBase.getDate() - dowOffset);

  for (let i = 0; i < 35; i++) {
    const d = new Date(startBase);
    d.setDate(d.getDate() + i);
    const str     = d.toISOString().split("T")[0];
    const done    = progress.logs.some(l => l.date === str);
    const isToday = str === today;
    const isFuture = str > today;
    allDays.push({ str, done, isToday, isFuture });
  }

  // Build 7 columns (Mon–Sun), each with 5 weeks of cells
  const columns = Array.from({ length: 7 }, (_, col) =>
    allDays.filter((_, i) => i % 7 === col)
  );

  const heatmapHTML = `
    <div style="display:flex; gap:5px; align-items:flex-start;">
      ${columns.map((col, ci) => `
        <div style="display:flex; flex-direction:column; gap:4px; align-items:center;">
          <div class="heat-dow-label">${DOW_LABELS[ci]}</div>
          ${col.map(d => `
            <div class="heat-cell ${d.done ? "heat-done" : ""} ${d.isToday ? "heat-today" : ""} ${d.isFuture ? "heat-future" : ""}"
                 title="${formatDate(d.str)}${d.done ? " ✓" : ""}">
            </div>`).join("")}
        </div>`).join("")}
    </div>`;

  // Build log list with edit + delete buttons
  const logItems = progress.logs.slice(0, 50).map((l, i) => `
    <div class="log-item" data-log-index="${i}">
      <div class="log-date">${formatDate(l.date)}</div>
      <div class="log-note">${l.mood || "💪"} ${l.note}</div>
      <button class="log-edit-btn" onclick="startEditLog(${i})" title="Edit">✏️</button>
      <button class="log-del" onclick="deleteLog(${i})" title="Delete">✕</button>
    </div>`).join("") || `<div class="log-empty">No workouts logged yet. Log your first one above! 🏋️</div>`;

  document.getElementById("mainArea").innerHTML = `
    <div class="about-screen">

      <div class="calc-hero">
        <div class="about-hero-tag">Progress Tracker</div>
        <div class="about-hero-title" style="font-size:26px;">Your Workout Journal</div>
        <div class="about-hero-sub" style="font-size:13px;">
          Log your workouts daily and track your consistency streak.
          Your full history is saved permanently — the heatmap shows the last 30 days.
        </div>
      </div>

      <!-- Stats row -->
      <div class="about-stats" style="margin-bottom:20px;">
        <div class="stat-card">
          <div class="stat-num" style="color:var(--sage);">${progress.logs.length}</div>
          <div class="stat-label">Total workouts</div>
        </div>
        <div class="stat-card">
          <div class="stat-num" style="color:#f59e0b;">${progress.streak || 0}🔥</div>
          <div class="stat-label">Current streak</div>
        </div>
        <div class="stat-card">
          <div class="stat-num" style="color:#3b82f6;">${loggedToday ? "✓" : "—"}</div>
          <div class="stat-label">Logged today</div>
        </div>
      </div>

      <!-- Heatmap -->
      <div class="tracker-card" style="margin-bottom:16px;">
        <div class="section-lbl" style="margin-bottom:12px;">Last 30 days</div>
        ${heatmapHTML}
        <div class="heat-legend">
          <span class="heat-cell"></span> No workout &nbsp;&nbsp;
          <span class="heat-cell heat-done"></span> Completed &nbsp;&nbsp;
          <span class="heat-cell heat-today" style="border:2px solid var(--sage);"></span> Today
        </div>
      </div>

      <!-- Manual log today -->
      ${!loggedToday ? `
      <div class="tracker-card" style="margin-bottom:16px;">
        <div class="section-lbl" style="margin-bottom:10px;">Log today's workout</div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <input type="text" id="workoutNote" placeholder="e.g. Push Day — Chest &amp; Triceps"
            class="log-input" onkeydown="if(event.key==='Enter') logWorkout(document.getElementById('workoutNote').value)">
          <button class="calc-btn" style="width:auto; padding:10px 20px;"
            onclick="logWorkout(document.getElementById('workoutNote').value)">
            ✓ Log workout
          </button>
        </div>
        <div style="font-size:12px; color:var(--muted); margin-top:8px;">
          💡 Tip: Click <strong>"Log this workout"</strong> on your plan page to automatically log the specific day you're viewing.
        </div>
      </div>` : `
      <div class="tracker-card" style="margin-bottom:16px; text-align:center; padding:20px;">
        <div style="font-size:28px; margin-bottom:8px;">🎉</div>
        <div style="font-weight:700; color:var(--sage); margin-bottom:4px;">Today's workout logged!</div>
        <div style="font-size:13px; color:var(--muted);">Great work. Come back tomorrow to keep your streak going.</div>
      </div>`}

      <!-- Log history -->
      <div class="tracker-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <div class="section-lbl">Workout history</div>
          ${progress.logs.length > 0 ? `<button class="log-del" onclick="clearAll()" style="font-size:11px; width:auto; padding:4px 10px; border-radius:6px;">Clear all</button>` : ""}
        </div>
        <div class="log-list">${logItems}</div>
      </div>

    </div>`;
}