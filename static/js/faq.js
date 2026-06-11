/**
 * faq.js
 * ══════
 * FAQ page — shows IF-THEN rules, how it works,
 * and common fitness questions answered.
 */

const FAQ_DATA = [
  {
    category: "About the System",
    items: [
      {
        q: "What is a rule-based expert system?",
        a: "A rule-based expert system is an AI program that uses IF–THEN rules to make decisions — just like a human expert would. Instead of machine learning, it stores knowledge as logical rules and matches your inputs against them to produce a recommendation. This system has 36+ rules covering workout and diet plans."
      },
      {
        q: "How does forward chaining work?",
        a: "Forward chaining is the inference method this system uses. It starts with your inputs (goal, fitness level, location, etc.) as 'facts', then checks each rule from the top. The first rule whose ALL conditions match your facts is 'fired' — meaning its conclusion becomes your recommendation."
      },
      {
        q: "How many rules does this system have?",
        a: "The system has 27 workout rules (R01–R27) covering all combinations of goal, fitness level, time, and location — plus 9 diet rules (D01–D09) matching your goal and dietary preference. That's 36+ rules total, each producing a completely different plan."
      },
      {
        q: "Is this real AI?",
        a: "Yes — rule-based expert systems are one of the oldest and most reliable forms of AI, developed in the 1970s. They don't use machine learning or neural networks; instead they encode expert knowledge as logical rules. The FitBot chatbot additionally uses a modern language model API for natural conversation."
      },
    ]
  },
  {
    category: "Workout Rules",
    items: [
      {
        q: "Rule R01 — IF goal=weight_loss AND level=beginner AND location=home",
        a: "THEN: Light Cardio + Bodyweight Basics · LOW intensity · 3 sessions/week\nExercises: Walking in place, Jumping jacks, Knee push-ups, Crunches, Stretching"
      },
      {
        q: "Rule R03 — IF goal=weight_loss AND level=intermediate AND time=short",
        a: "THEN: Short-Burst HIIT Circuit · HIGH intensity · 4 sessions/week\nExercises: Burpees, Mountain climbers, Jump squats, High knees, Push-ups"
      },
      {
        q: "Rule R06 — IF goal=weight_loss AND level=advanced",
        a: "THEN: High-Intensity Strength + Cardio Combo · HIGH intensity · 5 sessions/week\nExercises: Deadlifts, Box jumps, Weighted lunges, Pull-ups, Sprint intervals"
      },
      {
        q: "Rule R07 — IF goal=muscle_gain AND location=gym AND level=beginner",
        a: "THEN: Basic Strength Training — Compound Lifts · MEDIUM intensity · 3 sessions/week\nExercises: Barbell squat, Bench press, Lat pulldown, Shoulder press, Cable row"
      },
      {
        q: "Rule R08 — IF goal=muscle_gain AND location=gym AND level=intermediate",
        a: "THEN: Progressive Overload Strength Program · HIGH intensity · 4 sessions/week\nExercises: Deadlift, Incline press, Weighted pull-ups, Barbell rows, Leg press"
      },
      {
        q: "Rule R09 — IF goal=muscle_gain AND location=gym AND level=advanced",
        a: "THEN: Advanced Hypertrophy Split · HIGH intensity · 5 sessions/week\nExercises: Heavy compounds, Drop sets, Supersets, Isolation exercises, Power cleans"
      },
      {
        q: "Rule R13 — IF goal=maintain AND time=short",
        a: "THEN: Quick Full-Body Maintenance Routine · LOW intensity · 3 sessions/week\nExercises: Jumping jacks, Air squats, Push-ups, Plank, Light jog"
      },
      {
        q: "Rule R16 — IF goal=maintain AND time=long",
        a: "THEN: Comprehensive Wellness Session · MEDIUM intensity · 4 sessions/week\nExercises: Cardio warm-up, Full-body resistance, Yoga/flexibility, Core finisher, Cool-down"
      },
    ]
  },
  {
    category: "Diet Rules",
    items: [
      {
        q: "Diet Rule D01 — IF goal=muscle_gain AND diet=high_protein",
        a: "THEN: High-Protein Muscle-Building Diet · Caloric surplus +300–500 kcal/day\nFoods: Chicken breast, Eggs, Greek yogurt, Whey protein, Brown rice, Quinoa, Broccoli, Sweet potato"
      },
      {
        q: "Diet Rule D02 — IF goal=weight_loss AND diet=low_calorie",
        a: "THEN: Low-Calorie Fat-Loss Diet · Caloric deficit −300–500 kcal/day\nFoods: Leafy greens, Cucumber, Lean turkey, White fish, Oats, Berries, Lentils, Water 2–3L"
      },
      {
        q: "Diet Rule D03 — IF goal=weight_loss AND diet=high_protein",
        a: "THEN: High-Protein Low-Calorie Diet · Deficit −300 kcal/day with high protein\nFoods: Egg whites, Canned tuna, Cottage cheese, Spinach, Broccoli, Chicken salad, Protein shake"
      },
      {
        q: "Diet Rule D07 — IF goal=muscle_gain AND diet=low_calorie",
        a: "THEN: Lean Bulk Diet · Small surplus +200–300 kcal/day only\nFoods: Lean beef, Whole eggs, Chickpeas, Oats, Quinoa, Sweet potato, Low-fat milk, Green veg"
      },
      {
        q: "Diet Rule D09 — IF goal=weight_loss AND diet=none",
        a: "THEN: General Weight-Loss Diet · Caloric deficit −300–500 kcal/day\nFoods: Vegetables, Lean protein, Whole grains, Fruits, Legumes, Low-fat dairy, Water, Green tea"
      },
    ]
  },
  {
    category: "Fitness Questions",
    items: [
      {
        q: "How many days per week should I train?",
        a: "It depends on your fitness level. Beginners: 3 days/week with rest days in between. Intermediate: 4 days/week. Advanced: 5 days/week. Rest days are just as important as training days — your muscles grow during recovery, not during the workout itself."
      },
      {
        q: "How much protein do I need to build muscle?",
        a: "For muscle gain, aim for 1.6–2.2g of protein per kg of bodyweight daily. For example, a 70kg person needs 112–154g protein/day. Spread it across 4–5 meals for optimal muscle protein synthesis. Good sources: chicken, eggs, Greek yogurt, fish, legumes, and protein shakes."
      },
      {
        q: "Can I work out at home without equipment?",
        a: "Absolutely. The system has dedicated home workout plans using only bodyweight. Beginners start with push-ups, squats, and glute bridges. Intermediate trainees can do calisthenics (archer push-ups, pistol squats, pull-ups). Advanced athletes can do full calisthenics including muscle-ups and handstands."
      },
      {
        q: "What is HIIT and is it good for weight loss?",
        a: "HIIT (High-Intensity Interval Training) alternates between maximum effort bursts and short rest periods — e.g. 30 seconds on, 30 seconds off. It burns more calories in less time than steady-state cardio, keeps your metabolism elevated for hours after, and preserves muscle mass better than long cardio sessions."
      },
      {
        q: "How long until I see results?",
        a: "Strength gains begin in 2–3 weeks. Visible body composition changes start at 4–8 weeks of consistent training and proper nutrition. Significant transformation takes 3–6 months. The key variable is consistency — showing up 3–5 times per week every week matters more than any single workout."
      },
      {
        q: "Should I do cardio or weights for weight loss?",
        a: "Both — but weights are more important than most people think. Cardio burns calories during the session. Strength training builds muscle, which raises your resting metabolism permanently. The best approach: 2–3 weight training sessions + 1–2 cardio sessions per week, with a caloric deficit in your diet."
      },
      {
        q: "What is a caloric deficit and how big should it be?",
        a: "A caloric deficit means eating fewer calories than your body burns (TDEE). For sustainable fat loss, a 300–500 kcal daily deficit is ideal — this produces 0.3–0.5 kg of fat loss per week. Larger deficits (700+ kcal) cause muscle loss and metabolic slowdown, making long-term results harder to maintain."
      },
      {
        q: "Is it okay to skip rest days?",
        a: "No — rest days are essential. During rest, your muscles repair microscopic damage from training, getting stronger in the process. Overtraining leads to decreased performance, increased injury risk, hormonal imbalance, and burnout. Active recovery (light walk, yoga, stretching) on rest days is perfectly fine."
      },
    ]
  },
];

function showFAQ() {
  setNav("faqBtn");

  const categoriesHTML = FAQ_DATA.map((cat, ci) => {
    const items = cat.items.map((item, ii) => {
      const id = `faq-${ci}-${ii}`;
      const isRule = cat.category.includes("Rule");
      const aFormatted = item.a.replace(/\n/g, "<br>");
      return `
        <div class="faq-item" id="${id}">
          <button class="faq-q" onclick="toggleFAQ('${id}')">
            <span class="faq-q-text">${item.q}</span>
            <span class="faq-chevron" id="chev-${id}">▼</span>
          </button>
          <div class="faq-a" id="ans-${id}" style="display:none;">
            ${isRule
              ? `<div class="faq-rule-answer">${aFormatted}</div>`
              : `<p>${aFormatted}</p>`
            }
          </div>
        </div>`;
    }).join("");

    return `
      <div class="faq-section">
        <div class="faq-cat-title">${cat.category}</div>
        <div class="faq-list">${items}</div>
      </div>`;
  }).join("");

  document.getElementById("mainArea").innerHTML = `
    <div class="about-screen">

      <div class="about-hero" style="margin-bottom:24px;">
        <div class="about-hero-tag">Knowledge Base</div>
        <div class="about-hero-title" style="font-size:26px;">Frequently Asked Questions</div>
        <div class="about-hero-sub" style="font-size:13px;">
          Everything about how the expert system works, the full IF–THEN rule base,
          and answers to common fitness and diet questions.
        </div>
      </div>

      ${categoriesHTML}

    </div>`;
}

function toggleFAQ(id) {
  const ans  = document.getElementById(`ans-${id}`);
  const chev = document.getElementById(`chev-${id}`);
  const item = document.getElementById(id);
  const isOpen = ans.style.display !== "none";

  ans.style.display  = isOpen ? "none" : "block";
  chev.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
  item.classList.toggle("faq-open", !isOpen);
}