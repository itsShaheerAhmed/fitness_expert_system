/**
 * bmi_calculator.js
 * ═════════════════
 * Renders the BMI Calculator and TDEE Calorie Calculator page.
 * Pure rule-based logic — no ML, no API.
 */

// ── BMI Category Rules ───────────────────────────────────
// IF bmi < 18.5 THEN underweight
// IF bmi >= 18.5 AND < 25 THEN normal
// IF bmi >= 25 AND < 30 THEN overweight
// IF bmi >= 30 THEN obese

function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: "Underweight", color: "#3b82f6", tip: "You may benefit from a caloric surplus and strength training to build healthy muscle mass." };
  if (bmi < 25.0) return { label: "Normal weight", color: "#22c55e", tip: "Great! Maintain your current habits with balanced nutrition and regular exercise." };
  if (bmi < 30.0) return { label: "Overweight", color: "#f59e0b", tip: "A moderate caloric deficit combined with cardio and strength training can help reach a healthy weight." };
  return { label: "Obese", color: "#ef4444", tip: "Consider consulting a healthcare professional alongside starting a structured fitness and nutrition plan." };
}

// ── TDEE Activity Multiplier Rules ───────────────────────
// IF activity = sedentary  THEN multiplier = 1.2
// IF activity = light      THEN multiplier = 1.375
// IF activity = moderate   THEN multiplier = 1.55
// IF activity = active     THEN multiplier = 1.725
// IF activity = very_active THEN multiplier = 1.9

const ACTIVITY_MULTIPLIERS = {
  sedentary:   { mult: 1.2,   label: "Sedentary" },
  light:       { mult: 1.375, label: "Lightly active" },
  moderate:    { mult: 1.55,  label: "Moderately active" },
  active:      { mult: 1.725, label: "Very active" },
  very_active: { mult: 1.9,   label: "Extra active" },
};

function showBMI() {
  clearNavActive();
  document.getElementById("bmiBtn").classList.add("active-nav");

  document.getElementById("mainArea").innerHTML = `
    <div class="about-screen">

      <div class="calc-hero">
        <div class="about-hero-tag">Health Calculators</div>
        <div class="about-hero-title" style="font-size:26px;">BMI & Calorie Calculator</div>
        <div class="about-hero-sub" style="font-size:13px;">
          Enter your details below to calculate your Body Mass Index and daily calorie needs.
        </div>
      </div>

      <div class="calc-grid">

        <!-- ── LEFT: BMI Calculator ── -->
        <div class="calc-card">
          <div class="calc-card-title">⚖️ BMI Calculator</div>
          <div class="calc-card-sub">Body Mass Index = Weight (kg) ÷ Height² (m)</div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Gender</label>
              <div class="seg-ctrl" id="genderSeg">
                <button class="seg-btn active" onclick="setSeg('genderSeg',this,'male')">Male</button>
                <button class="seg-btn" onclick="setSeg('genderSeg',this,'female')">Female</button>
              </div>
              <input type="hidden" id="gender" value="male">
            </div>
          </div>

          <div class="form-row two-col">
            <div class="form-group">
              <label class="form-label">Age</label>
              <div class="input-wrap"><input type="number" id="age" placeholder="25" min="10" max="100"><span class="input-unit">yrs</span></div>
            </div>
            <div class="form-group">
              <label class="form-label">Weight</label>
              <div class="input-wrap"><input type="number" id="weight" placeholder="70" min="30" max="300"><span class="input-unit">kg</span></div>
            </div>
          </div>

          <div class="form-row two-col">
            <div class="form-group">
              <label class="form-label">Height</label>
              <div class="input-wrap"><input type="number" id="height" placeholder="175" min="100" max="250"><span class="input-unit">cm</span></div>
            </div>
            <div class="form-group">
              <label class="form-label">Activity level</label>
              <select id="activity" class="form-select">
                <option value="sedentary">Sedentary (desk job)</option>
                <option value="light">Lightly active (1–3×/week)</option>
                <option value="moderate" selected>Moderately active (3–5×/week)</option>
                <option value="active">Very active (6–7×/week)</option>
                <option value="very_active">Extra active (athlete)</option>
              </select>
            </div>
          </div>

          <button class="calc-btn" onclick="calculateAll()">Calculate →</button>
        </div>

        <!-- ── RIGHT: Results ── -->
        <div class="calc-card" id="calcResults" style="display:none;">
          <div class="calc-card-title">📊 Your Results</div>

          <!-- BMI gauge -->
          <div class="bmi-gauge-wrap">
            <svg viewBox="0 0 200 120" class="bmi-gauge">
              <!-- Track arc segments -->
              <path d="M 20 100 A 80 80 0 0 1 60 27"  stroke="#3b82f6" stroke-width="12" fill="none" stroke-linecap="round"/>
              <path d="M 60 27  A 80 80 0 0 1 140 27" stroke="#22c55e" stroke-width="12" fill="none" stroke-linecap="round"/>
              <path d="M 140 27 A 80 80 0 0 1 180 100" stroke="#f59e0b" stroke-width="12" fill="none" stroke-linecap="round"/>
              <!-- Needle -->
              <line id="bmiNeedle" x1="100" y1="100" x2="100" y2="32" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round" transform="rotate(0,100,100)"/>
              <circle cx="100" cy="100" r="7" fill="#1a1a1a"/>
              <!-- BMI value — sits in centre arc well above needle base -->
              <text id="bmiVal" x="100" y="78" text-anchor="middle" font-size="22" font-weight="700" fill="#1a1a1a">--</text>
            </svg>
            <!-- Category shown outside SVG so it never overlaps -->
            <div id="bmiCatLabel" class="bmi-cat-label">--</div>
            <div class="gauge-labels">
              <span style="color:#3b82f6">Underweight</span>
              <span style="color:#22c55e">Normal</span>
              <span style="color:#f59e0b">Overweight</span>
              <span style="color:#ef4444">Obese</span>
            </div>
          </div>

          <div id="bmiTip" class="calc-tip" style="display:none;"></div>

          <!-- TDEE results -->
          <div class="tdee-grid" id="tdeeGrid" style="display:none;">
            <div class="tdee-card" style="--tc:#3b82f6">
              <div class="tdee-label">Weight loss</div>
              <div class="tdee-val" id="tdee-loss">--</div>
              <div class="tdee-sub">kcal/day (−500)</div>
            </div>
            <div class="tdee-card" style="--tc:#22c55e; border-color:#22c55e;">
              <div class="tdee-label">Maintenance</div>
              <div class="tdee-val" id="tdee-main">--</div>
              <div class="tdee-sub">kcal/day (TDEE)</div>
            </div>
            <div class="tdee-card" style="--tc:#f59e0b">
              <div class="tdee-label">Muscle gain</div>
              <div class="tdee-val" id="tdee-gain">--</div>
              <div class="tdee-sub">kcal/day (+300)</div>
            </div>
          </div>

          <!-- Macro breakdown -->
          <div id="macroWrap" style="display:none; margin-top:16px;">
            <div class="section-lbl" style="margin-bottom:10px;">Recommended daily macros</div>
            <div class="macro-bars" id="macroBars"></div>
          </div>

        </div>

      </div>
    </div>`;
}

function setSeg(groupId, btn, val) {
  document.querySelectorAll(`#${groupId} .seg-btn`).forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  // Store value in hidden input if exists
  const hidden = document.getElementById(groupId === "genderSeg" ? "gender" : "");
  if (hidden) hidden.value = val;
}

function calculateAll() {
  const gender   = document.getElementById("gender").value;
  const age      = parseFloat(document.getElementById("age").value);
  const weight   = parseFloat(document.getElementById("weight").value);
  const height   = parseFloat(document.getElementById("height").value);
  const activity = document.getElementById("activity").value;

  if (!age || !weight || !height || age < 10 || weight < 30 || height < 100) {
    alert("Please fill in all fields with valid values.");
    return;
  }

  // ── BMI Calculation ────────────────────────────────────
  const bmi      = weight / Math.pow(height / 100, 2);
  const category = getBMICategory(bmi);

  // ── BMR (Mifflin-St Jeor equation) ────────────────────
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // ── TDEE ──────────────────────────────────────────────
  const mult = ACTIVITY_MULTIPLIERS[activity].mult;
  const tdee = Math.round(bmr * mult);

  // ── Goal calories ──────────────────────────────────────
  const lossKcal = tdee - 500;
  const gainKcal = tdee + 300;

  // ── Macros for maintenance (balanced) ─────────────────
  const proteinG = Math.round(weight * 1.8);          // 1.8g/kg
  const fatG     = Math.round((tdee * 0.25) / 9);     // 25% from fat
  const carbG    = Math.round((tdee - proteinG * 4 - fatG * 9) / 4);

  // ── Show results panel ─────────────────────────────────
  const resultsEl = document.getElementById("calcResults");
  resultsEl.style.display = "block";

  // Update gauge
  const bmiClamped = Math.min(Math.max(bmi, 15), 40);
  const needleRot  = ((bmiClamped - 15) / 25) * 180 - 90;
  document.getElementById("bmiNeedle").setAttribute("transform", `rotate(${needleRot},100,100)`);
  document.getElementById("bmiVal").textContent  = bmi.toFixed(1);
  document.getElementById("bmiVal").setAttribute("fill", category.color);

  // Category label below gauge (no overlap)
  const catEl = document.getElementById("bmiCatLabel");
  catEl.textContent   = category.label;
  catEl.style.color   = category.color;

  // Tip
  const tipEl = document.getElementById("bmiTip");
  tipEl.style.display     = "block";
  tipEl.style.borderColor = category.color;
  tipEl.style.background  = category.color + "18";
  tipEl.style.color       = category.color;
  tipEl.innerHTML = `<strong>${category.label}</strong> — ${category.tip}`;

  // TDEE
  document.getElementById("tdeeGrid").style.display = "grid";
  document.getElementById("tdee-loss").textContent  = lossKcal.toLocaleString();
  document.getElementById("tdee-main").textContent  = tdee.toLocaleString();
  document.getElementById("tdee-gain").textContent  = gainKcal.toLocaleString();

  // Macros
  document.getElementById("macroWrap").style.display = "block";
  const totalCal = proteinG * 4 + fatG * 9 + carbG * 4;
  document.getElementById("macroBars").innerHTML = [
    { name: "Protein", g: proteinG, kcal: proteinG*4, color: "#2d7d5e" },
    { name: "Carbohydrates", g: carbG,    kcal: carbG*4,    color: "#c97b2a" },
    { name: "Fats",          g: fatG,     kcal: fatG*9,     color: "#3b82f6" },
  ].map(m => {
    const pct = Math.round((m.kcal / totalCal) * 100);
    return `
      <div class="macro-row">
        <div class="macro-name">${m.name}<span>${m.g}g · ${m.kcal} kcal</span></div>
        <div class="macro-bar-track">
          <div class="macro-bar-fill" style="width:${pct}%; background:${m.color};"></div>
        </div>
        <div class="macro-pct" style="color:${m.color};">${pct}%</div>
      </div>`;
  }).join("");
}