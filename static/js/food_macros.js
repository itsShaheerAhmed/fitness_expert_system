/**
 * food_macros.js
 * ══════════════
 * Shows all foods mentioned in the expert system knowledge base
 * with their full macro breakdown per 100g.
 * Organised by category with search filter.
 */

const FOOD_DATA = [

  {
    category: "Lean Proteins", color: "#2d7d5e", icon: "🍗",
    foods: [
      { name: "Chicken Breast",           cal: 165, protein: 31,  carbs: 0,   fat: 3.6, fiber: 0,   note: "Best lean protein for muscle gain — versatile and cheap" },
      { name: "Chicken Thigh (skinless)", cal: 177, protein: 24,  carbs: 0,   fat: 8.5, fiber: 0,   note: "More flavour than breast, slightly higher fat" },
      { name: "Turkey Breast",            cal: 135, protein: 30,  carbs: 0,   fat: 1,   fiber: 0,   note: "Very low fat — perfect for cutting phases" },
      { name: "Lean Ground Turkey",       cal: 149, protein: 27,  carbs: 0,   fat: 4,   fiber: 0,   note: "Great for meal prep — meatballs, wraps, stir-fry" },
      { name: "Whole Eggs",               cal: 155, protein: 13,  carbs: 1.1, fat: 11,  fiber: 0,   note: "Complete protein with all essential amino acids" },
      { name: "Egg Whites",               cal: 52,  protein: 11,  carbs: 0.7, fat: 0.2, fiber: 0,   note: "Pure protein, virtually zero fat or carbs" },
      { name: "Canned Tuna (in water)",   cal: 116, protein: 26,  carbs: 0,   fat: 1,   fiber: 0,   note: "Cheapest high-protein food — always keep in pantry" },
      { name: "Canned Salmon",            cal: 139, protein: 22,  carbs: 0,   fat: 6,   fiber: 0,   note: "Omega-3 rich, convenient, cheaper than fresh salmon" },
      { name: "Salmon Fillet",            cal: 208, protein: 20,  carbs: 0,   fat: 13,  fiber: 0,   note: "Rich in omega-3 — anti-inflammatory, great for recovery" },
      { name: "Tilapia",                  cal: 96,  protein: 20,  carbs: 0,   fat: 2,   fiber: 0,   note: "Very lean white fish — mild flavour, easy to cook" },
      { name: "Cod (White Fish)",         cal: 82,  protein: 18,  carbs: 0,   fat: 0.7, fiber: 0,   note: "Extremely low calorie, high protein — ideal for fat loss" },
      { name: "Shrimp",                   cal: 99,  protein: 24,  carbs: 0.2, fat: 0.3, fiber: 0,   note: "Almost zero fat — one of the leanest protein sources" },
      { name: "Lean Beef (95% lean)",     cal: 152, protein: 26,  carbs: 0,   fat: 5,   fiber: 0,   note: "High in creatine, zinc, and iron — great for bulking" },
      { name: "Lean Beef Mince (90%)",    cal: 176, protein: 22,  carbs: 0,   fat: 10,  fiber: 0,   note: "Versatile — use in bolognese, burgers, tacos" },
      { name: "Sirloin Steak",            cal: 207, protein: 26,  carbs: 0,   fat: 11,  fiber: 0,   note: "High in B12 and zinc — excellent for hormone production" },
      { name: "Pork Tenderloin",          cal: 143, protein: 26,  carbs: 0,   fat: 3.5, fiber: 0,   note: "One of the leanest cuts of pork available" },
      { name: "Tuna Steak",               cal: 144, protein: 30,  carbs: 0,   fat: 2.5, fiber: 0,   note: "Premium protein source — high in selenium" },
      { name: "Sardines (in water)",      cal: 185, protein: 22,  carbs: 0,   fat: 10,  fiber: 0,   note: "Omega-3 powerhouse — bones add calcium to your diet" },
      { name: "Mackerel",                 cal: 205, protein: 19,  carbs: 0,   fat: 14,  fiber: 0,   note: "Fatty fish rich in omega-3 and vitamin D" },
      { name: "Lamb Mince (lean)",        cal: 218, protein: 25,  carbs: 0,   fat: 13,  fiber: 0,   note: "Rich in CLA — supports fat metabolism" },
    ]
  },

  {
    category: "Dairy & Eggs", color: "#f59e0b", icon: "🥛",
    foods: [
      { name: "Greek Yogurt (0% fat)",    cal: 59,  protein: 10,  carbs: 3.6, fat: 0.4, fiber: 0,   note: "High protein, probiotics — great post-workout snack" },
      { name: "Greek Yogurt (full fat)",  cal: 97,  protein: 9,   carbs: 3.8, fat: 5,   fiber: 0,   note: "More filling — good for bulking or maintenance" },
      { name: "Low-Fat Cottage Cheese",   cal: 72,  protein: 12,  carbs: 3.4, fat: 1,   fiber: 0,   note: "Slow-digesting casein — ideal protein before sleep" },
      { name: "Full-Fat Cottage Cheese",  cal: 103, protein: 11,  carbs: 3.4, fat: 4.5, fiber: 0,   note: "More calories — better suited for bulking phases" },
      { name: "Full-Fat Milk",            cal: 61,  protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0,   note: "Whole food protein + calcium — great for bulking" },
      { name: "Skimmed Milk",             cal: 35,  protein: 3.4, carbs: 5,   fat: 0.1, fiber: 0,   note: "Lowest calorie dairy — same protein as whole milk" },
      { name: "Whey Protein Powder",      cal: 120, protein: 25,  carbs: 3,   fat: 1.5, fiber: 0,   note: "Fast-absorbing — best within 30 min post-workout" },
      { name: "Casein Protein Powder",    cal: 115, protein: 24,  carbs: 4,   fat: 1,   fiber: 0,   note: "Slow-digesting — ideal before bed for overnight recovery" },
      { name: "Low-Fat Yogurt",           cal: 56,  protein: 5,   carbs: 6,   fat: 1.5, fiber: 0,   note: "Light snack with probiotics for gut health" },
      { name: "Mozzarella (low-fat)",     cal: 254, protein: 28,  carbs: 2.8, fat: 14,  fiber: 0,   note: "High protein cheese — good for high-protein diets" },
      { name: "Cheddar Cheese",           cal: 402, protein: 25,  carbs: 1.3, fat: 33,  fiber: 0,   note: "Calorie-dense — use sparingly on a cut" },
      { name: "Feta Cheese",              cal: 264, protein: 14,  carbs: 4,   fat: 21,  fiber: 0,   note: "Strong flavour — use small amounts for taste" },
      { name: "Ricotta Cheese",           cal: 174, protein: 11,  carbs: 3,   fat: 13,  fiber: 0,   note: "Smooth texture — great in pasta and high-protein desserts" },
      { name: "Kefir",                    cal: 61,  protein: 3.4, carbs: 4.5, fat: 3.5, fiber: 0,   note: "Fermented milk — more probiotic strains than yogurt" },
    ]
  },

  {
    category: "Carbohydrates & Grains", color: "#c97b2a", icon: "🍚",
    foods: [
      { name: "Brown Rice (cooked)",      cal: 216, protein: 5,   carbs: 45,  fat: 1.8, fiber: 3.5, note: "Complex carb — slow energy release, high in magnesium" },
      { name: "White Rice (cooked)",      cal: 206, protein: 4.3, carbs: 45,  fat: 0.4, fiber: 0.6, note: "Fast-digesting — ideal around workouts" },
      { name: "Basmati Rice",             cal: 210, protein: 4.5, carbs: 46,  fat: 0.5, fiber: 0.7, note: "Lower glycaemic index than regular white rice" },
      { name: "Oats (rolled)",            cal: 389, protein: 17,  carbs: 66,  fat: 7,   fiber: 11,  note: "Best breakfast for slow energy before training" },
      { name: "Oat Bran",                 cal: 246, protein: 17,  carbs: 66,  fat: 7,   fiber: 15,  note: "Even higher fibre than oats — great for satiety" },
      { name: "Quinoa (cooked)",          cal: 222, protein: 8,   carbs: 39,  fat: 3.6, fiber: 5,   note: "Complete protein + complex carb — rare combination" },
      { name: "Sweet Potato (baked)",     cal: 86,  protein: 1.6, carbs: 20,  fat: 0.1, fiber: 3,   note: "Rich in beta-carotene and potassium — great pre-workout" },
      { name: "White Potato (boiled)",    cal: 87,  protein: 1.9, carbs: 20,  fat: 0.1, fiber: 1.8, note: "Most filling food per calorie — cheap and nutritious" },
      { name: "Pasta (whole wheat)",      cal: 174, protein: 7.5, carbs: 35,  fat: 0.8, fiber: 6,   note: "Slower digestion — better insulin response than white" },
      { name: "Pasta (white, cooked)",    cal: 157, protein: 5.8, carbs: 30,  fat: 0.9, fiber: 1.8, note: "Easy carbs for pre-workout meal — pair with protein" },
      { name: "Whole Grain Bread",        cal: 247, protein: 9,   carbs: 46,  fat: 3.4, fiber: 6,   note: "Slower digestion — better than white for fat loss" },
      { name: "White Bread",              cal: 265, protein: 9,   carbs: 49,  fat: 3.2, fiber: 2.7, note: "Fast carb — OK post-workout, avoid on a calorie deficit" },
      { name: "Rye Bread",                cal: 259, protein: 8.5, carbs: 48,  fat: 3.3, fiber: 5.8, note: "Denser and more filling than regular wheat bread" },
      { name: "Corn Tortilla",            cal: 218, protein: 5.7, carbs: 46,  fat: 2.8, fiber: 3.7, note: "Lower calorie wrap — great for meal prep tacos" },
      { name: "Buckwheat (cooked)",       cal: 155, protein: 5.7, carbs: 33,  fat: 1,   fiber: 4.5, note: "Gluten-free grain with complete amino acid profile" },
      { name: "Couscous (cooked)",        cal: 176, protein: 6,   carbs: 36,  fat: 0.3, fiber: 2.2, note: "Quick to prepare — good carb source for busy days" },
      { name: "Bulgur Wheat (cooked)",    cal: 83,  protein: 3.1, carbs: 18,  fat: 0.2, fiber: 4.5, note: "High fibre grain — good for digestive health" },
      { name: "Rice Cakes (plain)",       cal: 387, protein: 8,   carbs: 80,  fat: 3,   fiber: 2.8, note: "Ultra-low fat snack — top with nut butter for calories" },
      { name: "Granola",                  cal: 471, protein: 10,  carbs: 64,  fat: 20,  fiber: 5,   note: "Energy-dense — great for bulking, portion carefully on a cut" },
    ]
  },

  {
    category: "Vegetables", color: "#16a34a", icon: "🥦",
    foods: [
      { name: "Broccoli",                 cal: 34,  protein: 2.8, carbs: 6.6, fat: 0.4, fiber: 2.6, note: "High in vitamin C and K — eat unlimited on a cut" },
      { name: "Spinach",                  cal: 23,  protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, note: "Rich in iron and magnesium — supports energy production" },
      { name: "Kale",                     cal: 49,  protein: 4.3, carbs: 9,   fat: 0.9, fiber: 3.6, note: "One of the most nutrient-dense foods on the planet" },
      { name: "Cucumber",                 cal: 15,  protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5, note: "High water content — great for hydration and satiety" },
      { name: "Zucchini",                 cal: 17,  protein: 1.2, carbs: 3.1, fat: 0.3, fiber: 1,   note: "Very low carb — ideal pasta substitute (zoodles)" },
      { name: "Bell Pepper (red)",        cal: 31,  protein: 1,   carbs: 7.2, fat: 0.3, fiber: 2.1, note: "Highest vitamin C content of all vegetables" },
      { name: "Bell Pepper (green)",      cal: 20,  protein: 0.9, carbs: 4.6, fat: 0.2, fiber: 1.7, note: "Lower calorie than red pepper — good for volume eating" },
      { name: "Cauliflower",              cal: 25,  protein: 1.9, carbs: 5,   fat: 0.3, fiber: 2,   note: "Low carb substitute for rice, mash, and pizza base" },
      { name: "Asparagus",                cal: 20,  protein: 2.2, carbs: 3.7, fat: 0.1, fiber: 2.1, note: "Natural diuretic — reduces water retention" },
      { name: "Brussels Sprouts",         cal: 43,  protein: 3.4, carbs: 9,   fat: 0.3, fiber: 3.8, note: "High in folate and vitamin K — supports bone health" },
      { name: "Green Beans",              cal: 31,  protein: 1.8, carbs: 7,   fat: 0.1, fiber: 3.4, note: "Versatile low-calorie side vegetable" },
      { name: "Tomato",                   cal: 18,  protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, note: "Rich in lycopene — antioxidant for heart health" },
      { name: "Onion",                    cal: 40,  protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7, note: "Adds flavour for almost zero calories — use freely" },
      { name: "Garlic",                   cal: 149, protein: 6.4, carbs: 33,  fat: 0.5, fiber: 2.1, note: "Anti-inflammatory and immune-boosting properties" },
      { name: "Mushrooms",                cal: 22,  protein: 3.1, carbs: 3.3, fat: 0.3, fiber: 1,   note: "Meaty texture — adds bulk to low-calorie meals" },
      { name: "Celery",                   cal: 16,  protein: 0.7, carbs: 3,   fat: 0.2, fiber: 1.6, note: "Very low calorie — great for volume eating on a cut" },
      { name: "Cabbage",                  cal: 25,  protein: 1.3, carbs: 5.8, fat: 0.1, fiber: 2.5, note: "Extremely cheap and filling — great for weight loss" },
      { name: "Edamame (soybeans)",       cal: 121, protein: 11,  carbs: 8.9, fat: 5.2, fiber: 5.2, note: "Complete plant protein — great high-protein snack" },
      { name: "Beetroot",                 cal: 43,  protein: 1.6, carbs: 10,  fat: 0.2, fiber: 2.8, note: "Boosts endurance — drink juice 2-3hrs before cardio" },
      { name: "Carrot",                   cal: 41,  protein: 0.9, carbs: 10,  fat: 0.2, fiber: 2.8, note: "High in beta-carotene — good for eye and skin health" },
      { name: "Peas",                     cal: 81,  protein: 5.4, carbs: 14,  fat: 0.4, fiber: 5.1, note: "Surprisingly high protein for a vegetable" },
      { name: "Sweetcorn",                cal: 86,  protein: 3.2, carbs: 19,  fat: 1.2, fiber: 2.7, note: "Natural energy source — best eaten around workouts" },
    ]
  },

  {
    category: "Fruits", color: "#e11d48", icon: "🍓",
    foods: [
      { name: "Banana",                   cal: 89,  protein: 1.1, carbs: 23,  fat: 0.3, fiber: 2.6, note: "Fast energy + potassium — best pre or post-workout fruit" },
      { name: "Apple",                    cal: 52,  protein: 0.3, carbs: 14,  fat: 0.2, fiber: 2.4, note: "High in pectin fibre — keeps you full for longer" },
      { name: "Blueberries",              cal: 57,  protein: 0.7, carbs: 14,  fat: 0.3, fiber: 2.4, note: "Highest antioxidant content of all common fruits" },
      { name: "Strawberries",             cal: 32,  protein: 0.7, carbs: 8,   fat: 0.3, fiber: 2,   note: "Very low calorie — exceptionally high in vitamin C" },
      { name: "Raspberries",              cal: 52,  protein: 1.2, carbs: 12,  fat: 0.7, fiber: 6.5, note: "Highest fibre of all berries — excellent for digestion" },
      { name: "Mixed Berries",            cal: 57,  protein: 0.7, carbs: 14,  fat: 0.3, fiber: 2.4, note: "Antioxidant-rich mix — excellent for muscle recovery" },
      { name: "Orange",                   cal: 47,  protein: 0.9, carbs: 12,  fat: 0.1, fiber: 2.4, note: "High in vitamin C — supports immune system function" },
      { name: "Mango",                    cal: 60,  protein: 0.8, carbs: 15,  fat: 0.4, fiber: 1.6, note: "High in vitamin A — good post-workout natural sugar" },
      { name: "Pineapple",                cal: 50,  protein: 0.5, carbs: 13,  fat: 0.1, fiber: 1.4, note: "Contains bromelain enzyme — reduces muscle inflammation" },
      { name: "Watermelon",               cal: 30,  protein: 0.6, carbs: 7.6, fat: 0.2, fiber: 0.4, note: "96% water — best hydrating fruit after a hard workout" },
      { name: "Grapes",                   cal: 69,  protein: 0.7, carbs: 18,  fat: 0.2, fiber: 0.9, note: "Contain resveratrol — natural anti-inflammatory compound" },
      { name: "Kiwi",                     cal: 61,  protein: 1.1, carbs: 15,  fat: 0.5, fiber: 3,   note: "More vitamin C than oranges — great for immune health" },
      { name: "Avocado",                  cal: 160, protein: 2,   carbs: 9,   fat: 15,  fiber: 7,   note: "Healthy monounsaturated fats — great for hormone levels" },
      { name: "Dates",                    cal: 277, protein: 1.8, carbs: 75,  fat: 0.2, fiber: 6.7, note: "Natural fast carb — excellent pre-workout energy boost" },
      { name: "Pear",                     cal: 57,  protein: 0.4, carbs: 15,  fat: 0.1, fiber: 3.1, note: "High in fibre — promotes gut health and satiety" },
      { name: "Cherry",                   cal: 63,  protein: 1.1, carbs: 16,  fat: 0.2, fiber: 2.1, note: "Tart cherry juice reduces muscle soreness by 20%" },
      { name: "Peach",                    cal: 39,  protein: 0.9, carbs: 10,  fat: 0.3, fiber: 1.5, note: "Low calorie and hydrating — great summer snack on a cut" },
      { name: "Pomegranate",              cal: 83,  protein: 1.7, carbs: 19,  fat: 1.2, fiber: 4,   note: "Reduces muscle soreness and improves endurance output" },
    ]
  },

  {
    category: "Legumes & Plant Protein", color: "#0891b2", icon: "🫘",
    foods: [
      { name: "Chickpeas (cooked)",       cal: 164, protein: 8.9, carbs: 27,  fat: 2.6, fiber: 7.6, note: "Plant protein + complex carbs — ideal for vegans" },
      { name: "Lentils (cooked)",         cal: 116, protein: 9,   carbs: 20,  fat: 0.4, fiber: 8,   note: "One of the highest-fibre foods — great for satiety" },
      { name: "Black Beans (cooked)",     cal: 132, protein: 8.9, carbs: 24,  fat: 0.5, fiber: 8.7, note: "High in iron and antioxidants — great for athletes" },
      { name: "Kidney Beans (cooked)",    cal: 127, protein: 8.7, carbs: 23,  fat: 0.5, fiber: 7.4, note: "Slow-digesting carbs + plant protein combination" },
      { name: "Edamame",                  cal: 121, protein: 11,  carbs: 8.9, fat: 5.2, fiber: 5.2, note: "Complete plant protein — all essential amino acids" },
      { name: "Tofu (firm)",              cal: 76,  protein: 8,   carbs: 1.9, fat: 4.8, fiber: 0.3, note: "Versatile plant protein — absorbs any flavour when marinated" },
      { name: "Tempeh",                   cal: 193, protein: 19,  carbs: 9,   fat: 11,  fiber: 0,   note: "Fermented soy — higher protein than tofu, more bioavailable" },
      { name: "Pea Protein Powder",       cal: 118, protein: 24,  carbs: 2,   fat: 2,   fiber: 1,   note: "Great dairy-free protein option — hypoallergenic" },
      { name: "Soy Milk",                 cal: 43,  protein: 3.3, carbs: 3.4, fat: 1.8, fiber: 0.5, note: "Best plant milk for protein — closest to cow's milk" },
      { name: "Lima Beans",               cal: 115, protein: 7.8, carbs: 21,  fat: 0.4, fiber: 7,   note: "High in folate and potassium — good for heart health" },
      { name: "Hummus",                   cal: 177, protein: 8,   carbs: 20,  fat: 10,  fiber: 6,   note: "Chickpea-based — great high-protein dip or spread" },
      { name: "Roasted Chickpeas",        cal: 364, protein: 19,  carbs: 61,  fat: 6,   fiber: 17,  note: "Crunchy high-protein snack — great alternative to crisps" },
    ]
  },

  {
    category: "Healthy Fats & Nuts", color: "#7c3aed", icon: "🥑",
    foods: [
      { name: "Almonds",                  cal: 579, protein: 21,  carbs: 22,  fat: 50,  fiber: 12,  note: "High in vitamin E and magnesium — great pre-workout snack" },
      { name: "Walnuts",                  cal: 654, protein: 15,  carbs: 14,  fat: 65,  fiber: 6.7, note: "Highest omega-3 of all nuts — powerful anti-inflammatory" },
      { name: "Cashews",                  cal: 553, protein: 18,  carbs: 30,  fat: 44,  fiber: 3.3, note: "Rich in zinc and magnesium — supports muscle recovery" },
      { name: "Peanuts",                  cal: 567, protein: 26,  carbs: 16,  fat: 49,  fiber: 8.5, note: "Highest protein nut — technically a legume" },
      { name: "Peanut Butter",            cal: 588, protein: 25,  carbs: 20,  fat: 50,  fiber: 6,   note: "Calorie-dense — great for bulking, use sparingly when cutting" },
      { name: "Almond Butter",            cal: 614, protein: 21,  carbs: 19,  fat: 56,  fiber: 10,  note: "Slightly more vitamin E than peanut butter" },
      { name: "Olive Oil",                cal: 884, protein: 0,   carbs: 0,   fat: 100, fiber: 0,   note: "Heart-healthy monounsaturated fats — best for cooking" },
      { name: "Coconut Oil",              cal: 862, protein: 0,   carbs: 0,   fat: 100, fiber: 0,   note: "Contains MCTs for quick energy — use sparingly" },
      { name: "Flaxseeds",                cal: 534, protein: 18,  carbs: 29,  fat: 42,  fiber: 27,  note: "Highest plant omega-3 source — add to smoothies or oats" },
      { name: "Chia Seeds",               cal: 486, protein: 17,  carbs: 42,  fat: 31,  fiber: 34,  note: "Highest fibre food — forms gel in water, very filling" },
      { name: "Hemp Seeds",               cal: 553, protein: 32,  carbs: 9,   fat: 49,  fiber: 4,   note: "Complete plant protein with ideal omega ratio" },
      { name: "Sunflower Seeds",          cal: 584, protein: 21,  carbs: 20,  fat: 51,  fiber: 8.6, note: "High in vitamin E and selenium" },
      { name: "Pumpkin Seeds",            cal: 559, protein: 30,  carbs: 11,  fat: 49,  fiber: 6,   note: "Highest magnesium of any seed — aids sleep and recovery" },
      { name: "Pistachios",               cal: 562, protein: 20,  carbs: 28,  fat: 45,  fiber: 10,  note: "Highest protein nut by volume — great pre-workout snack" },
      { name: "Brazil Nuts",              cal: 656, protein: 14,  carbs: 12,  fat: 66,  fiber: 7.5, note: "Just 2 per day provides your entire daily selenium need" },
      { name: "Dark Chocolate (85%)",     cal: 598, protein: 8,   carbs: 46,  fat: 43,  fiber: 11,  note: "Rich in antioxidants and magnesium — 1-2 squares is fine" },
    ]
  },

  {
    category: "Breakfast Foods", color: "#d97706", icon: "🍳",
    foods: [
      { name: "Scrambled Eggs (2 eggs)",  cal: 148, protein: 10,  carbs: 1.6, fat: 11,  fiber: 0,   note: "Complete protein + healthy fats — classic breakfast" },
      { name: "Egg Omelette (2 eggs)",    cal: 154, protein: 11,  carbs: 1.3, fat: 11,  fiber: 0,   note: "Add vegetables for micronutrients without extra calories" },
      { name: "Overnight Oats",           cal: 180, protein: 9,   carbs: 30,  fat: 4,   fiber: 4,   note: "Add protein powder for a complete macro-balanced meal" },
      { name: "Granola",                  cal: 471, protein: 10,  carbs: 64,  fat: 20,  fiber: 5,   note: "Energy-dense — great for bulking, portion carefully on a cut" },
      { name: "Protein Smoothie",         cal: 280, protein: 28,  carbs: 32,  fat: 5,   fiber: 4,   note: "Add banana, oats, and whey for a complete macro meal" },
      { name: "Protein Pancakes",         cal: 295, protein: 24,  carbs: 32,  fat: 6,   fiber: 2,   note: "Make with oat flour and protein powder — macro-friendly" },
      { name: "Acai Bowl",                cal: 207, protein: 5,   carbs: 38,  fat: 7,   fiber: 6,   note: "High in antioxidants — watch portion size, calorie-dense" },
      { name: "Whole Grain Cereal",       cal: 357, protein: 11,  carbs: 72,  fat: 3,   fiber: 9,   note: "Quick breakfast — pair with milk for a protein boost" },
      { name: "French Toast (protein)",   cal: 220, protein: 18,  carbs: 24,  fat: 6,   fiber: 1.5, note: "Use whole grain bread and egg whites for high-protein version" },
    ]
  },

  {
    category: "Snacks", color: "#f97316", icon: "🍱",
    foods: [
      { name: "Rice Cakes (plain)",       cal: 387, protein: 8,   carbs: 80,  fat: 3,   fiber: 2.8, note: "Light snack — top with nut butter for protein and fats" },
      { name: "Hummus + Veggies",         cal: 120, protein: 5,   carbs: 14,  fat: 6,   fiber: 4,   note: "Balanced snack — fibre + plant protein + healthy fat" },
      { name: "Hard-Boiled Eggs (2)",     cal: 155, protein: 13,  carbs: 1.1, fat: 11,  fiber: 0,   note: "Perfect portable protein — prep in advance for the week" },
      { name: "Beef Jerky",               cal: 299, protein: 33,  carbs: 22,  fat: 8,   fiber: 0.5, note: "High protein portable snack — watch sodium content" },
      { name: "String Cheese",            cal: 315, protein: 26,  carbs: 2.5, fat: 22,  fiber: 0,   note: "Convenient protein snack — ~6g protein per stick" },
      { name: "Mixed Nuts (30g)",         cal: 182, protein: 6,   carbs: 6,   fat: 16,  fiber: 2,   note: "Healthy fats + protein — keep to 30g portion on a cut" },
      { name: "Apple + Peanut Butter",    cal: 250, protein: 8,   carbs: 28,  fat: 14,  fiber: 5,   note: "Balanced snack — carbs, protein, fats, and fibre all covered" },
      { name: "Protein Bar",              cal: 210, protein: 20,  carbs: 22,  fat: 7,   fiber: 4,   note: "Convenient — read labels carefully for added sugars" },
      { name: "Edamame (1 cup)",          cal: 121, protein: 11,  carbs: 8.9, fat: 5.2, fiber: 5.2, note: "Complete plant protein — perfect pre or post workout" },
      { name: "Cottage Cheese + Fruit",   cal: 95,  protein: 10,  carbs: 8,   fat: 1.5, fiber: 0.5, note: "High protein + natural sugars — great pre-bed snack" },
      { name: "Roasted Chickpeas",        cal: 364, protein: 19,  carbs: 61,  fat: 6,   fiber: 17,  note: "Crunchy high-protein snack — great alternative to crisps" },
      { name: "Tuna on Rice Cakes",       cal: 170, protein: 20,  carbs: 18,  fat: 2,   fiber: 1,   note: "Quick high-protein low-fat snack — takes 2 minutes" },
      { name: "Greek Yogurt + Berries",   cal: 95,  protein: 9,   carbs: 11,  fat: 1,   fiber: 1.5, note: "High protein + antioxidants — ideal post-workout snack" },
    ]
  },

  {
    category: "Drinks", color: "#0284c7", icon: "🥤",
    foods: [
      { name: "Water",                    cal: 0,   protein: 0,   carbs: 0,   fat: 0,   fiber: 0,   note: "Drink 2–3L daily. Dehydration reduces performance by 20%" },
      { name: "Green Tea",                cal: 2,   protein: 0,   carbs: 0.2, fat: 0,   fiber: 0,   note: "Contains EGCG — boosts metabolism 3–4%. Best before cardio" },
      { name: "Black Coffee",             cal: 2,   protein: 0.3, carbs: 0,   fat: 0,   fiber: 0,   note: "Natural pre-workout — 1-2 cups before training boosts output" },
      { name: "Herbal Tea",               cal: 2,   protein: 0,   carbs: 0.5, fat: 0,   fiber: 0,   note: "Zero calorie — chamomile improves sleep for better recovery" },
      { name: "Coconut Water",            cal: 19,  protein: 0.7, carbs: 3.7, fat: 0.2, fiber: 1.1, note: "Natural electrolytes — great post-workout hydration drink" },
      { name: "Whole Milk",               cal: 61,  protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0,   note: "Great for bulking — protein, fats, and extra calories" },
      { name: "Orange Juice (fresh)",     cal: 45,  protein: 0.7, carbs: 10,  fat: 0.2, fiber: 0.2, note: "Fast sugars — best post-workout for glycogen replenishment" },
      { name: "Protein Shake",            cal: 160, protein: 28,  carbs: 8,   fat: 3,   fiber: 1,   note: "Post-workout staple — consume within 30 min of training" },
      { name: "Beetroot Juice",           cal: 43,  protein: 1.6, carbs: 10,  fat: 0.2, fiber: 2.8, note: "Improves endurance by 2–3% — drink 2-3hrs before cardio" },
      { name: "Skimmed Milk",             cal: 35,  protein: 3.4, carbs: 5,   fat: 0.1, fiber: 0,   note: "Lowest calorie milk — same protein as whole milk" },
      { name: "Almond Milk (unsweetened)",cal: 15,  protein: 0.6, carbs: 0.6, fat: 1.1, fiber: 0.3, note: "Very low calorie — poor protein source, add whey in it" },
      { name: "Kefir",                    cal: 61,  protein: 3.4, carbs: 4.5, fat: 3.5, fiber: 0,   note: "More probiotic strains than yogurt — great for gut health" },
      { name: "Chocolate Milk",           cal: 83,  protein: 3.4, carbs: 11,  fat: 2.5, fiber: 0.3, note: "Studies show it rivals commercial recovery drinks post-workout" },
      { name: "Broth Soup",               cal: 15,  protein: 1.5, carbs: 1,   fat: 0.5, fiber: 0.5, note: "Very low calorie and filling — great meal addition on a cut" },
    ]
  },

  {
    category: "Condiments & Extras", color: "#64748b", icon: "🧂",
    foods: [
      { name: "Olive Oil (1 tbsp)",       cal: 119, protein: 0,   carbs: 0,   fat: 14,  fiber: 0,   note: "14g healthy fats per tablespoon — measure carefully" },
      { name: "Coconut Oil (1 tbsp)",     cal: 117, protein: 0,   carbs: 0,   fat: 13,  fiber: 0,   note: "Contains MCTs for quick energy — use sparingly" },
      { name: "Butter (1 tsp)",           cal: 36,  protein: 0,   carbs: 0,   fat: 4,   fiber: 0,   note: "Calorie-dense — measure carefully when cooking" },
      { name: "Honey (1 tbsp)",           cal: 64,  protein: 0.1, carbs: 17,  fat: 0,   fiber: 0,   note: "Natural sugars — small amount pre-workout for energy" },
      { name: "Soy Sauce (1 tbsp)",       cal: 8,   protein: 1.3, carbs: 0.8, fat: 0.1, fiber: 0.1, note: "Very low calorie flavour booster — high in sodium" },
      { name: "Hot Sauce",                cal: 11,  protein: 0.5, carbs: 2,   fat: 0.6, fiber: 0.3, note: "Almost zero calories — capsaicin may boost metabolism" },
      { name: "Mustard",                  cal: 66,  protein: 4.4, carbs: 5.8, fat: 3.7, fiber: 3.2, note: "Low calorie condiment — far better than mayo for cutting" },
      { name: "Ketchup",                  cal: 112, protein: 1.6, carbs: 27,  fat: 0.1, fiber: 0.3, note: "High sugar — choose no-sugar-added versions when cutting" },
      { name: "Light Mayo",               cal: 154, protein: 0.3, carbs: 10,  fat: 13,  fiber: 0,   note: "Still calorie-dense — swap for Greek yogurt in sauces" },
      { name: "BBQ Sauce",                cal: 172, protein: 1.7, carbs: 40,  fat: 0.7, fiber: 0.6, note: "High sugar — use sparingly or opt for sugar-free versions" },
      { name: "Sriracha",                 cal: 35,  protein: 0.7, carbs: 8,   fat: 0.4, fiber: 0,   note: "Good flavour with minimal calories — contains capsaicin" },
      { name: "Salsa",                    cal: 36,  protein: 1.7, carbs: 7,   fat: 0.4, fiber: 1.5, note: "Very low calorie flavourful sauce — tomato-based antioxidants" },
    ]
  },

];

let activeMacroCategory = 0;
let macroSearchTerm     = "";

function showFoodMacros() {
  setNav("macrosBtn");
  // Build the static shell (header + search input) once, then fill results
  const totalFoods = FOOD_DATA.reduce((sum, c) => sum + c.foods.length, 0);
  document.getElementById("mainArea").innerHTML = `
    <div class="about-screen">

      <div class="calc-hero" style="margin-bottom:20px;">
        <div class="about-hero-tag">Nutrition Reference</div>
        <div class="about-hero-title" style="font-size:26px;">Food Macros Library</div>
        <div class="about-hero-sub" style="font-size:13px;">
          ${totalFoods}+ foods across ${FOOD_DATA.length} categories — complete macro breakdowns per 100g.
          Protein · Carbohydrates · Fats · Fibre.
        </div>
      </div>

      <!-- Search — never re-rendered, only results below update -->
      <div style="margin-bottom:16px;">
        <div class="input-wrap" style="max-width:380px;">
          <input type="text" id="macroSearchInput"
            placeholder="🔍  Search foods (e.g. chicken, oats, egg...)"
            class="chat-input" style="height:42px;padding:10px 16px;font-size:13px;background:var(--card);"
            autocomplete="off">
        </div>
      </div>

      <!-- Legend -->
      <div style="display:flex;gap:16px;margin-bottom:14px;flex-wrap:wrap;">
        <span style="font-size:11px;font-weight:700;color:#2d7d5e;">■ Protein</span>
        <span style="font-size:11px;font-weight:700;color:#c97b2a;">■ Carbs</span>
        <span style="font-size:11px;font-weight:700;color:#3b82f6;">■ Fat</span>
        <span style="font-size:11px;color:var(--muted);">Values per 100g</span>
      </div>

      <!-- Category tabs -->
      <div id="macroCatTabs" style="margin-bottom:16px;"></div>

      <!-- Search status line -->
      <div id="macroSearchStatus" style="margin-bottom:12px;font-size:13px;color:var(--muted);display:none;"></div>

      <!-- Results -->
      <div class="food-macros-grid" id="macroResultsGrid"></div>

    </div>`;

  // Wire up the search input — update results on every keystroke without re-rendering the input
  const input = document.getElementById("macroSearchInput");
  input.value = macroSearchTerm;
  input.addEventListener("input", () => {
    macroSearchTerm = input.value;
    renderFoodResults();
  });
  input.focus();

  renderFoodResults();
}

/** Renders only the category tabs + results grid — never touches the search input */
function renderFoodResults() {
  const catTabsEl    = document.getElementById("macroCatTabs");
  const statusEl     = document.getElementById("macroSearchStatus");
  const gridEl       = document.getElementById("macroResultsGrid");
  if (!gridEl) return;

  const isSearching = macroSearchTerm.trim().length > 0;

  // Category tabs — hide during search
  if (catTabsEl) {
    if (isSearching) {
      catTabsEl.style.display = "none";
    } else {
      catTabsEl.style.display = "block";
      catTabsEl.innerHTML = `<div class="split-tabs">${
        FOOD_DATA.map((cat, i) => `
          <button class="split-tab${i === activeMacroCategory ? " active" : ""}"
                  onclick="selectMacroCategory(${i})"
                  style="${i === activeMacroCategory ? `border-color:${cat.color};background:${cat.color}18;color:${cat.color};` : ""}">
            ${cat.icon} ${cat.category}
          </button>`).join("")
      }</div>`;
    }
  }

  // Pick foods
  const foods = isSearching
    ? FOOD_DATA.flatMap(c => c.foods).filter(f =>
        f.name.toLowerCase().includes(macroSearchTerm.toLowerCase()) ||
        f.note.toLowerCase().includes(macroSearchTerm.toLowerCase()))
    : FOOD_DATA[activeMacroCategory].foods;

  // Search status line
  if (statusEl) {
    if (isSearching) {
      statusEl.style.display = "block";
      statusEl.innerHTML = `Showing results for "<strong>${macroSearchTerm}</strong>" across all categories —
        <button onclick="clearMacroSearch()" style="background:none;border:none;color:var(--sage);cursor:pointer;font-weight:600;font-family:inherit;">Clear</button>`;
    } else {
      statusEl.style.display = "none";
    }
  }

  // Build food cards
  if (foods.length === 0) {
    gridEl.innerHTML = `
      <div class="empty-state" style="margin:16px 0;">
        <div class="empty-state-icon">🔍</div>
        <div class="empty-state-title">No foods found</div>
        <div class="empty-state-sub">No results for "<strong>${macroSearchTerm}</strong>". Try a different name or clear the search.</div>
        <button class="calc-btn" style="width:auto;padding:10px 20px;" onclick="clearMacroSearch()">Clear search</button>
      </div>`;
    return;
  }

  gridEl.innerHTML = foods.map(f => {
    const totalMacroKcal = f.protein * 4 + f.carbs * 4 + f.fat * 9;
    const pPct = totalMacroKcal > 0 ? Math.round((f.protein * 4 / totalMacroKcal) * 100) : 0;
    const cPct = totalMacroKcal > 0 ? Math.round((f.carbs   * 4 / totalMacroKcal) * 100) : 0;
    const fPct = totalMacroKcal > 0 ? Math.round((f.fat     * 9 / totalMacroKcal) * 100) : 0;
    return `
      <div class="food-macro-card">
        <div class="fmc-header">
          <div class="fmc-name">${f.name}</div>
          <div class="fmc-cal">${f.cal} <span>kcal/100g</span></div>
        </div>
        <div class="fmc-macros">
          <div class="fmc-macro-item" style="--mc:#2d7d5e;">
            <div class="fmc-macro-val">${f.protein}g</div>
            <div class="fmc-macro-lbl">Protein</div>
            <div class="fmc-macro-pct">${pPct}%</div>
          </div>
          <div class="fmc-macro-item" style="--mc:#c97b2a;">
            <div class="fmc-macro-val">${f.carbs}g</div>
            <div class="fmc-macro-lbl">Carbs</div>
            <div class="fmc-macro-pct">${cPct}%</div>
          </div>
          <div class="fmc-macro-item" style="--mc:#3b82f6;">
            <div class="fmc-macro-val">${f.fat}g</div>
            <div class="fmc-macro-lbl">Fat</div>
            <div class="fmc-macro-pct">${fPct}%</div>
          </div>
          <div class="fmc-macro-item" style="--mc:#6b7280;">
            <div class="fmc-macro-val">${f.fiber}g</div>
            <div class="fmc-macro-lbl">Fibre</div>
            <div class="fmc-macro-pct"> </div>
          </div>
        </div>
        <div class="fmc-bar">
          <div class="fmc-bar-seg" style="width:${pPct}%;background:#2d7d5e;" title="Protein ${pPct}%"></div>
          <div class="fmc-bar-seg" style="width:${cPct}%;background:#c97b2a;" title="Carbs ${cPct}%"></div>
          <div class="fmc-bar-seg" style="width:${fPct}%;background:#3b82f6;" title="Fat ${fPct}%"></div>
        </div>
        <div class="fmc-note">💡 ${f.note}</div>
      </div>`;
  }).join("");
}

function clearMacroSearch() {
  macroSearchTerm = "";
  const input = document.getElementById("macroSearchInput");
  if (input) { input.value = ""; input.focus(); }
  renderFoodResults();
}

function selectMacroCategory(i) {
  activeMacroCategory = i;
  macroSearchTerm     = "";
  const input = document.getElementById("macroSearchInput");
  if (input) input.value = "";
  renderFoodResults();
}

function macroSearch(val) {
  macroSearchTerm = val;
  renderFoodResults();
}