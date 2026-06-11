/**
 * workout_splits.js
 * ═════════════════
 * Reference page showing all major workout split types
 * with exercises, muscle groups, and who each split suits.
 * User can browse without needing to answer questions.
 */

const SPLITS_DATA = [
  {
    name: "Full Body",
    tag: "3×/week · Beginner",
    color: "#22c55e",
    desc: "Train every muscle group in every session. Best for beginners and people with limited time. 3 sessions per week with rest days between.",
    best_for: ["Beginners", "Time-limited people", "Fat loss", "General fitness"],
    schedule: ["Monday: Full Body A", "Wednesday: Full Body B", "Friday: Full Body C", "Tue/Thu/Sat/Sun: Rest"],
    days: [
      {
        name: "Full Body A — Squat Focus",
        exercises: [
          { name: "Barbell / Goblet Squat",   sets: "3×10", muscles: "Quads, Glutes" },
          { name: "Dumbbell Bench Press",      sets: "3×10", muscles: "Chest, Triceps" },
          { name: "Lat Pulldown",              sets: "3×12", muscles: "Lats, Biceps" },
          { name: "Shoulder Press",            sets: "3×10", muscles: "Deltoids" },
          { name: "Plank Hold",                sets: "3×30s", muscles: "Core" },
        ]
      },
      {
        name: "Full Body B — Hinge Focus",
        exercises: [
          { name: "Romanian Deadlift",         sets: "3×8",  muscles: "Hamstrings, Glutes" },
          { name: "Incline Dumbbell Press",     sets: "3×10", muscles: "Upper Chest" },
          { name: "Seated Cable Row",           sets: "3×12", muscles: "Mid-Back" },
          { name: "Lateral Raises",             sets: "3×12", muscles: "Medial Deltoids" },
          { name: "Bicycle Crunches",           sets: "3×20", muscles: "Obliques, Abs" },
        ]
      },
      {
        name: "Full Body C — Lunge Focus",
        exercises: [
          { name: "Reverse Lunge",             sets: "3×10ea", muscles: "Quads, Glutes" },
          { name: "Cable Chest Fly",           sets: "3×12",   muscles: "Chest" },
          { name: "Pull-Up / Assisted",        sets: "3×8",    muscles: "Lats, Biceps" },
          { name: "Leg Press",                 sets: "3×12",   muscles: "Quads" },
          { name: "Tricep Pushdown",           sets: "3×12",   muscles: "Triceps" },
        ]
      },
    ]
  },

  {
    name: "Upper / Lower Split",
    tag: "4×/week · Intermediate",
    color: "#3b82f6",
    desc: "Alternates upper body and lower body days. Allows more volume per muscle group than full body. Perfect intermediate step.",
    best_for: ["Intermediate trainees", "Muscle gain", "Strength", "4 days/week"],
    schedule: ["Monday: Upper A", "Tuesday: Lower A", "Thursday: Upper B", "Friday: Lower B", "Wed/Sat/Sun: Rest"],
    days: [
      {
        name: "Upper A — Push Focus",
        exercises: [
          { name: "Barbell Bench Press",       sets: "4×8",  muscles: "Chest, Triceps" },
          { name: "Overhead Press",            sets: "3×10", muscles: "Shoulders" },
          { name: "Incline Dumbbell Press",    sets: "3×10", muscles: "Upper Chest" },
          { name: "Lateral Raises",            sets: "3×12", muscles: "Medial Deltoids" },
          { name: "Tricep Skull Crushers",     sets: "3×10", muscles: "Triceps" },
        ]
      },
      {
        name: "Lower A — Quad Focus",
        exercises: [
          { name: "Barbell Back Squat",        sets: "4×6",  muscles: "Quads, Glutes" },
          { name: "Leg Press",                 sets: "3×10", muscles: "Quads" },
          { name: "Leg Extension",             sets: "3×12", muscles: "Quads (isolation)" },
          { name: "Standing Calf Raise",       sets: "4×15", muscles: "Calves" },
          { name: "Ab Wheel Rollout",          sets: "3×10", muscles: "Core" },
        ]
      },
      {
        name: "Upper B — Pull Focus",
        exercises: [
          { name: "Weighted Pull-Ups",         sets: "4×6",  muscles: "Lats, Biceps" },
          { name: "Barbell Bent-Over Row",     sets: "4×8",  muscles: "Mid-Back" },
          { name: "Face Pulls",               sets: "3×15", muscles: "Rear Deltoids" },
          { name: "Incline Dumbbell Curl",     sets: "3×10", muscles: "Biceps" },
          { name: "Barbell Shrugs",            sets: "3×12", muscles: "Traps" },
        ]
      },
      {
        name: "Lower B — Posterior Chain",
        exercises: [
          { name: "Romanian Deadlift",         sets: "4×8",  muscles: "Hamstrings, Glutes" },
          { name: "Lying Leg Curl",            sets: "4×12", muscles: "Hamstrings" },
          { name: "Hip Thrust",                sets: "4×10", muscles: "Glutes" },
          { name: "Walking Lunges",            sets: "3×10ea", muscles: "Quads, Glutes" },
          { name: "Seated Calf Raise",         sets: "3×15", muscles: "Calves (Soleus)" },
        ]
      },
    ]
  },

  {
    name: "Push / Pull / Legs (PPL)",
    tag: "6×/week · Intermediate–Advanced",
    color: "#f59e0b",
    desc: "The most popular split. Dedicated push, pull, and leg days, repeated twice per week. High volume, excellent for muscle growth.",
    best_for: ["Intermediate–Advanced", "Maximum muscle growth", "6 days/week", "Body recomposition"],
    schedule: ["Mon: Push", "Tue: Pull", "Wed: Legs", "Thu: Push", "Fri: Pull", "Sat: Legs", "Sun: Rest"],
    days: [
      {
        name: "Push Day (Chest, Shoulders, Triceps)",
        exercises: [
          { name: "Barbell Bench Press",        sets: "4×8",  muscles: "Chest, Triceps, Anterior Delt" },
          { name: "Incline Dumbbell Press",     sets: "4×10", muscles: "Upper Chest" },
          { name: "Overhead Barbell Press",     sets: "3×8",  muscles: "All Deltoid Heads" },
          { name: "Cable Lateral Raise",        sets: "4×12", muscles: "Medial Deltoids" },
          { name: "Tricep Skull Crusher",       sets: "3×10", muscles: "Long Head Triceps" },
          { name: "Cable Tricep Pushdown",      sets: "3×12", muscles: "Overall Triceps" },
        ]
      },
      {
        name: "Pull Day (Back, Biceps)",
        exercises: [
          { name: "Weighted Pull-Ups",          sets: "4×6",  muscles: "Lats, Biceps" },
          { name: "Barbell Bent-Over Row",      sets: "4×8",  muscles: "Mid-Back, Rhomboids" },
          { name: "Cable Face Pull",            sets: "3×15", muscles: "Rear Deltoids, Rotator Cuff" },
          { name: "Incline Dumbbell Curl",      sets: "3×10", muscles: "Bicep Long Head" },
          { name: "Hammer Curl",               sets: "3×10", muscles: "Biceps, Brachialis" },
          { name: "Barbell Shrug",             sets: "3×12", muscles: "Upper Traps" },
        ]
      },
      {
        name: "Legs Day (Quads, Hamstrings, Glutes, Calves)",
        exercises: [
          { name: "Barbell Back Squat",         sets: "4×6",  muscles: "Quads, Glutes" },
          { name: "Romanian Deadlift",          sets: "4×8",  muscles: "Hamstrings, Glutes" },
          { name: "Leg Press",                 sets: "3×10", muscles: "Quads — extra volume" },
          { name: "Lying Leg Curl",            sets: "3×12", muscles: "Hamstrings isolation" },
          { name: "Hip Thrust",               sets: "3×10", muscles: "Glutes — max activation" },
          { name: "Standing Calf Raise",       sets: "4×15", muscles: "Gastrocnemius" },
        ]
      },
    ]
  },

  {
    name: "Bro Split (Body Part Split)",
    tag: "5×/week · Intermediate",
    color: "#8b5cf6",
    desc: "Classic bodybuilding split — one muscle group per day. Maximum volume for each muscle once per week. Great for aesthetics.",
    best_for: ["Aesthetics focus", "Bodybuilding", "5 days/week", "Isolation work"],
    schedule: ["Mon: Chest", "Tue: Back", "Wed: Shoulders", "Thu: Arms", "Fri: Legs", "Sat/Sun: Rest"],
    days: [
      {
        name: "Chest Day",
        exercises: [
          { name: "Barbell Bench Press",        sets: "4×8",  muscles: "Pectorals, Triceps" },
          { name: "Incline Dumbbell Press",     sets: "4×10", muscles: "Upper Chest" },
          { name: "Cable Fly (lower)",          sets: "3×12", muscles: "Inner / Lower Chest" },
          { name: "Weighted Dips",             sets: "3×10", muscles: "Lower Chest, Triceps" },
          { name: "Push-Up Burnout",           sets: "1×failure", muscles: "Full Chest pump" },
        ]
      },
      {
        name: "Back Day",
        exercises: [
          { name: "Deadlift",                   sets: "4×5",  muscles: "Full Posterior Chain" },
          { name: "Weighted Pull-Ups",          sets: "4×6",  muscles: "Lats, Biceps" },
          { name: "T-Bar Row",                 sets: "3×10", muscles: "Lat Thickness" },
          { name: "Seated Cable Row",          sets: "3×12", muscles: "Mid-Back" },
          { name: "Straight-Arm Pushdown",     sets: "3×12", muscles: "Lat Isolation" },
        ]
      },
      {
        name: "Shoulder Day",
        exercises: [
          { name: "Seated Barbell Press",       sets: "4×8",  muscles: "All Deltoid Heads" },
          { name: "Arnold Press",              sets: "3×10", muscles: "Full Deltoid Rotation" },
          { name: "Cable Lateral Raise",       sets: "4×12", muscles: "Medial Deltoids" },
          { name: "Reverse Fly",              sets: "3×15", muscles: "Rear Deltoids" },
          { name: "Barbell Shrug",            sets: "3×12", muscles: "Upper Traps" },
        ]
      },
      {
        name: "Arms Day (Biceps + Triceps)",
        exercises: [
          { name: "Barbell Curl",               sets: "4×10", muscles: "Biceps" },
          { name: "Incline Dumbbell Curl",      sets: "3×10", muscles: "Bicep Long Head" },
          { name: "Tricep Skull Crusher",       sets: "4×10", muscles: "Triceps Long Head" },
          { name: "Cable Tricep Pushdown",      sets: "3×12", muscles: "Overall Triceps" },
          { name: "Hammer Curl",               sets: "3×10", muscles: "Brachialis" },
        ]
      },
      {
        name: "Legs Day",
        exercises: [
          { name: "Barbell Back Squat",         sets: "4×8",  muscles: "Quads, Glutes" },
          { name: "Hack Squat Machine",         sets: "4×10", muscles: "Quad Sweep" },
          { name: "Romanian Deadlift",          sets: "3×10", muscles: "Hamstrings, Glutes" },
          { name: "Leg Curl",                  sets: "4×12", muscles: "Hamstrings isolation" },
          { name: "Calf Raises",               sets: "5×15", muscles: "Gastrocnemius + Soleus" },
        ]
      },
    ]
  },

  {
    name: "HIIT (High Intensity Interval Training)",
    tag: "3–4×/week · All Levels",
    color: "#ef4444",
    desc: "Short, intense bursts with brief rest periods. Excellent for fat loss and cardiovascular fitness. Adaptable to all fitness levels.",
    best_for: ["Fat loss", "Cardiovascular fitness", "Time-efficient", "Home or gym"],
    schedule: ["Mon: HIIT A", "Wed: HIIT B", "Fri: HIIT C", "Tue/Thu/Sat/Sun: Rest or Walk"],
    days: [
      {
        name: "HIIT A — Lower Body Cardio",
        exercises: [
          { name: "Jump Squats",               sets: "4×30s", muscles: "Quads, Glutes, Cardio" },
          { name: "Mountain Climbers",         sets: "4×30s", muscles: "Core, Shoulders, Cardio" },
          { name: "Burpees",                   sets: "4×10",  muscles: "Full Body" },
          { name: "High Knees",               sets: "4×30s", muscles: "Cardio, Hip Flexors" },
          { name: "Plank Hold",               sets: "3×45s", muscles: "Core stability" },
        ]
      },
      {
        name: "HIIT B — Upper Body Cardio",
        exercises: [
          { name: "Push-Up to Rotation",       sets: "4×10ea", muscles: "Chest, Obliques" },
          { name: "Speed Skaters",             sets: "4×20",   muscles: "Glutes, Cardio" },
          { name: "Tricep Dip + Jump",         sets: "3×10",   muscles: "Triceps, Legs" },
          { name: "Box Jumps",                 sets: "4×10",   muscles: "Legs, Explosive Power" },
          { name: "Flutter Kicks",             sets: "3×30s",  muscles: "Lower Abs" },
        ]
      },
      {
        name: "HIIT C — Full Body Blast",
        exercises: [
          { name: "Burpee Pull-Up",            sets: "5×6",   muscles: "Full Body" },
          { name: "Kettlebell Swings",         sets: "4×15",  muscles: "Glutes, Hamstrings" },
          { name: "Battle Ropes",              sets: "4×30s", muscles: "Shoulders, Core" },
          { name: "Treadmill Sprint",          sets: "6×20s", muscles: "Cardio, Legs" },
          { name: "Plank Variations",          sets: "3×45s", muscles: "Full Core" },
        ]
      },
    ]
  },

  {
    name: "Calisthenics",
    tag: "3–5×/week · All Levels · No Equipment",
    color: "#2d7d5e",
    desc: "Bodyweight training using your own body as resistance. Train anywhere, no equipment needed. Builds functional strength and mobility.",
    best_for: ["Home training", "No equipment", "Functional strength", "All levels"],
    schedule: ["Mon: Push", "Tue: Pull", "Wed: Legs", "Thu: Core + Skills", "Fri: Full Body", "Sat/Sun: Rest"],
    days: [
      {
        name: "Push Day (Chest, Shoulders, Triceps)",
        exercises: [
          { name: "Wide Push-Ups",             sets: "4×12", muscles: "Outer Chest" },
          { name: "Diamond Push-Ups",          sets: "4×10", muscles: "Triceps, Inner Chest" },
          { name: "Pike Push-Ups",             sets: "4×10", muscles: "Anterior Deltoids" },
          { name: "Archer Push-Ups",           sets: "3×8ea", muscles: "Unilateral Chest" },
          { name: "Chair Tricep Dips",         sets: "3×12", muscles: "Triceps" },
        ]
      },
      {
        name: "Pull Day (Back, Biceps)",
        exercises: [
          { name: "Pull-Ups (bar/door)",       sets: "5×6",  muscles: "Lats, Biceps" },
          { name: "Australian Row (table)",    sets: "4×10", muscles: "Mid-Back, Rhomboids" },
          { name: "Towel Bicep Curl",          sets: "3×12", muscles: "Biceps" },
          { name: "Prone Y-T-W Raises",        sets: "3×12", muscles: "Rear Delts, Traps" },
          { name: "Dead Hang",                sets: "3×30s", muscles: "Grip, Lat Stretch" },
        ]
      },
      {
        name: "Legs Day",
        exercises: [
          { name: "Pistol Squat (assisted)",   sets: "4×6ea", muscles: "Quads, Balance" },
          { name: "Jump Squats",               sets: "4×12",  muscles: "Explosive Quads, Glutes" },
          { name: "Nordic Curl",               sets: "3×5",   muscles: "Hamstrings (eccentric)" },
          { name: "Single-Leg Glute Bridge",   sets: "3×12ea", muscles: "Glutes" },
          { name: "Single-Leg Calf Raise",     sets: "4×15",  muscles: "Calves" },
        ]
      },
      {
        name: "Core + Skills",
        exercises: [
          { name: "L-Sit Hold",               sets: "4×20s", muscles: "Deep Core, Hip Flexors" },
          { name: "Dragon Flag",              sets: "4×5",   muscles: "Full Core Chain" },
          { name: "Hollow Body Rock",         sets: "3×20",  muscles: "Deep Abs" },
          { name: "Handstand Hold (wall)",    sets: "4×20s", muscles: "Shoulders, Balance" },
          { name: "Hanging Knee Raise",       sets: "3×12",  muscles: "Lower Abs" },
        ]
      },
      {
        name: "Full Body Skill Day",
        exercises: [
          { name: "Muscle-Up Practice",       sets: "5×3",   muscles: "Full Upper Body" },
          { name: "Plyometric Push-Up",       sets: "4×8",   muscles: "Explosive Chest" },
          { name: "Typewriter Pull-Up",       sets: "3×6",   muscles: "Lats Range of Motion" },
          { name: "Jump Squat to Pull-Up",    sets: "4×5",   muscles: "Full Body Explosive" },
          { name: "Sprint Intervals",         sets: "5×30s", muscles: "Cardio" },
        ]
      },
    ]
  },
];

let activeSplit  = 0;
let activeSplitDay = 0;

function showSplits() {
  setNav("splitsBtn");
  renderSplitsPage();
}

function renderSplitsPage() {
  const split = SPLITS_DATA[activeSplit];

  const splitTabs = SPLITS_DATA.map((s, i) => `
    <button class="split-tab${i === activeSplit ? " active" : ""}"
            onclick="selectSplit(${i})" style="${i === activeSplit ? `border-color:${s.color};background:${s.color}18;color:${s.color};` : ""}">
      ${s.name}
    </button>`).join("");

  const dayTabs = split.days.map((d, i) => `
    <button class="day-tab${i === activeSplitDay ? " active" : ""}"
            onclick="selectSplitDay(${i})">
      ${d.name.split(" — ")[0]}
    </button>`).join("");

  const day = split.days[activeSplitDay];
  const exRows = day.exercises.map((ex, i) => `
    <tr>
      <td style="width:32px;padding-right:12px;"><div class="ex-num">${i+1}</div></td>
      <td><div class="ex-name">${ex.name}</div><div class="ex-note">${ex.muscles}</div></td>
      <td style="text-align:center;width:80px;"><div class="ex-sets">${ex.sets}</div></td>
    </tr>`).join("");

  const bestFor = split.best_for.map(b => `<span class="muscle-chip">${b}</span>`).join("");
  const schedule = split.schedule.map(s => `<div class="split-sched-item">📅 ${s}</div>`).join("");

  document.getElementById("mainArea").innerHTML = `
    <div class="about-screen">

      <div class="calc-hero" style="margin-bottom:20px;">
        <div class="about-hero-tag">Exercise Library</div>
        <div class="about-hero-title" style="font-size:26px;">Workout Split Guide</div>
        <div class="about-hero-sub" style="font-size:13px;">
          Browse all major workout splits with full exercise lists. No questionnaire needed.
        </div>
      </div>

      <!-- Split selector tabs -->
      <div style="margin-bottom:20px;">
        <div class="section-lbl" style="margin-bottom:10px;">Choose a split type</div>
        <div class="split-tabs">${splitTabs}</div>
      </div>

      <!-- Split info -->
      <div class="split-info-card" style="border-color:${split.color}40;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <div class="dc-focus">${split.name}</div>
            <div style="font-size:12px;font-weight:700;color:${split.color};margin-top:4px;">${split.tag}</div>
            <div style="font-size:13px;color:var(--muted);margin-top:8px;max-width:540px;line-height:1.55;">${split.desc}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;min-width:200px;">
            <div class="section-lbl">Weekly schedule</div>
            ${schedule}
          </div>
        </div>
        <div class="section-lbl" style="margin-bottom:8px;">Best for</div>
        <div class="muscle-chips">${bestFor}</div>
      </div>

      <!-- Day tabs -->
      <div style="margin:16px 0 12px;">
        <div class="section-lbl" style="margin-bottom:8px;">Select training day</div>
        <div class="day-tabs">${dayTabs}</div>
      </div>

      <!-- Exercise table -->
      <div class="day-card">
        <div class="dc-header">
          <div class="dc-focus">${day.name}</div>
        </div>
        <table class="ex-table">
          <thead>
            <tr>
              <th></th>
              <th>Exercise &amp; Target Muscles</th>
              <th style="text-align:center;">Sets × Reps</th>
            </tr>
          </thead>
          <tbody>${exRows}</tbody>
        </table>
      </div>

      <div style="margin-top:16px;">
        <button class="home-start-btn" onclick="startAssessment()" style="font-size:13px;padding:11px 24px;">
          Get your personalised plan instead →
        </button>
      </div>

    </div>`;
}

function selectSplit(i) {
  activeSplit    = i;
  activeSplitDay = 0;
  renderSplitsPage();
}

function selectSplitDay(i) {
  activeSplitDay = i;
  renderSplitsPage();
}