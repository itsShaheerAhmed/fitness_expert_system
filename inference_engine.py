"""
inference_engine.py
═══════════════════
The rule-based inference engine for the expert system.

Uses FORWARD CHAINING:
  - Takes user facts (answers) as input
  - Matches facts against rules in the knowledge base
  - Returns the first rule whose conditions are ALL satisfied

This file contains NO rules itself — it only contains the
matching logic. All rules live in knowledge_base.py.
"""

from knowledge_base import WEEKLY_SPLITS, DIET_RULES, CHAT_RULES


# ─────────────────────────────────────────────────────────────
#  Core matcher — checks if ALL conditions in a rule match
# ─────────────────────────────────────────────────────────────

def match_conditions(rule_conditions: dict, user_facts: dict) -> bool:
    """
    Forward chaining condition checker.

    Iterates through every condition in the rule.
    Returns True only if EVERY condition matches the user's facts.
    Returns False as soon as any condition fails (short-circuit).

    Example:
        rule_conditions = {"goal": "weight_loss", "level": "beginner"}
        user_facts      = {"goal": "weight_loss", "level": "beginner", "location": "gym"}
        → Returns True  (all rule conditions are satisfied)
    """
    for key, required_value in rule_conditions.items():
        if user_facts.get(key) != required_value:
            return False
    return True


# ─────────────────────────────────────────────────────────────
#  Workout rule firing
# ─────────────────────────────────────────────────────────────

def fire_workout_rule(user_facts: dict) -> dict:
    """
    Look up the best matching workout split for the user.

    Strategy:
      1. Try exact match: (goal, level, location)
      2. If no exact match, try partial: (goal, level) ignoring location
      3. Fall back to a safe default plan

    Returns the matched weekly split plan dictionary.
    """
    # Step 1 — exact match on all three keys
    key = (
        user_facts.get("goal"),
        user_facts.get("level"),
        user_facts.get("location"),
    )
    plan = WEEKLY_SPLITS.get(key)
    if plan:
        return plan

    # Step 2 — partial match (ignore location)
    for split_key, split_plan in WEEKLY_SPLITS.items():
        if split_key[0] == user_facts.get("goal") and split_key[1] == user_facts.get("level"):
            return split_plan

    # Step 3 — safe default
    return WEEKLY_SPLITS.get(("maintain", "beginner", "home"), {
        "name": "General Fitness Plan",
        "intensity": "LOW",
        "sessions_per_week": 3,
        "days": [
            {
                "day": "Day 1", "focus": "Full Body",
                "muscle_groups": ["Full Body"],
                "exercises": [
                    {"name": "Walking 30 min",  "sets": "1", "reps": "30 min", "note": "Cardiovascular warm-up"},
                    {"name": "Push-ups",        "sets": "3", "reps": "10 reps","note": "Chest, triceps"},
                    {"name": "Squats",          "sets": "3", "reps": "15 reps","note": "Quads, glutes"},
                    {"name": "Plank",           "sets": "3", "reps": "30 sec", "note": "Core stability"},
                    {"name": "Stretching",      "sets": "1", "reps": "5 min",  "note": "Cool-down"},
                ],
            }
        ],
        "rest_days": ["Day 2 — Rest", "Day 3 — Rest"],
    })


# ─────────────────────────────────────────────────────────────
#  Diet rule firing
# ─────────────────────────────────────────────────────────────

def fire_diet_rule(user_facts: dict) -> dict:
    """
    Iterate through all diet rules and return the first match.

    Uses match_conditions() to check IF goal AND diet_preference
    both match the user's answers.

    Returns the matched diet recommendation dictionary.
    """
    for rule in DIET_RULES:
        if match_conditions(rule["conditions"], user_facts):
            return rule

    # Default fallback
    return {
        "id": "D-default",
        "label": "Balanced Diet",
        "foods": ["Vegetables", "Lean protein", "Whole grains", "Fruits", "Water"],
        "tip": "Stay hydrated and eat whole, minimally processed foods.",
        "calories": "Maintain your TDEE",
    }


# ─────────────────────────────────────────────────────────────
#  Chatbot rule firing
# ─────────────────────────────────────────────────────────────

def fire_chat_rule(user_message: str) -> str:
    """
    Simple keyword-based chatbot inference.

    Converts message to lowercase, then checks each rule's
    keyword list. Returns the response for the first matching rule.

    IF any keyword in rule_keywords IS IN user_message
    THEN return that rule's response.
    """
    message_lower = user_message.lower().strip()

    for keywords, response in CHAT_RULES:
        if any(keyword in message_lower for keyword in keywords):
            return response

    # Default response when no rule matches
    return (
        "Great question! For best results: follow your workout plan consistently, "
        "eat enough protein, stay hydrated, and get 7–9 hours of sleep. "
        "Anything more specific I can help with?"
    )