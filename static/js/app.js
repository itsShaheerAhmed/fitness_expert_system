/**
 * app.js
 * ══════
 * Central application state and core flow.
 * Load order in index.html:
 *   sidebar.js → questions.js → results.js → bmi_calculator.js
 *   → progress_tracker.js → chatbot.js → app.js
 */

// ─────────────────────────────────────────────────────────
//  Shared application state
// ─────────────────────────────────────────────────────────

const state = {
  step:     0,
  answers:  {},
  dayIndex: 0,
  lastData: null,
};

// ─────────────────────────────────────────────────────────
//  Nav helper — clears all active-nav states
// ─────────────────────────────────────────────────────────

function clearNavActive() {
  document.querySelectorAll(".about-btn").forEach(b => b.classList.remove("active-nav"));
}

function setNav(id) {
  clearNavActive();
  const el = document.getElementById(id);
  if (el) el.classList.add("active-nav");
}

// ─────────────────────────────────────────────────────────
//  Show Home landing page (shown on boot)
// ─────────────────────────────────────────────────────────

function showHome() {
  setNav("homeBtn");
  document.getElementById("mainArea").innerHTML = `
    <div class="home-screen">

      <!-- ── HERO ── -->
      <div class="home-hero">
        <div class="home-hero-left">
          <div class="home-hero-eyebrow">🏆 Rule-Based Expert System</div>
          <div class="home-hero-title">Your personal<br><span>fitness &amp; diet</span><br>expert system.</div>
          <div class="home-hero-sub">
            Answer 5 quick questions and get a complete personalised
            workout plan, daily muscle breakdown, and diet recommendation —
            powered by 36+ intelligent IF–THEN rules.
          </div>
          <div class="home-hero-actions">
            <button class="home-start-btn" onclick="startAssessment()">Start my goal →</button>
            <button class="home-learn-btn" onclick="if(!chatOpen)toggleChat(); quickAsk('I need expert fitness advice, can you help me?')">Speak to an expert</button>
          </div>
          <div class="home-trust-row">
            <span class="home-trust-pill">✓ No sign-up needed</span>
            <span class="home-trust-pill">✓ Free forever</span>
            <span class="home-trust-pill">✓ Takes 1 minute</span>
          </div>
        </div>
        <div class="home-hero-right">
          <div class="home-hero-img-wrap">
            <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=420&q=80&fit=crop" alt="Fitness" class="home-hero-img"/>
            <div class="home-hero-img-badge">
              <span class="badge-num">36+</span>
              <span class="badge-txt">Expert Rules</span>
            </div>
          </div>
        </div>
      </div>

      <div class="home-body">

        <!-- ── GOALS ── -->
        <div class="home-section-title">What's your goal?</div>
        <div class="home-section-sub">Pick your goal — we'll skip straight to question 2 for you.</div>

        <div class="home-goals-grid">
          <div class="home-goal-card" onclick="setGoalAndStart('weight_loss')">
            <div class="goal-img-wrap">
              <img src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&q=80&fit=crop" alt="Weight Loss" class="goal-img"/>
              <div class="goal-overlay"></div>
            </div>
            <div class="goal-content">
              <div class="goal-icon">🔥</div>
              <div class="goal-title">Weight Loss</div>
              <div class="goal-desc">Burn fat with cardio and HIIT plans tailored to your level</div>
              <div class="goal-cta">Get my plan →</div>
            </div>
          </div>
          <div class="home-goal-card" onclick="setGoalAndStart('muscle_gain')">
            <div class="goal-img-wrap">
              <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80&fit=crop" alt="Muscle Gain" class="goal-img"/>
              <div class="goal-overlay"></div>
            </div>
            <div class="goal-content">
              <div class="goal-icon">💪</div>
              <div class="goal-title">Muscle Gain</div>
              <div class="goal-desc">Build strength with progressive overload and hypertrophy splits</div>
              <div class="goal-cta">Get my plan →</div>
            </div>
          </div>
          <div class="home-goal-card" onclick="setGoalAndStart('maintain')">
            <div class="goal-img-wrap">
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80&fit=crop" alt="Maintain" class="goal-img"/>
              <div class="goal-overlay"></div>
            </div>
            <div class="goal-content">
              <div class="goal-icon">⚖️</div>
              <div class="goal-title">Maintain Fitness</div>
              <div class="goal-desc">Stay fit and healthy with balanced training and nutrition</div>
              <div class="goal-cta">Get my plan →</div>
            </div>
          </div>
        </div>

        <!-- ── FEATURES ── -->
        <div class="home-section-title" style="margin-top:36px;">Everything you need</div>
        <div class="home-section-sub">One system, all the tools.</div>

        <div class="home-features-cards">
          <div class="home-feat-card">
            <div class="hfc-img-wrap">
              <img src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=360&q=80&fit=crop" alt="Workout" class="hfc-img"/>
            </div>
            <div class="hfc-body">
              <div class="hfc-icon">📅</div>
              <div class="hfc-title">Day-by-Day Workout Splits</div>
              <div class="hfc-desc">Every training day is completely different — Push, Pull, Legs, Cardio — with exercise tables and muscle group tags.</div>
            </div>
          </div>
          <div class="home-feat-card">
            <div class="hfc-img-wrap">
              <img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=360&q=80&fit=crop" alt="Diet" class="hfc-img"/>
            </div>
            <div class="hfc-body">
              <div class="hfc-icon">🥗</div>
              <div class="hfc-title">Food Macros</div>
              <div class="hfc-desc">Foods matched to your goal with macro pie charts showing protein, carbs, and fat split.</div>
            </div>
          </div>
          <div class="home-feat-card">
            <div class="hfc-img-wrap">
              <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=360&q=80&fit=crop" alt="Muscle" class="hfc-img"/>
            </div>
            <div class="hfc-body">
              <div class="hfc-icon">💪</div>
              <div class="hfc-title">Muscle Body Diagram</div>
              <div class="hfc-desc">An SVG body diagram highlights in green exactly which muscles you train on each day of your plan.</div>
            </div>
          </div>
        </div>

        <!-- ── STATS BANNER ── -->
        <div class="home-stats-banner">
          <div class="hsb-item"><div class="hsb-num">36+</div><div class="hsb-label">IF–THEN Rules</div></div>
          <div class="hsb-div"></div>
          <div class="hsb-item"><div class="hsb-num">5</div><div class="hsb-label">User Inputs</div></div>
          <div class="hsb-div"></div>
          <div class="hsb-item"><div class="hsb-num">27+</div><div class="hsb-label">Workout Plans</div></div>
          <div class="hsb-div"></div>
          <div class="hsb-item"><div class="hsb-num">9</div><div class="hsb-label">Diet Plans</div></div>
          <div class="hsb-div"></div>
          <div class="hsb-item"><div class="hsb-num">100%</div><div class="hsb-label">Rule-Based AI</div></div>
        </div>

        <!-- ── CTA ── -->
        <div class="home-cta">
          <div>
            <div class="home-cta-text">Ready to get your personalised plan?</div>
            <div class="home-cta-sub">Answer 5 questions · Takes less than 1 minute · Free forever</div>
          </div>
          <button class="home-start-btn" onclick="startAssessment()">Start my goal →</button>
        </div>

      </div>
    </div>`;
}

function startAssessment() {
  if (state.lastData) {
    showPlanChoiceModal();
  } else {
    clearNavActive();
    renderQuestion();
  }
}

/** Modal: continue previous plan or start fresh */
function showPlanChoiceModal() {
  // Remove any existing modal
  const existing = document.getElementById("planChoiceModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "planChoiceModal";
  modal.style.cssText = `
    position:fixed; inset:0; background:rgba(0,0,0,.55);
    display:flex; align-items:center; justify-content:center;
    z-index:4000; padding:20px;
  `;
  modal.innerHTML = `
    <div style="
      background:var(--card); border:1px solid var(--border);
      border-radius:20px; padding:32px 28px; max-width:400px; width:100%;
      box-shadow:0 20px 60px rgba(0,0,0,.3); text-align:center;
    ">
      <div style="font-size:36px; margin-bottom:14px;">📋</div>
      <div style="font-size:18px; font-weight:800; color:var(--ink); margin-bottom:8px;">
        You have an existing plan
      </div>
      <div style="font-size:13px; color:var(--muted); margin-bottom:24px; line-height:1.6;">
        Would you like to view your current plan, or start fresh with new answers?
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        <button onclick="closePlanChoiceModal(); renderResults(state.lastData);" style="
          background:var(--sage); color:#fff; border:none;
          border-radius:12px; padding:13px 20px; font-size:14px;
          font-weight:700; cursor:pointer; font-family:inherit; transition:all .15s;
        ">📋 View my current plan</button>
        <button onclick="closePlanChoiceModal(); doStartFresh();" style="
          background:transparent; color:var(--ink);
          border:1px solid var(--border); border-radius:12px;
          padding:13px 20px; font-size:14px; font-weight:600;
          cursor:pointer; font-family:inherit; transition:all .15s;
        ">↺ Start fresh (new plan)</button>
        <button onclick="closePlanChoiceModal();" style="
          background:transparent; color:var(--muted);
          border:none; padding:8px; font-size:13px;
          cursor:pointer; font-family:inherit;
        ">Cancel</button>
      </div>
    </div>`;

  // Close on backdrop click
  modal.addEventListener("click", e => { if (e.target === modal) closePlanChoiceModal(); });
  document.body.appendChild(modal);
}

function closePlanChoiceModal() {
  const modal = document.getElementById("planChoiceModal");
  if (modal) modal.remove();
}

function doStartFresh() {
  state.step     = 0;
  state.dayIndex = 0;
  state.lastData = null;
  Object.keys(state.answers).forEach(k => delete state.answers[k]);
  updateSidebar();
  clearNavActive();
  renderQuestion();
}

/** Called from sidebar "New plan" button */
function confirmNewPlan() {
  showPlanChoiceModal();
}

function setGoalAndStart(goal) {
  state.answers.goal = goal;
  state.step = 1;
  clearNavActive();
  renderQuestion();
}

// ─────────────────────────────────────────────────────────
//  Show About page
// ─────────────────────────────────────────────────────────

function showAbout() {
  setNav("aboutBtn");

  document.getElementById("mainArea").innerHTML = `
    <div class="about-screen">

      <!-- Hero -->
      <div class="about-hero">
        <div class="about-hero-tag">🎓 University Expert System Project</div>
        <div class="about-hero-title">FitExpert — Fitness &amp; Diet<br>Expert System</div>
        <div class="about-hero-sub">
          A rule-based expert system that generates fully personalised workout plans
          and diet recommendations using IF–THEN logic — no machine learning, just pure expert reasoning.
          Built with Python &amp; Flask for a university AI module.
        </div>
        <button class="about-hero-btn" onclick="restart()">Start My Assessment →</button>
      </div>

      <!-- Stats -->
      <div class="about-stats">
        <div class="stat-card"><div class="stat-num" style="color:var(--sage);">36+</div><div class="stat-label">IF–THEN Rules</div></div>
        <div class="stat-card"><div class="stat-num" style="color:#f59e0b;">27+</div><div class="stat-label">Workout Plans</div></div>
        <div class="stat-card"><div class="stat-num" style="color:#3b82f6;">9</div><div class="stat-label">Diet Plans</div></div>
        <div class="stat-card"><div class="stat-num" style="color:#8b5cf6;">5</div><div class="stat-label">User Inputs</div></div>
      </div>

      <!-- Features -->
      <div class="section-lbl" style="margin-bottom:12px; margin-top:4px;">Key features</div>
      <div class="features-grid">
        <div class="feature-card"><div class="feature-icon">🧠</div><div><div class="feature-title">Rule-Based Inference Engine</div><div class="feature-desc">Python forward chaining evaluates all 36+ IF–THEN rules and fires the best matching plan for your exact profile. No ML, no black box.</div></div></div>
        <div class="feature-card"><div class="feature-icon">📅</div><div><div class="feature-title">Day-by-Day Workout Splits</div><div class="feature-desc">Every training day is unique — Push, Pull, Legs, Cardio, Full Body — with exercise tables, sets, reps, and muscle group tags.</div></div></div>
        <div class="feature-card"><div class="feature-icon">💪</div><div><div class="feature-title">SVG Muscle Body Diagram</div><div class="feature-desc">An interactive body map highlights in green exactly which muscle groups you're targeting on each day of your plan.</div></div></div>
        <div class="feature-card"><div class="feature-icon">🥗</div><div><div class="feature-title">Diet &amp; Macro Plans</div><div class="feature-desc">Diet matched to your goal with a visual macro pie chart showing your exact protein, carbs, and fat split for the day.</div></div></div>
        <div class="feature-card"><div class="feature-icon">⚖️</div><div><div class="feature-title">BMI &amp; Calorie Calculator</div><div class="feature-desc">Calculate your BMI, TDEE (Total Daily Energy Expenditure), and calorie targets for weight loss, maintenance, or muscle gain.</div></div></div>
        <div class="feature-card"><div class="feature-icon">📊</div><div><div class="feature-title">Progress Tracker &amp; Streak</div><div class="feature-desc">Log each workout day individually, track your consistency streak, edit past entries, and see a 30-day heatmap of your activity.</div></div></div>
        <div class="feature-card"><div class="feature-icon">🤖</div><div><div class="feature-title">AI-Powered FitBot</div><div class="feature-desc">FitBot is powered by OpenRouter AI (free tier) and is strictly limited to fitness, nutrition, and food questions. Ask it anything health-related.</div></div></div>
        <div class="feature-card"><div class="feature-icon">🏠</div><div><div class="feature-title">Home &amp; Gym Plans</div><div class="feature-desc">Separate rule branches for home training (no equipment) and full gym access — so your plan always fits your reality.</div></div></div>
        <div class="feature-card"><div class="feature-icon">🍎</div><div><div class="feature-title">Food Macro Database</div><div class="feature-desc">Browse 100+ foods with full macro breakdowns. Filter by protein, carbs, or fats to build a diet that supports your goal.</div></div></div>
        <div class="feature-card"><div class="feature-icon">💾</div><div><div class="feature-title">Save &amp; Load Plans</div><div class="feature-desc">Save any generated plan to localStorage and reload it later — no account or server needed. Your data stays on your device.</div></div></div>
      </div>

      <!-- How it works -->
      <div class="how-it-works">
        <div class="hiw-title">How the Expert System Works</div>
        <div class="hiw-steps">
          <div class="hiw-step"><div class="hiw-num">1</div><div><div class="hiw-step-title">You answer 5 quick questions</div><div class="hiw-step-desc">Goal, fitness level, time available, workout location, and diet preference are collected as input facts in the working memory.</div></div></div>
          <div class="hiw-step"><div class="hiw-num">2</div><div><div class="hiw-step-title">The inference engine fires</div><div class="hiw-step-desc">Python forward chaining evaluates every rule's conditions against your facts using <code>match_conditions()</code> — no ML involved.</div></div></div>
          <div class="hiw-step"><div class="hiw-num">3</div><div><div class="hiw-step-title">Best matching rule selected</div><div class="hiw-step-desc">The rule with ALL conditions matching is fired. Specificity is prioritised — the most tailored plan for your exact profile wins.</div></div></div>
          <div class="hiw-step"><div class="hiw-num">4</div><div><div class="hiw-step-title">Plan rendered with visuals</div><div class="hiw-step-desc">Your full weekly split, SVG muscle diagram, diet plan, and macro pie chart are displayed instantly — zero page reloads.</div></div></div>
        </div>
      </div>

      <!-- Architecture note -->
      <div class="tracker-card" style="margin-bottom:24px; padding:20px 24px;">
        <div class="section-lbl" style="margin-bottom:10px;">📐 System Architecture</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px;">
          <div style="font-size:13px; color:var(--ink);">
            <div style="font-weight:700; margin-bottom:4px; color:var(--sage);">knowledge_base.py</div>
            All 36+ IF–THEN rules defined as Python dicts with conditions &amp; conclusions.
          </div>
          <div style="font-size:13px; color:var(--ink);">
            <div style="font-weight:700; margin-bottom:4px; color:var(--sage);">inference_engine.py</div>
            Forward chaining logic that matches facts against rules and fires the best one.
          </div>
          <div style="font-size:13px; color:var(--ink);">
            <div style="font-weight:700; margin-bottom:4px; color:var(--sage);">routes.py</div>
            Flask endpoints: <code>/recommend</code> runs the engine, <code>/chat</code> calls OpenRouter AI.
          </div>
          <div style="font-size:13px; color:var(--ink);">
            <div style="font-weight:700; margin-bottom:4px; color:var(--sage);">static/js/</div>
            Modular JS files — one per feature. No frameworks, just vanilla JS + localStorage.
          </div>
        </div>
      </div>

      <!-- Tech stack -->
      <div class="tech-stack">
        <div class="tech-title">Built with</div>
        <div class="tech-chips">
          <span class="tech-chip">Python 3.11</span>
          <span class="tech-chip">Flask 3</span>
          <span class="tech-chip">Rule-Based AI</span>
          <span class="tech-chip">Forward Chaining</span>
          <span class="tech-chip">OpenRouter API</span>
          <span class="tech-chip">HTML5</span>
          <span class="tech-chip">CSS3</span>
          <span class="tech-chip">Vanilla JavaScript</span>
          <span class="tech-chip">SVG Diagrams</span>
          <span class="tech-chip">localStorage</span>
          <span class="tech-chip">python-dotenv</span>
        </div>
      </div>

    </div>`;
}


// ─────────────────────────────────────────────────────────
//  Submit answers → Flask → inference engine
// ─────────────────────────────────────────────────────────

function submitAnswers() {
  clearNavActive();
  document.getElementById("mainArea").innerHTML = `
    <div class="loading-screen">
      <div class="spinner"></div>
      <p>Python inference engine running…</p>
    </div>`;

  fetch("/recommend", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(state.answers),
  })
    .then(r => r.json())
    .then(data => {
      state.dayIndex = 0;
      state.lastData = data;
      renderResults(data);
      appendMessage(
        "Your plan is ready! 🎉 Click the day tabs to see each workout. The muscle diagram shows which muscles you train today. Ask me anything!",
        "bot"
      );
    })
    .catch(() => {
      document.getElementById("mainArea").innerHTML = `
        <div class="q-screen">
          <div class="q-eyebrow" style="color:#c0392b;">Connection error</div>
          <div class="q-heading" style="font-size:20px;">Could not reach the server</div>
          <p style="color:var(--muted);font-size:14px;margin-bottom:20px;">
            Make sure <strong>app.py</strong> is running and try again.
          </p>
          <button class="btn-next" onclick="restart()">← Start over</button>
        </div>`;
    });
}


// ─────────────────────────────────────────────────────────
//  Reset everything back to the start
// ─────────────────────────────────────────────────────────

function restart() {
  doStartFresh();
  showHome();
}

// ─────────────────────────────────────────────────────────
//  Mobile nav helpers
// ─────────────────────────────────────────────────────────

function openMobileNav() {
  document.getElementById("mobileNav").classList.add("open");
  document.getElementById("mobileOverlay").classList.add("open");
}

function closeMobileNav() {
  document.getElementById("mobileNav").classList.remove("open");
  document.getElementById("mobileOverlay").classList.remove("open");
}


// ─────────────────────────────────────────────────────────
//  Boot — show home landing page on load
// ─────────────────────────────────────────────────────────

showHome();
// ─────────────────────────────────────────────────────────
//  Server health polling — updates status dot every 5s
// ─────────────────────────────────────────────────────────

(function startHealthCheck() {
  const statusEl = document.getElementById("serverStatus");
  const dotEl    = document.getElementById("statusDot");
  const textEl   = document.getElementById("statusText");

  function setOnline() {
    if (!dotEl || !textEl || !statusEl) return;
    dotEl.classList.remove("offline");
    statusEl.classList.remove("offline");
    textEl.textContent = "System online";
  }

  function setOffline() {
    if (!dotEl || !textEl || !statusEl) return;
    dotEl.classList.add("offline");
    statusEl.classList.add("offline");
    textEl.textContent = "Server offline";
  }

  async function checkHealth() {
    try {
      const res = await fetch("/ping", { method: "GET", cache: "no-store" });
      if (res.ok) { setOnline(); } else { setOffline(); }
    } catch {
      setOffline();
    }
  }

  // Run immediately, then every 5 seconds
  checkHealth();
  setInterval(checkHealth, 5000);
})();