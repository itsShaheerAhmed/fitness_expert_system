"""
knowledge_base.py
═════════════════
Contains ALL rules for the expert system:
  - WEEKLY_SPLITS  →  workout plans (IF goal + level + location THEN plan)
  - DIET_RULES     →  diet recommendations (IF goal + diet_pref THEN diet)
  - CHAT_RULES     →  chatbot keyword responses

This file is the "knowledge base" of the expert system.
To add new rules, simply add a new entry to the relevant dictionary or list.
"""

# ═══════════════════════════════════════════════════════════════
#  WORKOUT RULES  —  Weekly Split Plans
#  Key: (goal, fitness_level, location)
#  Value: full weekly plan with distinct daily workouts
# ═══════════════════════════════════════════════════════════════

WEEKLY_SPLITS = {

    # ── WEIGHT LOSS · HOME ────────────────────────────────────
    ("weight_loss", "beginner", "home"): {
        "name": "Beginner Fat-Burn · Home",
        "intensity": "LOW",
        "sessions_per_week": 3,
        "days": [
            {
                "day": "Day 1", "focus": "Full Body Cardio",
                "muscle_groups": ["Legs", "Core", "Cardiovascular"],
                "exercises": [
                    {"name": "Walking in place",    "sets": "1", "reps": "10 min",     "note": "Warm up — raise heart rate"},
                    {"name": "Jumping jacks",       "sets": "3", "reps": "20 reps",    "note": "Full body activation, cardio"},
                    {"name": "Bodyweight squats",   "sets": "3", "reps": "12 reps",    "note": "Quads, glutes, hamstrings"},
                    {"name": "Crunches",            "sets": "3", "reps": "15 reps",    "note": "Upper abs"},
                    {"name": "Marching in place",   "sets": "1", "reps": "5 min",      "note": "Cool-down"},
                ],
            },
            {
                "day": "Day 2", "focus": "Upper Body Burn",
                "muscle_groups": ["Chest", "Shoulders", "Triceps", "Core"],
                "exercises": [
                    {"name": "Knee push-ups",       "sets": "3", "reps": "10 reps",    "note": "Chest, triceps, front shoulder"},
                    {"name": "Wall shoulder press", "sets": "3", "reps": "12 reps",    "note": "Anterior deltoids"},
                    {"name": "Tricep dips (chair)", "sets": "3", "reps": "10 reps",    "note": "Triceps, lower chest"},
                    {"name": "Plank hold",          "sets": "3", "reps": "20 sec",     "note": "Core — abs, obliques, lower back"},
                    {"name": "Superman hold",       "sets": "3", "reps": "10 reps",    "note": "Lower back, glutes"},
                ],
            },
            {
                "day": "Day 3", "focus": "Lower Body & Core",
                "muscle_groups": ["Glutes", "Quads", "Hamstrings", "Abs"],
                "exercises": [
                    {"name": "Glute bridges",       "sets": "3", "reps": "15 reps",    "note": "Glutes, hamstrings"},
                    {"name": "Reverse lunges",      "sets": "3", "reps": "10 each leg","note": "Quads, glutes, balance"},
                    {"name": "Side leg raises",     "sets": "3", "reps": "12 each",    "note": "Outer glutes, hip abductors"},
                    {"name": "Bicycle crunches",    "sets": "3", "reps": "20 reps",    "note": "Obliques, upper abs"},
                    {"name": "Leg raises",          "sets": "3", "reps": "12 reps",    "note": "Lower abs, hip flexors"},
                ],
            },
        ],
        "rest_days": ["Day 4 — Rest", "Day 5 — Rest", "Day 6 — Rest", "Day 7 — Rest"],
    },

    # ── WEIGHT LOSS · GYM ─────────────────────────────────────
    ("weight_loss", "beginner", "gym"): {
        "name": "Beginner Fat-Burn · Gym",
        "intensity": "LOW",
        "sessions_per_week": 3,
        "days": [
            {
                "day": "Day 1", "focus": "Cardio + Legs",
                "muscle_groups": ["Quads", "Glutes", "Cardiovascular"],
                "exercises": [
                    {"name": "Treadmill brisk walk",    "sets": "1", "reps": "15 min",  "note": "Warm up, moderate pace"},
                    {"name": "Leg press (light)",       "sets": "3", "reps": "12 reps", "note": "Quads, glutes"},
                    {"name": "Seated leg curl",         "sets": "3", "reps": "12 reps", "note": "Hamstrings"},
                    {"name": "Calf raises (machine)",   "sets": "3", "reps": "15 reps", "note": "Gastrocnemius, soleus"},
                    {"name": "Elliptical cool-down",    "sets": "1", "reps": "10 min",  "note": "Low intensity cardio finish"},
                ],
            },
            {
                "day": "Day 2", "focus": "Upper Body + Core",
                "muscle_groups": ["Chest", "Back", "Shoulders", "Core"],
                "exercises": [
                    {"name": "Cable chest fly",         "sets": "3", "reps": "12 reps", "note": "Inner and outer pectorals"},
                    {"name": "Lat pulldown",            "sets": "3", "reps": "12 reps", "note": "Lats, biceps — wide grip"},
                    {"name": "Seated cable row",        "sets": "3", "reps": "12 reps", "note": "Mid-back, rhomboids"},
                    {"name": "Dumbbell shoulder press", "sets": "3", "reps": "10 reps", "note": "Anterior deltoids"},
                    {"name": "Cable crunches",          "sets": "3", "reps": "15 reps", "note": "Upper abs"},
                ],
            },
            {
                "day": "Day 3", "focus": "Full Body Circuit + Cardio",
                "muscle_groups": ["Full Body", "Cardiovascular"],
                "exercises": [
                    {"name": "Rowing machine",              "sets": "1", "reps": "10 min",  "note": "Full body warm-up — back, legs"},
                    {"name": "Goblet squat (light)",        "sets": "3", "reps": "12 reps", "note": "Quads, core, glutes"},
                    {"name": "Dumbbell Romanian deadlift",  "sets": "3", "reps": "10 reps", "note": "Hamstrings, glutes"},
                    {"name": "Dumbbell chest press",        "sets": "3", "reps": "10 reps", "note": "Chest, triceps"},
                    {"name": "Treadmill jog finish",        "sets": "1", "reps": "10 min",  "note": "Extra calorie burn"},
                ],
            },
        ],
        "rest_days": ["Day 4 — Rest", "Day 5 — Rest", "Day 6 — Rest", "Day 7 — Rest"],
    },

    ("weight_loss", "intermediate", "home"): {
        "name": "Intermediate HIIT · Home",
        "intensity": "HIGH",
        "sessions_per_week": 4,
        "days": [
            {
                "day": "Day 1", "focus": "HIIT Cardio + Core",
                "muscle_groups": ["Core", "Cardiovascular", "Full Body"],
                "exercises": [
                    {"name": "Burpees",             "sets": "4", "reps": "10 reps", "note": "Full body — chest, quads, cardio"},
                    {"name": "Mountain climbers",   "sets": "4", "reps": "30 sec",  "note": "Core, hip flexors, cardio"},
                    {"name": "High knees",          "sets": "4", "reps": "30 sec",  "note": "Quads, hip flexors, cardio"},
                    {"name": "Plank to downdog",    "sets": "3", "reps": "12 reps", "note": "Core, shoulders, hamstrings"},
                    {"name": "Flutter kicks",       "sets": "3", "reps": "30 sec",  "note": "Lower abs, hip flexors"},
                ],
            },
            {
                "day": "Day 2", "focus": "Lower Body Power",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings", "Calves"],
                "exercises": [
                    {"name": "Jump squats",         "sets": "4", "reps": "12 reps", "note": "Explosive quads, glutes"},
                    {"name": "Reverse lunges",      "sets": "3", "reps": "12 each", "note": "Quads, hamstrings, balance"},
                    {"name": "Sumo squat pulses",   "sets": "3", "reps": "20 reps", "note": "Inner thighs, glutes"},
                    {"name": "Glute bridge march",  "sets": "3", "reps": "12 each", "note": "Glutes, core stability"},
                    {"name": "Calf jumps",          "sets": "3", "reps": "15 reps", "note": "Calves, explosive power"},
                ],
            },
            {
                "day": "Day 3", "focus": "Upper Body Burn",
                "muscle_groups": ["Chest", "Shoulders", "Triceps", "Back"],
                "exercises": [
                    {"name": "Push-up variations",  "sets": "4", "reps": "12 reps", "note": "Chest, triceps, shoulders"},
                    {"name": "Pike push-ups",       "sets": "3", "reps": "10 reps", "note": "Anterior deltoids"},
                    {"name": "Tricep dips (chair)", "sets": "3", "reps": "12 reps", "note": "Triceps, lower chest"},
                    {"name": "Superman pulls",      "sets": "3", "reps": "12 reps", "note": "Lats, lower back"},
                    {"name": "Arm circles burnout", "sets": "2", "reps": "30 sec",  "note": "Rotator cuff, deltoids endurance"},
                ],
            },
            {
                "day": "Day 4", "focus": "Full Body Burn Circuit",
                "muscle_groups": ["Full Body", "Cardiovascular"],
                "exercises": [
                    {"name": "Box jumps (chair)",       "sets": "4", "reps": "10 reps", "note": "Legs, explosive power"},
                    {"name": "Push-up to rotation",     "sets": "3", "reps": "10 each", "note": "Chest, obliques, core rotation"},
                    {"name": "Speed skaters",           "sets": "4", "reps": "20 reps", "note": "Glutes, abductors, lateral cardio"},
                    {"name": "Plank hold",              "sets": "3", "reps": "45 sec",  "note": "Full core — abs, obliques, glutes"},
                    {"name": "Burpee finisher",         "sets": "1", "reps": "10 reps", "note": "Max effort final push"},
                ],
            },
        ],
        "rest_days": ["Day 5 — Rest", "Day 6 — Active Recovery", "Day 7 — Rest"],
    },

    ("weight_loss", "intermediate", "gym"): {
        "name": "Intermediate Cardio + Weights · Gym",
        "intensity": "MEDIUM",
        "sessions_per_week": 4,
        "days": [
            {
                "day": "Day 1", "focus": "Lower Body + Cardio",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings", "Cardiovascular"],
                "exercises": [
                    {"name": "Treadmill intervals (1min run/1min walk)", "sets": "1", "reps": "20 min",  "note": "Cardiovascular fat burn"},
                    {"name": "Goblet squat",            "sets": "4", "reps": "12 reps", "note": "Quads, glutes, core"},
                    {"name": "Romanian deadlift",       "sets": "3", "reps": "10 reps", "note": "Hamstrings, glutes"},
                    {"name": "Leg press",               "sets": "3", "reps": "12 reps", "note": "Quad volume"},
                    {"name": "Kettlebell swings",       "sets": "3", "reps": "15 reps", "note": "Glutes, hamstrings, cardio"},
                ],
            },
            {
                "day": "Day 2", "focus": "Push — Chest, Shoulders, Triceps",
                "muscle_groups": ["Chest", "Anterior Deltoids", "Triceps"],
                "exercises": [
                    {"name": "Dumbbell bench press",    "sets": "4", "reps": "12 reps", "note": "Pectorals, triceps"},
                    {"name": "Incline dumbbell press",  "sets": "3", "reps": "10 reps", "note": "Upper chest"},
                    {"name": "Lateral raises",          "sets": "3", "reps": "12 reps", "note": "Medial deltoids — shoulder width"},
                    {"name": "Cable tricep pushdown",   "sets": "3", "reps": "12 reps", "note": "Triceps"},
                    {"name": "Battle ropes",            "sets": "3", "reps": "30 sec",  "note": "Shoulders, cardio, grip"},
                ],
            },
            {
                "day": "Day 3", "focus": "Pull — Back & Biceps",
                "muscle_groups": ["Lats", "Rhomboids", "Biceps", "Rear Deltoids"],
                "exercises": [
                    {"name": "Lat pulldown",            "sets": "4", "reps": "12 reps", "note": "Lats, outer back width"},
                    {"name": "Seated cable row",        "sets": "3", "reps": "12 reps", "note": "Mid-back, rhomboids"},
                    {"name": "Dumbbell bicep curl",     "sets": "3", "reps": "12 reps", "note": "Biceps brachii"},
                    {"name": "Face pulls",              "sets": "3", "reps": "15 reps", "note": "Rear deltoids, rotator cuff"},
                    {"name": "Rowing machine sprint",   "sets": "3", "reps": "45 sec",  "note": "Full back + cardio"},
                ],
            },
            {
                "day": "Day 4", "focus": "Full Body Circuit + Core",
                "muscle_groups": ["Full Body", "Core", "Cardiovascular"],
                "exercises": [
                    {"name": "Dumbbell thrusters",      "sets": "4", "reps": "10 reps",          "note": "Quads, glutes, shoulders"},
                    {"name": "Cable woodchop",          "sets": "3", "reps": "12 each",          "note": "Obliques, core rotation"},
                    {"name": "Treadmill sprint",        "sets": "5", "reps": "30 sec on/30 off", "note": "Peak fat burn"},
                    {"name": "Hanging leg raise",       "sets": "3", "reps": "12 reps",          "note": "Lower abs, hip flexors"},
                    {"name": "Plank variations",        "sets": "3", "reps": "45 sec",           "note": "Full core stability"},
                ],
            },
        ],
        "rest_days": ["Day 5 — Rest", "Day 6 — Light Walk", "Day 7 — Rest"],
    },

    ("weight_loss", "advanced", "gym"): {
        "name": "Advanced Shred · Gym — 5 Days",
        "intensity": "HIGH",
        "sessions_per_week": 5,
        "days": [
            {
                "day": "Day 1", "focus": "Heavy Legs + Cardio Finisher",
                "muscle_groups": ["Quads", "Hamstrings", "Glutes", "Calves"],
                "exercises": [
                    {"name": "Barbell back squat",          "sets": "5", "reps": "8 reps",  "note": "Primary quad and glute driver"},
                    {"name": "Romanian deadlift",           "sets": "4", "reps": "8 reps",  "note": "Hamstrings, glutes"},
                    {"name": "Walking lunges (barbell)",    "sets": "3", "reps": "10 each", "note": "Quads, glutes, balance"},
                    {"name": "Leg press 21s",               "sets": "3", "reps": "21 reps", "note": "Full quad range technique"},
                    {"name": "Sprint intervals",            "sets": "1", "reps": "10 min",  "note": "HIIT cardio finisher"},
                ],
            },
            {
                "day": "Day 2", "focus": "Chest & Triceps",
                "muscle_groups": ["Chest", "Triceps", "Anterior Deltoids"],
                "exercises": [
                    {"name": "Barbell bench press",         "sets": "5", "reps": "6 reps",  "note": "Pectorals, triceps — heavy"},
                    {"name": "Incline dumbbell press",      "sets": "4", "reps": "8 reps",  "note": "Upper chest"},
                    {"name": "Cable fly (lower)",           "sets": "3", "reps": "12 reps", "note": "Inner chest, lower pec"},
                    {"name": "Skull crushers",              "sets": "3", "reps": "10 reps", "note": "Long head triceps"},
                    {"name": "Tricep dips (weighted)",      "sets": "3", "reps": "10 reps", "note": "Overall triceps"},
                ],
            },
            {
                "day": "Day 3", "focus": "Back & Biceps",
                "muscle_groups": ["Lats", "Mid-Back", "Biceps", "Rear Deltoids"],
                "exercises": [
                    {"name": "Weighted pull-ups",           "sets": "5", "reps": "6 reps",  "note": "Lats, biceps, rear delt"},
                    {"name": "Barbell bent-over row",       "sets": "4", "reps": "8 reps",  "note": "Mid-back, rhomboids"},
                    {"name": "Single-arm dumbbell row",     "sets": "3", "reps": "10 each", "note": "Lats, teres major"},
                    {"name": "EZ-bar curl",                 "sets": "3", "reps": "10 reps", "note": "Biceps brachii"},
                    {"name": "Face pulls",                  "sets": "3", "reps": "15 reps", "note": "Rear deltoids, external rotators"},
                ],
            },
            {
                "day": "Day 4", "focus": "Shoulders & Core",
                "muscle_groups": ["Deltoids", "Traps", "Core", "Obliques"],
                "exercises": [
                    {"name": "Barbell overhead press",      "sets": "4", "reps": "8 reps",  "note": "All 3 heads of deltoid"},
                    {"name": "Arnold press",                "sets": "3", "reps": "10 reps", "note": "Full deltoid rotation"},
                    {"name": "Lateral raises (cable)",      "sets": "4", "reps": "12 reps", "note": "Medial deltoids — width"},
                    {"name": "Ab wheel rollout",            "sets": "4", "reps": "10 reps", "note": "Deep core, hip flexors"},
                    {"name": "Hanging oblique raises",      "sets": "3", "reps": "12 each", "note": "Obliques"},
                ],
            },
            {
                "day": "Day 5", "focus": "HIIT + Full Body Power",
                "muscle_groups": ["Full Body", "Cardiovascular"],
                "exercises": [
                    {"name": "Deadlifts",                   "sets": "4", "reps": "6 reps",  "note": "Full posterior chain"},
                    {"name": "Box jumps",                   "sets": "4", "reps": "10 reps", "note": "Explosive legs, cardio"},
                    {"name": "Sled push",                   "sets": "4", "reps": "20 m",    "note": "Full body, cardio, quads"},
                    {"name": "Battle ropes",                "sets": "4", "reps": "30 sec",  "note": "Shoulders, cardio, core"},
                    {"name": "Treadmill sprint finisher",   "sets": "1", "reps": "10 min",  "note": "Seal the calorie burn"},
                ],
            },
        ],
        "rest_days": ["Day 6 — Active Recovery / Yoga", "Day 7 — Rest"],
    },

    ("weight_loss", "advanced", "home"): {
        "name": "Advanced Home Shred — 5 Days",
        "intensity": "HIGH",
        "sessions_per_week": 5,
        "days": [
            {
                "day": "Day 1", "focus": "Explosive Lower Body",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings"],
                "exercises": [
                    {"name": "Jump squats",                 "sets": "5", "reps": "12 reps", "note": "Explosive quads, glutes"},
                    {"name": "Pistol squat (assisted)",     "sets": "4", "reps": "8 each",  "note": "Single-leg quad, balance"},
                    {"name": "Nordic curl",                 "sets": "3", "reps": "6 reps",  "note": "Hamstrings — eccentric loading"},
                    {"name": "Lateral jump burpees",        "sets": "4", "reps": "10 reps", "note": "Full body, lateral power"},
                    {"name": "Wall sit hold",               "sets": "3", "reps": "45 sec",  "note": "Isometric quad burn"},
                ],
            },
            {
                "day": "Day 2", "focus": "Push — Chest & Shoulders",
                "muscle_groups": ["Chest", "Shoulders", "Triceps"],
                "exercises": [
                    {"name": "Archer push-ups",             "sets": "4", "reps": "10 each", "note": "Unilateral chest focus"},
                    {"name": "Pike push-ups",               "sets": "4", "reps": "12 reps", "note": "Anterior deltoids overhead strength"},
                    {"name": "Tricep push-ups",             "sets": "3", "reps": "12 reps", "note": "Triceps, inner chest"},
                    {"name": "Wide to narrow push-up",      "sets": "3", "reps": "10 reps", "note": "Full pec range"},
                    {"name": "Shoulder tap plank",          "sets": "3", "reps": "20 total","note": "Core + shoulder stability"},
                ],
            },
            {
                "day": "Day 3", "focus": "Pull — Back & Biceps",
                "muscle_groups": ["Lats", "Biceps", "Mid-Back"],
                "exercises": [
                    {"name": "Doorframe rows",              "sets": "4", "reps": "12 reps", "note": "Lats, biceps"},
                    {"name": "Superman pulls",              "sets": "4", "reps": "15 reps", "note": "Lower/mid back, glutes"},
                    {"name": "Towel bicep curl (door)",     "sets": "3", "reps": "12 each", "note": "Biceps"},
                    {"name": "Reverse snow angels (prone)", "sets": "3", "reps": "15 reps", "note": "Rear deltoids, traps"},
                    {"name": "Dead hang (pull-up bar)",     "sets": "3", "reps": "30 sec",  "note": "Grip strength, lat stretch"},
                ],
            },
            {
                "day": "Day 4", "focus": "Core & HIIT",
                "muscle_groups": ["Abs", "Obliques", "Cardiovascular"],
                "exercises": [
                    {"name": "Burpees",                     "sets": "5", "reps": "10 reps", "note": "Full body cardio"},
                    {"name": "V-sit hold",                  "sets": "4", "reps": "30 sec",  "note": "Deep abs, hip flexors"},
                    {"name": "Oblique mountain climbers",   "sets": "4", "reps": "20 total","note": "Obliques + cardio"},
                    {"name": "High knees sprint",           "sets": "5", "reps": "30 sec",  "note": "Cardio, quads"},
                    {"name": "Dragon flag",                 "sets": "3", "reps": "5 reps",  "note": "Full core chain"},
                ],
            },
            {
                "day": "Day 5", "focus": "Full Body Burn Circuit",
                "muscle_groups": ["Full Body", "Cardiovascular"],
                "exercises": [
                    {"name": "Plyometric lunges",           "sets": "4", "reps": "20 total","note": "Legs, cardio"},
                    {"name": "Diamond push-ups",            "sets": "3", "reps": "12 reps", "note": "Triceps, inner chest"},
                    {"name": "Speed skaters",               "sets": "4", "reps": "20 reps", "note": "Glutes, lateral cardio"},
                    {"name": "Plank to push-up",            "sets": "3", "reps": "10 reps", "note": "Core, triceps"},
                    {"name": "Burpee pull-ups",             "sets": "4", "reps": "8 reps",  "note": "Full body finisher"},
                ],
            },
        ],
        "rest_days": ["Day 6 — Yoga / Stretching", "Day 7 — Rest"],
    },

    # ── MUSCLE GAIN · GYM ─────────────────────────────────────
    ("muscle_gain", "beginner", "gym"): {
        "name": "Beginner Strength · Gym — Full Body 3×",
        "intensity": "MEDIUM",
        "sessions_per_week": 3,
        "days": [
            {
                "day": "Day 1", "focus": "Full Body A — Squat Focus",
                "muscle_groups": ["Quads", "Chest", "Back", "Core"],
                "exercises": [
                    {"name": "Barbell back squat",          "sets": "3", "reps": "10 reps", "note": "Quads, glutes — learn the pattern first"},
                    {"name": "Dumbbell bench press",        "sets": "3", "reps": "10 reps", "note": "Chest, anterior deltoids, triceps"},
                    {"name": "Lat pulldown",                "sets": "3", "reps": "12 reps", "note": "Lats, biceps — wide grip"},
                    {"name": "Dumbbell shoulder press",     "sets": "3", "reps": "10 reps", "note": "Deltoids"},
                    {"name": "Plank hold",                  "sets": "3", "reps": "30 sec",  "note": "Core stability"},
                ],
            },
            {
                "day": "Day 2", "focus": "Full Body B — Hinge Focus",
                "muscle_groups": ["Hamstrings", "Back", "Biceps", "Shoulders"],
                "exercises": [
                    {"name": "Dumbbell deadlift",           "sets": "3", "reps": "8 reps",  "note": "Hamstrings, glutes, full posterior chain"},
                    {"name": "Incline dumbbell press",      "sets": "3", "reps": "10 reps", "note": "Upper chest"},
                    {"name": "Seated cable row",            "sets": "3", "reps": "12 reps", "note": "Mid-back, rhomboids"},
                    {"name": "Lateral raises",              "sets": "3", "reps": "12 reps", "note": "Medial deltoids"},
                    {"name": "Dumbbell bicep curl",         "sets": "3", "reps": "12 reps", "note": "Biceps brachii"},
                ],
            },
            {
                "day": "Day 3", "focus": "Full Body C — Lunge & Push/Pull",
                "muscle_groups": ["Glutes", "Legs", "Chest", "Back"],
                "exercises": [
                    {"name": "Dumbbell reverse lunge",      "sets": "3", "reps": "10 each", "note": "Quads, glutes, balance"},
                    {"name": "Cable chest fly",             "sets": "3", "reps": "12 reps", "note": "Pec stretch and contraction"},
                    {"name": "Assisted pull-up or ring row","sets": "3", "reps": "8 reps",  "note": "Lats, biceps"},
                    {"name": "Leg press",                   "sets": "3", "reps": "12 reps", "note": "Quads — extra leg volume"},
                    {"name": "Cable tricep pushdown",       "sets": "3", "reps": "12 reps", "note": "Triceps"},
                ],
            },
        ],
        "rest_days": ["Day 4 — Rest", "Day 5 — Rest", "Day 6 — Rest", "Day 7 — Rest"],
    },

    ("muscle_gain", "intermediate", "gym"): {
        "name": "PPL Split · Gym — 4 Days",
        "intensity": "HIGH",
        "sessions_per_week": 4,
        "days": [
            {
                "day": "Day 1", "focus": "Push — Chest, Shoulders, Triceps",
                "muscle_groups": ["Chest", "Anterior Deltoids", "Medial Deltoids", "Triceps"],
                "exercises": [
                    {"name": "Barbell bench press",         "sets": "4", "reps": "8 reps",  "note": "Primary chest builder"},
                    {"name": "Incline dumbbell press",      "sets": "4", "reps": "10 reps", "note": "Upper chest"},
                    {"name": "Overhead barbell press",      "sets": "3", "reps": "8 reps",  "note": "Full deltoid development"},
                    {"name": "Cable lateral raise",         "sets": "3", "reps": "12 reps", "note": "Medial deltoid width"},
                    {"name": "Tricep skull crusher",        "sets": "3", "reps": "10 reps", "note": "Long head triceps"},
                ],
            },
            {
                "day": "Day 2", "focus": "Pull — Back & Biceps",
                "muscle_groups": ["Lats", "Rhomboids", "Rear Deltoids", "Biceps", "Traps"],
                "exercises": [
                    {"name": "Weighted pull-ups",           "sets": "4", "reps": "6 reps",  "note": "Lats, biceps — heavy"},
                    {"name": "Barbell bent-over row",       "sets": "4", "reps": "8 reps",  "note": "Mid-back, rhomboids"},
                    {"name": "Cable face pull",             "sets": "3", "reps": "15 reps", "note": "Rear delt, external rotators"},
                    {"name": "Incline dumbbell curl",       "sets": "3", "reps": "10 reps", "note": "Long head bicep peak"},
                    {"name": "Barbell shrug",               "sets": "3", "reps": "12 reps", "note": "Upper traps"},
                ],
            },
            {
                "day": "Day 3", "focus": "Legs — Quad Dominant",
                "muscle_groups": ["Quads", "Glutes", "Calves", "Core"],
                "exercises": [
                    {"name": "Barbell back squat",          "sets": "5", "reps": "6 reps",  "note": "Primary quad and glute driver"},
                    {"name": "Leg press",                   "sets": "4", "reps": "10 reps", "note": "Quad volume"},
                    {"name": "Leg extension",               "sets": "3", "reps": "12 reps", "note": "Quad isolation — VMO focus"},
                    {"name": "Standing calf raise",         "sets": "4", "reps": "15 reps", "note": "Gastrocnemius"},
                    {"name": "Ab wheel rollout",            "sets": "3", "reps": "10 reps", "note": "Core, hip flexors"},
                ],
            },
            {
                "day": "Day 4", "focus": "Legs — Posterior + Arms",
                "muscle_groups": ["Hamstrings", "Glutes", "Biceps", "Triceps"],
                "exercises": [
                    {"name": "Romanian deadlift",           "sets": "4", "reps": "8 reps",  "note": "Hamstring stretch + glute"},
                    {"name": "Lying leg curl",              "sets": "4", "reps": "12 reps", "note": "Hamstrings isolation"},
                    {"name": "Hip thrust (barbell)",        "sets": "4", "reps": "10 reps", "note": "Glutes — maximum activation"},
                    {"name": "Barbell curl",                "sets": "3", "reps": "10 reps", "note": "Biceps brachii"},
                    {"name": "Overhead tricep extension",   "sets": "3", "reps": "12 reps", "note": "Triceps long head"},
                ],
            },
        ],
        "rest_days": ["Day 5 — Rest", "Day 6 — Light Cardio / Abs", "Day 7 — Rest"],
    },

    ("muscle_gain", "advanced", "gym"): {
        "name": "Advanced Hypertrophy · Gym — 5 Days",
        "intensity": "HIGH",
        "sessions_per_week": 5,
        "days": [
            {
                "day": "Day 1", "focus": "Chest + Triceps",
                "muscle_groups": ["Pectorals", "Triceps", "Anterior Deltoids"],
                "exercises": [
                    {"name": "Barbell bench press",                     "sets": "5", "reps": "5 reps",    "note": "Heavy — pec, tricep, front delt"},
                    {"name": "Incline barbell press",                   "sets": "4", "reps": "8 reps",    "note": "Upper pec emphasis"},
                    {"name": "Weighted dips",                           "sets": "4", "reps": "8 reps",    "note": "Lower pec, triceps"},
                    {"name": "Cable fly superset push-ups",             "sets": "3", "reps": "12+failure","note": "Chest pump superset"},
                    {"name": "Tricep pushdown + overhead ext",          "sets": "3", "reps": "10+10",     "note": "Tricep all heads superset"},
                ],
            },
            {
                "day": "Day 2", "focus": "Back + Biceps",
                "muscle_groups": ["Lats", "Mid-Back", "Biceps", "Rear Deltoids"],
                "exercises": [
                    {"name": "Weighted pull-ups",                       "sets": "5", "reps": "5 reps",  "note": "Heavy lat work"},
                    {"name": "Pendlay row",                             "sets": "4", "reps": "6 reps",  "note": "Explosive mid-back"},
                    {"name": "T-bar row",                               "sets": "3", "reps": "10 reps", "note": "Lat thickness"},
                    {"name": "Hammer curl + preacher curl superset",    "sets": "3", "reps": "10+10",   "note": "Full bicep volume"},
                    {"name": "Reverse fly (cable)",                     "sets": "3", "reps": "15 reps", "note": "Rear deltoids"},
                ],
            },
            {
                "day": "Day 3", "focus": "Legs — Quad + Glute",
                "muscle_groups": ["Quads", "Glutes", "Abductors", "Core"],
                "exercises": [
                    {"name": "Barbell back squat",          "sets": "5", "reps": "5 reps",    "note": "Heavy compound"},
                    {"name": "Hack squat machine",          "sets": "4", "reps": "10 reps",   "note": "Quad sweep"},
                    {"name": "Bulgarian split squat",       "sets": "4", "reps": "8 each",    "note": "Glutes, quads unilateral"},
                    {"name": "Leg extension drop set",      "sets": "3", "reps": "12→10→8",   "note": "Quad burnout"},
                    {"name": "Hip abduction machine",       "sets": "3", "reps": "15 reps",   "note": "Glute medius"},
                ],
            },
            {
                "day": "Day 4", "focus": "Shoulders + Traps",
                "muscle_groups": ["All Deltoid Heads", "Traps", "Rotator Cuff"],
                "exercises": [
                    {"name": "Seated barbell overhead press",           "sets": "5", "reps": "6 reps",  "note": "All delt heads + traps"},
                    {"name": "Arnold press",                            "sets": "4", "reps": "10 reps", "note": "Full rotation deltoid"},
                    {"name": "Cable lateral raise drop set",            "sets": "4", "reps": "12→10",   "note": "Medial delt width"},
                    {"name": "Barbell shrug + upright row superset",    "sets": "3", "reps": "10+10",   "note": "Upper traps"},
                    {"name": "Band external rotation",                  "sets": "3", "reps": "15 each", "note": "Rotator cuff health"},
                ],
            },
            {
                "day": "Day 5", "focus": "Posterior Chain + Power",
                "muscle_groups": ["Hamstrings", "Glutes", "Calves", "Spinal Erectors"],
                "exercises": [
                    {"name": "Conventional deadlift",                   "sets": "5", "reps": "5 reps",  "note": "Full posterior chain"},
                    {"name": "Romanian deadlift",                       "sets": "4", "reps": "8 reps",  "note": "Hamstring stretch overload"},
                    {"name": "Barbell hip thrust",                      "sets": "4", "reps": "10 reps", "note": "Glute max contraction"},
                    {"name": "Seated leg curl drop set",                "sets": "3", "reps": "12→10",   "note": "Hamstring isolation"},
                    {"name": "Seated + standing calf raise superset",   "sets": "4", "reps": "12+15",   "note": "Soleus + gastrocnemius"},
                ],
            },
        ],
        "rest_days": ["Day 6 — Active Recovery", "Day 7 — Rest"],
    },

    ("muscle_gain", "beginner", "home"): {
        "name": "Beginner Bodyweight Strength · Home",
        "intensity": "LOW",
        "sessions_per_week": 3,
        "days": [
            {
                "day": "Day 1", "focus": "Push — Chest & Triceps",
                "muscle_groups": ["Chest", "Triceps", "Anterior Deltoids"],
                "exercises": [
                    {"name": "Standard push-ups",       "sets": "3", "reps": "10 reps", "note": "Chest, triceps, front shoulder"},
                    {"name": "Wide push-ups",           "sets": "3", "reps": "10 reps", "note": "Outer chest emphasis"},
                    {"name": "Tricep dips (chair)",     "sets": "3", "reps": "10 reps", "note": "Triceps"},
                    {"name": "Incline push-ups",        "sets": "3", "reps": "12 reps", "note": "Lower chest"},
                    {"name": "Shoulder tap plank",      "sets": "3", "reps": "20 total","note": "Core, stabilisers"},
                ],
            },
            {
                "day": "Day 2", "focus": "Legs & Glutes",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings", "Calves"],
                "exercises": [
                    {"name": "Bodyweight squat",        "sets": "3", "reps": "15 reps", "note": "Quads, glutes"},
                    {"name": "Glute bridge",            "sets": "3", "reps": "15 reps", "note": "Glutes, hamstrings"},
                    {"name": "Reverse lunge",           "sets": "3", "reps": "10 each", "note": "Quads, glutes, balance"},
                    {"name": "Wall sit",                "sets": "3", "reps": "30 sec",  "note": "Isometric quad"},
                    {"name": "Calf raises",             "sets": "3", "reps": "20 reps", "note": "Gastrocnemius, soleus"},
                ],
            },
            {
                "day": "Day 3", "focus": "Pull & Core",
                "muscle_groups": ["Back", "Biceps", "Abs", "Obliques"],
                "exercises": [
                    {"name": "Inverted row (table)",    "sets": "3", "reps": "8 reps",  "note": "Lats, mid-back, biceps"},
                    {"name": "Superman hold",           "sets": "3", "reps": "12 reps", "note": "Lower back, glutes"},
                    {"name": "Doorframe row",           "sets": "3", "reps": "10 reps", "note": "Lats, rear deltoids"},
                    {"name": "Crunches",                "sets": "3", "reps": "15 reps", "note": "Upper abs"},
                    {"name": "Bicycle crunches",        "sets": "3", "reps": "20 total","note": "Obliques"},
                ],
            },
        ],
        "rest_days": ["Day 4 — Rest", "Day 5 — Rest", "Day 6 — Rest", "Day 7 — Rest"],
    },

    ("muscle_gain", "intermediate", "home"): {
        "name": "Intermediate Calisthenics · Home — 4 Days",
        "intensity": "HIGH",
        "sessions_per_week": 4,
        "days": [
            {
                "day": "Day 1", "focus": "Push — Chest, Shoulders, Triceps",
                "muscle_groups": ["Chest", "Shoulders", "Triceps"],
                "exercises": [
                    {"name": "Diamond push-ups",                    "sets": "4", "reps": "10 reps", "note": "Triceps + inner chest"},
                    {"name": "Pike push-ups",                       "sets": "4", "reps": "10 reps", "note": "Anterior deltoids"},
                    {"name": "Archer push-ups",                     "sets": "3", "reps": "8 each",  "note": "Unilateral chest"},
                    {"name": "Wide push-up slow descent",           "sets": "3", "reps": "10 reps", "note": "Chest time under tension"},
                    {"name": "Chair tricep dips (feet elevated)",   "sets": "3", "reps": "12 reps", "note": "Heavy tricep load"},
                ],
            },
            {
                "day": "Day 2", "focus": "Pull — Back & Biceps",
                "muscle_groups": ["Lats", "Back", "Biceps"],
                "exercises": [
                    {"name": "Pull-up (bar or doorframe)",  "sets": "4", "reps": "6 reps",  "note": "Lats, biceps"},
                    {"name": "Australian row (table)",      "sets": "4", "reps": "10 reps", "note": "Mid-back, rhomboids"},
                    {"name": "Towel bicep curl (door)",     "sets": "3", "reps": "12 reps", "note": "Biceps"},
                    {"name": "Prone Y-T-W raises",          "sets": "3", "reps": "12 reps", "note": "Rear delts, traps"},
                    {"name": "Dead hang",                   "sets": "3", "reps": "30 sec",  "note": "Grip, lat stretch, decompression"},
                ],
            },
            {
                "day": "Day 3", "focus": "Legs — Quad & Glute Power",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings"],
                "exercises": [
                    {"name": "Jump squats",                         "sets": "4", "reps": "12 reps", "note": "Explosive quads, glutes"},
                    {"name": "Pistol squat (assisted)",             "sets": "3", "reps": "6 each",  "note": "Unilateral quad"},
                    {"name": "Nordic curl",                         "sets": "3", "reps": "5 reps",  "note": "Hamstrings eccentric"},
                    {"name": "Single-leg glute bridge",             "sets": "3", "reps": "12 each", "note": "Glute unilateral"},
                    {"name": "Bulgarian split squat (rear on chair)","sets": "3", "reps": "10 each","note": "Quads, glutes"},
                ],
            },
            {
                "day": "Day 4", "focus": "Full Body + Core Power",
                "muscle_groups": ["Full Body", "Core", "Obliques"],
                "exercises": [
                    {"name": "Burpee pull-up",          "sets": "4", "reps": "8 reps",  "note": "Full body"},
                    {"name": "L-sit hold",              "sets": "3", "reps": "20 sec",  "note": "Hip flexors, abs"},
                    {"name": "Plyometric push-up",      "sets": "4", "reps": "8 reps",  "note": "Explosive chest"},
                    {"name": "Hanging knee raise",      "sets": "3", "reps": "12 reps", "note": "Lower abs"},
                    {"name": "Hollow body hold",        "sets": "3", "reps": "30 sec",  "note": "Deep core"},
                ],
            },
        ],
        "rest_days": ["Day 5 — Rest", "Day 6 — Stretching", "Day 7 — Rest"],
    },

    ("muscle_gain", "advanced", "home"): {
        "name": "Advanced Calisthenics · Home — 5 Days",
        "intensity": "HIGH",
        "sessions_per_week": 5,
        "days": [
            {
                "day": "Day 1", "focus": "Push Power",
                "muscle_groups": ["Chest", "Triceps", "Shoulders"],
                "exercises": [
                    {"name": "One-arm push-up progression",     "sets": "5", "reps": "5 each",  "note": "Max chest/tricep strength"},
                    {"name": "Handstand push-up (wall)",        "sets": "4", "reps": "6 reps",  "note": "Shoulders, triceps"},
                    {"name": "Planche lean hold",               "sets": "4", "reps": "20 sec",  "note": "Anterior deltoids, core"},
                    {"name": "Clap push-ups",                   "sets": "3", "reps": "10 reps", "note": "Explosive chest power"},
                    {"name": "Ring/handle push-up",             "sets": "3", "reps": "10 reps", "note": "Chest instability work"},
                ],
            },
            {
                "day": "Day 2", "focus": "Pull Strength",
                "muscle_groups": ["Lats", "Biceps", "Mid-Back"],
                "exercises": [
                    {"name": "Weighted pull-up (backpack)",     "sets": "5", "reps": "5 reps",  "note": "Lats, biceps — heavy"},
                    {"name": "Muscle-up practice",              "sets": "4", "reps": "3 reps",  "note": "Full pull + dip transition"},
                    {"name": "Archer pull-up",                  "sets": "3", "reps": "5 each",  "note": "Unilateral lat"},
                    {"name": "Front lever progression",         "sets": "4", "reps": "10 sec",  "note": "Full lat isometric"},
                    {"name": "Typewriter pull-up",              "sets": "3", "reps": "6 total", "note": "Lats full range of motion"},
                ],
            },
            {
                "day": "Day 3", "focus": "Legs — Max Strength",
                "muscle_groups": ["Quads", "Hamstrings", "Glutes", "Calves"],
                "exercises": [
                    {"name": "Pistol squat (full)",             "sets": "5", "reps": "6 each",  "note": "Full quad, glute strength"},
                    {"name": "Nordic curl",                     "sets": "4", "reps": "6 reps",  "note": "Eccentric hamstring"},
                    {"name": "Shrimp squat",                    "sets": "3", "reps": "6 each",  "note": "Quads, hip flexors"},
                    {"name": "Single-leg calf raise",           "sets": "4", "reps": "15 reps", "note": "Calves"},
                    {"name": "Plyometric lunge",                "sets": "4", "reps": "10 reps", "note": "Power, cardio"},
                ],
            },
            {
                "day": "Day 4", "focus": "Core — Elite Level",
                "muscle_groups": ["Abs", "Obliques", "Hip Flexors", "Spinal Erectors"],
                "exercises": [
                    {"name": "Dragon flag",                     "sets": "5", "reps": "5 reps",  "note": "Full core chain"},
                    {"name": "Windshield wipers (hanging)",     "sets": "4", "reps": "10 total","note": "Obliques, hip flexors"},
                    {"name": "Ab wheel rollout (standing)",     "sets": "3", "reps": "8 reps",  "note": "Deep core"},
                    {"name": "L-sit to tuck planche",           "sets": "3", "reps": "5 reps",  "note": "Core + shoulder transition"},
                    {"name": "Hollow body rock",                "sets": "3", "reps": "20 reps", "note": "Deep abs"},
                ],
            },
            {
                "day": "Day 5", "focus": "Full Body Skill + Power",
                "muscle_groups": ["Full Body"],
                "exercises": [
                    {"name": "Burpee pull-up",                  "sets": "5", "reps": "8 reps",  "note": "Full body cardio + pull"},
                    {"name": "Handstand hold",                  "sets": "4", "reps": "20 sec",  "note": "Shoulder stability"},
                    {"name": "Dip + L-sit (parallel bars)",     "sets": "3", "reps": "8 reps",  "note": "Triceps + core"},
                    {"name": "Sprint intervals",                "sets": "5", "reps": "30 sec",  "note": "Cardio endurance"},
                    {"name": "Jump squat to pull-up",           "sets": "4", "reps": "6 reps",  "note": "Full body explosive"},
                ],
            },
        ],
        "rest_days": ["Day 6 — Mobility & Yoga", "Day 7 — Rest"],
    },

    # ── MAINTAIN ──────────────────────────────────────────────
    ("maintain", "beginner", "home"): {
        "name": "Maintenance · Home — 3 Days",
        "intensity": "LOW",
        "sessions_per_week": 3,
        "days": [
            {
                "day": "Day 1", "focus": "Full Body Mobility + Light Cardio",
                "muscle_groups": ["Full Body", "Flexibility", "Cardiovascular"],
                "exercises": [
                    {"name": "Yoga sun salutations",    "sets": "3", "reps": "5 rounds","note": "Full body, flexibility, breathing"},
                    {"name": "Bodyweight squats",       "sets": "3", "reps": "12 reps", "note": "Quads, glutes"},
                    {"name": "Push-ups",                "sets": "3", "reps": "10 reps", "note": "Chest, triceps"},
                    {"name": "Walking in place",        "sets": "1", "reps": "10 min",  "note": "Light cardio"},
                    {"name": "Full-body stretch",       "sets": "1", "reps": "5 min",   "note": "Flexibility cool-down"},
                ],
            },
            {
                "day": "Day 2", "focus": "Lower Body Tone",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings", "Core"],
                "exercises": [
                    {"name": "Glute bridges",           "sets": "3", "reps": "15 reps", "note": "Glutes, hamstrings"},
                    {"name": "Side-lying leg raises",   "sets": "3", "reps": "12 each", "note": "Hip abductors"},
                    {"name": "Reverse lunge",           "sets": "3", "reps": "10 each", "note": "Quads, glutes, balance"},
                    {"name": "Plank hold",              "sets": "3", "reps": "30 sec",  "note": "Core"},
                    {"name": "Calf raises",             "sets": "3", "reps": "15 reps", "note": "Calves"},
                ],
            },
            {
                "day": "Day 3", "focus": "Upper Body + Core",
                "muscle_groups": ["Chest", "Shoulders", "Back", "Core"],
                "exercises": [
                    {"name": "Incline push-ups",                "sets": "3", "reps": "12 reps", "note": "Chest, shoulders"},
                    {"name": "Superman hold",                   "sets": "3", "reps": "12 reps", "note": "Lower back"},
                    {"name": "Side plank",                      "sets": "3", "reps": "25 sec each","note": "Obliques"},
                    {"name": "Shoulder circles + arm swings",   "sets": "2", "reps": "20 each", "note": "Shoulder mobility"},
                    {"name": "Cat-cow stretch",                 "sets": "1", "reps": "10 reps", "note": "Spine mobility"},
                ],
            },
        ],
        "rest_days": ["Day 4 — Rest", "Day 5 — Rest", "Day 6 — Rest", "Day 7 — Rest"],
    },

    ("maintain", "intermediate", "gym"): {
        "name": "Maintenance · Gym — 3 Days Mixed",
        "intensity": "MEDIUM",
        "sessions_per_week": 3,
        "days": [
            {
                "day": "Day 1", "focus": "Upper Body + Cardio",
                "muscle_groups": ["Chest", "Back", "Shoulders", "Cardiovascular"],
                "exercises": [
                    {"name": "Elliptical",              "sets": "1", "reps": "20 min",  "note": "Moderate cardio warm-up"},
                    {"name": "Dumbbell chest press",    "sets": "3", "reps": "12 reps", "note": "Chest, triceps"},
                    {"name": "Seated cable row",        "sets": "3", "reps": "12 reps", "note": "Mid-back, rhomboids"},
                    {"name": "Lateral raises",          "sets": "3", "reps": "12 reps", "note": "Medial deltoids"},
                    {"name": "Full-body stretch",       "sets": "1", "reps": "10 min",  "note": "Flexibility"},
                ],
            },
            {
                "day": "Day 2", "focus": "Lower Body + Core",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings", "Core"],
                "exercises": [
                    {"name": "Leg press",               "sets": "3", "reps": "12 reps", "note": "Quads, glutes"},
                    {"name": "Leg curl",                "sets": "3", "reps": "12 reps", "note": "Hamstrings"},
                    {"name": "Hip thrust",              "sets": "3", "reps": "12 reps", "note": "Glutes"},
                    {"name": "Cable crunch",            "sets": "3", "reps": "15 reps", "note": "Abs"},
                    {"name": "Calf raises",             "sets": "3", "reps": "15 reps", "note": "Calves"},
                ],
            },
            {
                "day": "Day 3", "focus": "Full Body Circuit",
                "muscle_groups": ["Full Body", "Cardiovascular"],
                "exercises": [
                    {"name": "Rowing machine",          "sets": "1", "reps": "10 min",  "note": "Full body warm-up"},
                    {"name": "Goblet squat",            "sets": "3", "reps": "12 reps", "note": "Quads, core"},
                    {"name": "Dumbbell shoulder press", "sets": "3", "reps": "10 reps", "note": "Deltoids"},
                    {"name": "Lat pulldown",            "sets": "3", "reps": "12 reps", "note": "Lats"},
                    {"name": "Treadmill walk",          "sets": "1", "reps": "15 min",  "note": "Light cardio cool-down"},
                ],
            },
        ],
        "rest_days": ["Day 4 — Rest", "Day 5 — Rest", "Day 6 — Walk/Swim", "Day 7 — Rest"],
    },

    ("maintain", "advanced", "gym"): {
        "name": "Active Maintenance · Gym — 4 Days",
        "intensity": "MEDIUM",
        "sessions_per_week": 4,
        "days": [
            {
                "day": "Day 1", "focus": "Strength — Upper Pull",
                "muscle_groups": ["Lats", "Biceps", "Rear Deltoids", "Traps"],
                "exercises": [
                    {"name": "Weighted pull-ups",       "sets": "4", "reps": "6 reps",  "note": "Lats, biceps"},
                    {"name": "Barbell row",             "sets": "4", "reps": "6 reps",  "note": "Mid-back"},
                    {"name": "Face pulls",              "sets": "3", "reps": "15 reps", "note": "Rear deltoids, rotator cuff"},
                    {"name": "Hammer curls",            "sets": "3", "reps": "10 reps", "note": "Biceps, brachialis"},
                    {"name": "Mobility flow",           "sets": "1", "reps": "10 min",  "note": "Shoulder health"},
                ],
            },
            {
                "day": "Day 2", "focus": "Lower Body — Functional",
                "muscle_groups": ["Quads", "Glutes", "Hamstrings", "Calves"],
                "exercises": [
                    {"name": "Olympic squat (moderate)","sets": "4", "reps": "6 reps",  "note": "Quads, glutes"},
                    {"name": "Romanian deadlift",       "sets": "3", "reps": "8 reps",  "note": "Hamstrings, glutes"},
                    {"name": "Box step-ups (weighted)", "sets": "3", "reps": "10 each", "note": "Unilateral glutes, quads"},
                    {"name": "Calf raises",             "sets": "4", "reps": "15 reps", "note": "Gastrocnemius + soleus"},
                    {"name": "Cycling or swimming",     "sets": "1", "reps": "20 min",  "note": "Active recovery cardio"},
                ],
            },
            {
                "day": "Day 3", "focus": "Strength — Upper Push",
                "muscle_groups": ["Chest", "Shoulders", "Triceps"],
                "exercises": [
                    {"name": "Overhead press",          "sets": "4", "reps": "6 reps",  "note": "All deltoid heads"},
                    {"name": "Weighted dips",           "sets": "4", "reps": "8 reps",  "note": "Chest, triceps"},
                    {"name": "Arnold press",            "sets": "3", "reps": "10 reps", "note": "Full delt rotation"},
                    {"name": "Cable fly",               "sets": "3", "reps": "12 reps", "note": "Chest isolation"},
                    {"name": "Yoga / stretching",       "sets": "1", "reps": "15 min",  "note": "Flexibility maintenance"},
                ],
            },
            {
                "day": "Day 4", "focus": "Sport + Core + Cardio",
                "muscle_groups": ["Full Body", "Core", "Cardiovascular"],
                "exercises": [
                    {"name": "Sport activity",          "sets": "1", "reps": "30 min",  "note": "Tennis, basketball, swimming — your choice"},
                    {"name": "Power cleans (light)",    "sets": "3", "reps": "5 reps",  "note": "Full body power"},
                    {"name": "Ab wheel rollout",        "sets": "3", "reps": "10 reps", "note": "Core"},
                    {"name": "Mobility drills",         "sets": "1", "reps": "15 min",  "note": "Hips, shoulders, spine"},
                    {"name": "Contrast therapy",        "sets": "1", "reps": "5 min",   "note": "Cold/warm shower for recovery"},
                ],
            },
        ],
        "rest_days": ["Day 5 — Rest", "Day 6 — Yoga", "Day 7 — Rest"],
    },
}


# ═══════════════════════════════════════════════════════════════
#  DIET RULES
#  IF goal + diet_preference THEN diet recommendation
# ═══════════════════════════════════════════════════════════════

DIET_RULES = [
    {
        "id": "D01",
        "conditions": {"goal": "muscle_gain", "diet": "high_protein"},
        "label": "High-Protein Muscle-Building",
        "foods": ["Chicken breast", "Eggs & egg whites", "Greek yogurt", "Whey protein", "Brown rice", "Quinoa", "Broccoli", "Sweet potato"],
        "tip": "Aim for 1.6–2.2g protein per kg bodyweight daily. Eat in a 300–500 kcal surplus.",
        "calories": "Surplus (+300–500 kcal/day)",
    },
    {
        "id": "D02",
        "conditions": {"goal": "weight_loss", "diet": "low_calorie"},
        "label": "Low-Calorie Fat-Loss",
        "foods": ["Leafy greens", "Cucumber", "Lean turkey", "White fish", "Oats", "Mixed berries", "Lentils", "Water 2–3L/day"],
        "tip": "300–500 kcal daily deficit. Prioritise whole foods and high-volume, low-calorie meals.",
        "calories": "Deficit (−300–500 kcal/day)",
    },
    {
        "id": "D03",
        "conditions": {"goal": "weight_loss", "diet": "high_protein"},
        "label": "High-Protein Low-Calorie",
        "foods": ["Egg whites", "Canned tuna", "Cottage cheese", "Spinach", "Broccoli", "Chicken salad", "Protein shake", "Zucchini"],
        "tip": "High protein preserves muscle mass while you cut. Keep carbs around workouts.",
        "calories": "Deficit with high protein (−300 kcal/day)",
    },
    {
        "id": "D04",
        "conditions": {"goal": "maintain", "diet": "none"},
        "label": "Balanced Maintenance",
        "foods": ["Mixed vegetables", "Whole grains", "Lean meats", "Fresh fruits", "Nuts & seeds", "Legumes", "Low-fat dairy", "Olive oil"],
        "tip": "Plate method: 50% veg, 25% protein, 25% whole carbs. Eat at your TDEE.",
        "calories": "Maintenance (TDEE)",
    },
    {
        "id": "D05",
        "conditions": {"goal": "maintain", "diet": "high_protein"},
        "label": "High-Protein Maintenance",
        "foods": ["Chicken", "Salmon", "Lentils", "Greek yogurt", "Eggs", "Cottage cheese", "Brown rice", "Vegetables"],
        "tip": "Spread protein across 4–5 meals. Great for holding muscle at maintenance.",
        "calories": "Maintenance (TDEE)",
    },
    {
        "id": "D06",
        "conditions": {"goal": "maintain", "diet": "low_calorie"},
        "label": "Light Balanced Diet",
        "foods": ["Large salads", "Steamed veg", "Grilled fish", "Seasonal fruit", "Herbal teas", "Whole grain bread", "Low-fat yogurt", "Broths"],
        "tip": "Eat mindfully and slowly. Reduces portion size naturally without strict counting.",
        "calories": "Slight deficit or maintenance",
    },
    {
        "id": "D07",
        "conditions": {"goal": "muscle_gain", "diet": "low_calorie"},
        "label": "Lean Bulk Diet",
        "foods": ["Lean beef", "Whole eggs", "Chickpeas", "Oats", "Quinoa", "Sweet potato", "Low-fat milk", "Green veg"],
        "tip": "Lean bulk = only 200–300 kcal surplus. Quality over quantity — minimise fat gain.",
        "calories": "Small surplus (+200–300 kcal/day)",
    },
    {
        "id": "D08",
        "conditions": {"goal": "muscle_gain", "diet": "none"},
        "label": "Standard Muscle Gain Diet",
        "foods": ["Chicken breast", "Whole eggs", "Rice", "Pasta", "Salmon", "Full-fat milk", "Peanut butter", "Bananas"],
        "tip": "Eat enough total calories — muscle gain is impossible without a caloric surplus.",
        "calories": "Surplus (+300–500 kcal/day)",
    },
    {
        "id": "D09",
        "conditions": {"goal": "weight_loss", "diet": "none"},
        "label": "General Weight-Loss Diet",
        "foods": ["Vegetables", "Lean protein", "Whole grains", "Fresh fruits", "Legumes", "Low-fat dairy", "Water 2–3L", "Green tea"],
        "tip": "Cut processed foods and sugary drinks first — biggest impact, least effort.",
        "calories": "Deficit (−300–500 kcal/day)",
    },
]


# ═══════════════════════════════════════════════════════════════
#  CHATBOT RULES
#  IF keyword in message THEN response
# ═══════════════════════════════════════════════════════════════

CHAT_RULES = [
    (["hello", "hi", "hey", "hiya"],
     "Hey! 👋 I'm FitBot. Answer the questions to get your personalised plan, or ask me anything about fitness and diet!"),
    (["how many days", "how often", "sessions per week", "per week"],
     "Your plan shows exactly how many days per week to train. Rest days are just as important — muscles grow during recovery, not the workout!"),
    (["rest", "recovery", "rest day"],
     "Rest days are crucial. Muscles repair and grow on rest days. Active recovery (light walk, yoga, stretching) is perfect on off days."),
    (["protein", "how much protein"],
     "Muscle gain: 1.6–2.2g protein per kg of bodyweight daily. Weight loss: keep protein high (1.2–1.6g/kg) to preserve muscle while cutting."),
    (["calorie", "calories", "deficit", "surplus"],
     "Weight loss: 300–500 kcal deficit daily. Muscle gain: 300–500 kcal surplus. Maintenance: eat at your TDEE (Total Daily Energy Expenditure)."),
    (["warm up", "warmup", "before workout"],
     "Always warm up 5–10 minutes before training! Light cardio, dynamic stretching, and mobility work prevent injuries and improve performance."),
    (["stretch", "cool down", "cooldown"],
     "Cool down after every session with 5–10 min of static stretching. Focus on the muscles you trained. Reduces soreness and improves flexibility."),
    (["beginner", "just started", "new to gym"],
     "Welcome! As a beginner focus on proper form before adding weight. Start with 3 sessions/week and be consistent. Results come with patience."),
    (["intermediate"],
     "At intermediate level, focus on progressive overload — add weight or reps every 1–2 weeks. PPL or Upper/Lower splits work great."),
    (["advanced", "experienced"],
     "Advanced training means periodisation, progressive overload, and deload weeks every 6–8 weeks to prevent burnout and keep progressing."),
    (["chest", "pectoral", "pec"],
     "Chest (pectorals) is trained with push movements: bench press, push-ups, dips, flys. Incline targets upper chest; decline/dips target lower chest."),
    (["back", "lats", "latissimus"],
     "Back muscles: lats (pull-up width), rhomboids/mid-back (rows), traps (upper back). Train with pull-ups, rows, and deadlifts."),
    (["shoulder", "deltoid", "delt"],
     "Deltoids have 3 heads: anterior (front — pressing), medial (side — lateral raises), posterior (rear — face pulls). Train all 3 for balanced shoulders."),
    (["leg", "legs", "quad", "hamstring", "glute"],
     "Legs: quads (squats, leg press), hamstrings (deadlifts, leg curls), glutes (hip thrusts, lunges), calves (calf raises). Never skip leg day!"),
    (["arm", "bicep", "tricep", "curl"],
     "Biceps: curls (barbell, dumbbell, cable). Triceps: pushdowns, skull crushers, dips. Triceps make up 2/3 of your arm size!"),
    (["abs", "core", "stomach"],
     "Core: upper abs (crunches), lower abs (leg raises), obliques (bicycle crunches, side planks), deep core (planks, dead bug). Train 2–3× per week."),
    (["hiit", "high intensity"],
     "HIIT alternates max effort and rest — e.g. 30 sec on / 30 sec off. Excellent for fat loss in short time. Great for intermediate and advanced."),
    (["cardio", "cardiovascular", "running"],
     "Cardio improves heart health and burns calories. Steady-state (20–40 min moderate pace) burns fat. HIIT is faster but more demanding."),
    (["sleep", "recovery"],
     "Sleep is when growth hormone releases and muscles repair. Aim for 7–9 hours per night. Poor sleep = poor recovery = no progress."),
    (["supplement", "protein shake", "creatine"],
     "Basics: whey protein (convenient protein), creatine (proven strength + muscle builder), vitamin D & omega-3. Food first, supplements second."),
    (["water", "hydration"],
     "Drink 2–3 litres of water daily. During intense workouts, add 500ml–1L more. Dehydration reduces performance significantly."),
    (["lose weight", "fat loss", "burn fat"],
     "Fat loss: caloric deficit + resistance training + cardio + high protein. Don't only do cardio — lifting preserves muscle and keeps metabolism high."),
    (["build muscle", "gain muscle", "get bigger"],
     "Muscle building needs: progressive overload, 1.6–2.2g protein/kg, caloric surplus, and sleep. Consistency over months is the key."),
    (["motivation", "stay motivated", "give up"],
     "Motivation fades — habits stick. Track workouts, celebrate small wins, find a training partner. On tough days, just show up."),
    (["how long", "results", "when will i see"],
     "Visible results start at 4–8 weeks of consistent training. Strength gains come in 2–3 weeks. Real transformation takes 3–6 months."),
    (["pain", "injury", "hurt", "sore"],
     "Muscle soreness (DOMS) is normal 24–48h after training. Sharp or joint pain is NOT normal — stop the exercise immediately."),
    (["thank", "thanks"],
     "You're welcome! Keep showing up and trust the process. 💪 Any other questions?"),
    (["bye", "goodbye"],
     "See you next workout! Stay consistent. 💪"),
]