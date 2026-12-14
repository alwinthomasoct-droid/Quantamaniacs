# Break the Lock, Build the Lock

An interactive, beginner-first Django site that teaches post-quantum cryptography in six animated levels (Track 04).

## Run it
```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver
```
Open http://127.0.0.1:8000/

## Structure
- `learn/levels.py` all lesson text (intro, recap, analogy, quantum explanation, worked example). Edit here.
- `learn/templates/` cover, level hub and level page.
- `learn/static/js/main.js` canvas animations (one per level) and the animated cover overlay.
- `learn/static/css/style.css` styling.

## Notes
- No database is used. The Shor demo is a classroom simulation on an ordinary computer, not a real quantum computation.
- For deployment set `DEBUG=0`, `SECRET_KEY`, `ALLOWED_HOSTS`, run `python manage.py collectstatic`, and serve static files (for example with WhiteNoise).

## AI assistant (Gemini)
A floating "Ask AI" chat appears on every inner page. The key stays on the server (never in the browser).
1. Create a free key in Google AI Studio.
2. Set it before running (PowerShell): `$env:GEMINI_API_KEY="your-key"`; macOS/Linux: `export GEMINI_API_KEY=your-key`
3. Optional: `GEMINI_MODEL` (default `gemini-3.8-flash`). If you get a model error, set the current model name from Google's docs.
Requests are limited to 15 per minute per visitor. The assistant knows which level you are viewing.
