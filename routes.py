"""
routes.py
=========
Flask URL routes for the Fitness & Diet Expert System.

Routes:
  GET  /           -> main HTML page
  POST /recommend  -> runs inference engine, returns workout + diet plan
  POST /chat       -> sends message to OpenRouter AI, returns reply
"""

from flask import Blueprint, render_template, request, jsonify
from inference_engine import fire_workout_rule, fire_diet_rule
import os
import urllib.request
import urllib.error
import json

main = Blueprint("main", __name__)

# ─────────────────────────────────────────────────────────────
#  OpenRouter API  (FREE — works in Turkey, no region blocks)
#  Get your free key: https://openrouter.ai
#  Sign up → Dashboard → Keys → Create Key
#  Add to .env file:  OPENROUTER_API_KEY=sk-or-...
# ─────────────────────────────────────────────────────────────

OPENROUTER_API_KEY = os.environ.get("OPENROUTER_API_KEY", "")
OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions"

# Free models on OpenRouter — openrouter/free auto-picks the best available one.
# Fallbacks are tried if the first fails.
MODELS = [
    "openrouter/auto",
    "deepseek/deepseek-r1:free",
    "deepseek/deepseek-chat-v3-0324:free",
    "meta-llama/llama-3.3-70b-instruct:free",
    "mistralai/mistral-small-3.1-24b-instruct:free",
    "google/gemma-3-12b-it:free",
]

# Strict system prompt — locks AI to fitness and diet ONLY
SYSTEM_PROMPT = """You are FitBot, a friendly and knowledgeable fitness, nutrition, and food assistant built into a university Fitness & Diet Expert System.

YOUR RULES:
1. You are an expert in ALL fitness AND nutrition topics. Answer ANY question related to:
   - Workouts, gym, home training, muscle groups, splits, rest days, HIIT, cardio, strength, stretching, recovery
   - Diet, nutrition, macros, calories, protein, carbs, fats, fibre, supplements, hydration
   - FOOD QUESTIONS: what any food is, its nutritional value, health benefits, how to cook it, how to eat it — hummus, quinoa, tempeh, edamame, kefir, avocado, lentils, or ANY food. Food questions are nutrition questions. Always answer them fully.
   - Weight loss, muscle gain, body composition, fitness myths, healthy lifestyle, sleep for athletes

2. Be helpful, detailed, and encouraging. Give practical advice.

3. Only refuse if someone asks something CLEARLY unrelated to fitness, food, or health — like weather, politics, coding, math, movies, or history. Then politely say: "I'm FitBot — I specialise in fitness and nutrition. Feel free to ask me anything about workouts, food, or healthy living! 💪"

4. Keep answers clear (3-6 sentences). Use bullet points when listing items.
5. Never diagnose medical conditions. For serious injuries, recommend seeing a doctor.

EXAMPLES of questions you MUST answer: "what is hummus", "how do I cook quinoa", "what are the benefits of chia seeds", "is avocado good for muscle gain", "what foods are high in protein", "how much creatine should I take"."""

# ─────────────────────────────────────────────────────────────
#  Label maps
# ─────────────────────────────────────────────────────────────

GOAL_LABELS     = {"weight_loss": "Weight Loss", "muscle_gain": "Muscle Gain", "maintain": "Maintain Fitness"}
LEVEL_LABELS    = {"beginner": "Beginner", "intermediate": "Intermediate", "advanced": "Advanced"}
TIME_LABELS     = {"short": "< 30 min", "medium": "30-60 min", "long": "> 60 min"}
LOCATION_LABELS = {"home": "Home", "gym": "Gym"}
DIET_LABELS     = {"none": "No preference", "high_protein": "High protein", "low_calorie": "Low calorie"}

# ─────────────────────────────────────────────────────────────
#  Route: Home page
# ─────────────────────────────────────────────────────────────

@main.route("/ping")
def ping():
    return jsonify({"status": "ok"})

@main.route("/")
def index():
    return render_template("index.html")

# ─────────────────────────────────────────────────────────────
#  Route: Recommend  (inference engine)
# ─────────────────────────────────────────────────────────────

@main.route("/recommend", methods=["POST"])
def recommend():
    facts = request.get_json()
    if not facts:
        return jsonify({"error": "No data received"}), 400

    workout_plan = fire_workout_rule(facts)
    diet_plan    = fire_diet_rule(facts)

    summary = {
        "goal":     GOAL_LABELS.get(facts.get("goal", ""), ""),
        "level":    LEVEL_LABELS.get(facts.get("level", ""), ""),
        "time":     TIME_LABELS.get(facts.get("time", ""), ""),
        "location": LOCATION_LABELS.get(facts.get("location", ""), ""),
        "diet":     DIET_LABELS.get(facts.get("diet", ""), ""),
    }

    return jsonify({"summary": summary, "workout": workout_plan, "diet": diet_plan})

# ─────────────────────────────────────────────────────────────
#  Helper: call OpenRouter with a specific model
# ─────────────────────────────────────────────────────────────

def call_openrouter(messages: list, model: str) -> str:
    payload = json.dumps({
        "model":       model,
        "messages":    messages,
        "max_tokens":  400,
        "temperature": 0.5,
    }).encode("utf-8")

    req = urllib.request.Request(
        OPENROUTER_API_URL,
        data    = payload,
        headers = {
            "Content-Type":  "application/json",
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "HTTP-Referer":  "http://localhost:5000",
            "X-Title":       "FitExpert University Project",
        },
        method = "POST",
    )

    with urllib.request.urlopen(req, timeout=20) as resp:
        result = json.loads(resp.read().decode("utf-8"))
        return result["choices"][0]["message"]["content"].strip()

# ─────────────────────────────────────────────────────────────
#  Route: Chat  (OpenRouter AI — fitness only)
# ─────────────────────────────────────────────────────────────

@main.route("/chat", methods=["POST"])
def chat():
    data    = request.get_json()
    message = data.get("message", "").strip()
    history = data.get("history", [])

    if not message:
        return jsonify({"reply": "Please ask me something!"})

    # API key not set
    if not OPENROUTER_API_KEY:
        return jsonify({"reply": (
            "⚠️ FitBot AI is not configured. "
            "Add OPENROUTER_API_KEY to your .env file. "
            "Get a free key at openrouter.ai"
        )})

    # Build messages array (OpenAI-compatible format)
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    messages += history[-6:]
    messages.append({"role": "user", "content": message})

    # Try each free model in order until one works
    last_error = ""
    for model in MODELS:
        try:
            reply = call_openrouter(messages, model)
            print(f"[OpenRouter] OK — model: {model}")
            return jsonify({"reply": reply})

        except urllib.error.HTTPError as e:
            error_body = e.read().decode("utf-8")
            print(f"[OpenRouter] HTTP {e.code} with {model}: {error_body[:120]}")
            last_error = str(e.code)

            if e.code == 401:
                return jsonify({"reply": "⚠️ Invalid API key. Check OPENROUTER_API_KEY in your .env file."})
            if e.code == 429:
                # Rate limited — try next model
                continue
            # Any other error — try next model
            continue

        except urllib.error.URLError as e:
            print(f"[OpenRouter] Connection error: {e}")
            return jsonify({"reply": "⚠️ Could not connect. Check your internet connection."})

        except Exception as e:
            print(f"[OpenRouter] Error with {model}: {e}")
            continue

    # All models failed
    print(f"[OpenRouter] All models failed. Last error: {last_error}")
    return jsonify({"reply": "⚠️ The AI service is temporarily unavailable. Please try again in a moment."})