"""
app.py
══════
Flask application factory and entry point.

This file is intentionally small — it only creates the Flask app
and registers the routes Blueprint. All logic lives elsewhere:

  knowledge_base.py   → all IF-THEN rules
  inference_engine.py → forward chaining logic
  routes.py           → URL endpoints
  static/css/         → stylesheets
  static/js/          → JavaScript
  templates/          → HTML templates
"""

from dotenv import load_dotenv
load_dotenv()                    # ← MUST be before importing routes

from flask import Flask
from routes import main


def create_app():
    """
    Application factory.
    Creates and configures the Flask app instance.
    """
    app = Flask(__name__)

    # Register the routes blueprint
    app.register_blueprint(main)

    return app


# ─────────────────────────────────────────────────────────────
#  Entry point
# ─────────────────────────────────────────────────────────────

if __name__ == "__main__":
    app = create_app()
    app.run(debug=False, port=5000, use_reloader=False)