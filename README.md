# Break the Lock, Build the Lock

An interactive, beginner-first Django web application that teaches **Post-Quantum Cryptography (PQC)** through everyday analogies, live HTML5 Canvas & SVG simulations, hands-on mini-games, a collapsible concept mindmap, a 3D Quantum-Safe Digital Twin, and a built-in Gemini AI guide.

---
Open at: https://post-quantum-cryptography-pn5i.onrender.com/
---

## Table of Contents

- [Overview](#overview)
- [Features & Pages](#features--pages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development Setup](#local-development-setup)
- [Environment Variables](#environment-variables)
- [AI Assistant (`/api/ask/`)](#ai-assistant-apiask)
- [Security & Educational Notes](#security--educational-notes)

---

## Overview

Modern internet security relies on public-key cryptography such as **RSA**, **ECC**, and **Diffie-Hellman**. While these locks are practically unbreakable for classical computers, a sufficiently large, error-corrected **Cryptographically Relevant Quantum Computer (CRQC)** running **Shor’s algorithm** could break them.

**Break the Lock, Build the Lock** makes this transition intuitive for learners with no prior cryptography background by combining:
1. **Plain-English analogies** alongside the underlying quantum and mathematical ideas.
2. **Real-time interactive visualizations** where learners manipulate sliders, waves, modular clocks, lattices, and network assets.
3. **Enterprise-style migration planning** using **Mosca’s rule** ($X + Y > Z$) and **Harvest-Now-Decrypt-Later (HNDL)** modeling.

---

## Features & Pages

### 1. Cover & Guided Learning Levels (`/`, `/levels/`, `/level/<n>/`)
- Animated landing cover and level hub.
- Progressive levels covering:
  - Locks, keys, and public-key intuition
  - Modular arithmetic ("clock math") and GCD
  - Period-finding in powers $\bmod N$
  - RSA and prime factoring
  - Waves, interference, and the Quantum Fourier Transform (QFT)
  - Qubits and superposition
  - Shor’s algorithm (Pick, Period, Peaks, Primes)
  - Lattices and the Shortest Vector Problem (SVP)
  - Learning With Errors (LWE) noise
  - Quantum key distribution / real-world PQC concepts
- Includes an **Explain Like I’m New** toggle and **Read Aloud** speech synthesis on level pages, plus progress tracking and points saved in browser `localStorage`.

### 2. Interactive Mindmap (`/mindmap/`)
- Built with dynamic SVG layout and smooth Bézier connectors (`learn/static/js/mindmap.js`).
- Starts collapsed with only the root title (**Post Quantum Cryptography**).
- Clicking the root reveals **10 core branches**; clicking any branch reveals its **Meaning**, **Analogy**, and **Key number**.
- Supports **Expand all**, **Collapse all**, **Fit view**, click-and-drag panning, and mouse-wheel / button zooming.

### 3. Quantum-Safe Digital Twin (`/twin/`)
- A 3D isometric campus network simulator (`learn/static/js/twin.js`) modeling realistic infrastructure assets:
  - **Edge TLS Gateway** (`ECDHE-P256` → `ML-KEM-768 + X25519`)
  - **Payment HSM / KMS** (`RSA-2048` → `ML-KEM-768`)
  - **Core Records DB** (`ECC-256` → `ML-KEM-768`)
  - **Site-to-Site VPN** (`DH-2048` → `ML-KEM-768`)
  - **IoT / Wi-Fi RADIUS** (`ECC-256` → `ML-KEM-768`)
  - **CI/CD Code Signer** (`RSA-2048` → `ML-DSA-65`)
  - **Archive SAN** (`AES-256-GCM`, holds against Grover’s algorithm)
  - **PQC Pilot Kiosk** (`ML-KEM-768`, already quantum-safe)
- Models a **Core Switch & Passive Fiber Tap** feeding **Eve’s HNDL Vault** (with a live harvested GB counter), **Mosca’s rule** ($X + Y > Z$) amber warning rings, rotatable 3D camera, 3 migration crews, and a simulated **CRQC (Shor + QFT)** attack.
- Includes a plain-English on-screen guide and a breakdown table of every component.

### 4. Threat · Yardstick · Clock (`/tyc/`)
- **Threat:** Interactive quantum attack simulator comparing RSA, ECC/DH, AES-128, AES-256, and Lattice (ML-KEM).
- **Yardstick:** Demonstrates how added noise masks repeating patterns from period-finding.
- **Clock:** Interactive **Mosca’s rule** planner comparing data shelf-life ($X$), migration time ($Y$), and estimated quantum arrival ($Z$).

### 5. Quiz, Why It Matters & Glossary (`/quiz/`, `/why/`, `/glossary/`)
- **Quiz & Rewards:** Multiple-choice questions with instant explanations, streak bonuses, and level filtering (`?level=<n>`).
- **Why It Matters:** Real-world motivation including *Harvest-Now-Decrypt-Later* and key-size scaling.
- **Glossary:** Searchable reference of PQC and quantum computing terms.

### 6. Built-in Gemini AI Guide (`Ask AI`)
- Floating chat widget present on every inner page (`learn/static/js/assistant.js`).
- Sends questions, recent chat history, and the user's current level to the Django backend (`/api/ask/`).
- Keeps the API key strictly on the server (never exposed to browser JavaScript).

---

## Tech Stack

- **Backend:** Python, Django (`>=4.2`), standard-library `urllib` for Gemini REST calls
- **Frontend:** Vanilla JavaScript, HTML5 Canvas (2D & isometric 3D projection), SVG, CSS3
- **Storage:** None required on the server (`DATABASES = {}`); learner points/progress use `localStorage`
- **Production Serving:** Gunicorn + WhiteNoise

---

## Project Structure

```text
pqc-django/
├── manage.py
├── requirements.txt
├── .env                          # Local environment variables (git-ignored)
├── .gitignore
├── pqc/
│   ├── __init__.py
│   ├── settings.py               # Loads .env, configures static files & middleware
│   ├── urls.py                   # Root URL routing
│   └── wsgi.py                   # WSGI entrypoint for Gunicorn
└── learn/
    ├── __init__.py
    ├── ai.py                     # /api/ask/ Gemini endpoint with rate limit & fallback
    ├── ctx.py                    # Navigation context processor
    ├── glossary.py               # Glossary entries
    ├── levels.py                 # Level content (intro, analogy, quantum & math notes)
    ├── quiz.py                   # Quiz questions & answers
    ├── urls.py                   # App routes
    ├── views.py                  # Template views
    ├── static/
    │   ├── css/style.css
    │   └── js/
    │       ├── main.js           # Core UI, level animations, quiz, TYC demos
    │       ├── games.js          # Level simulation math & canvas renderers
    │       ├── mindmap.js        # Collapsible SVG mindmap with pan/zoom
    │       ├── twin.js           # 3D Quantum-Safe Digital Twin simulation
    │       ├── cover_bg.js       # Cover page background animation
    │       └── assistant.js      # Floating Ask AI chat client
    └── templates/
        ├── base.html
        ├── app.html
        ├── cover.html
        ├── levels.html
        ├── level.html
        ├── mindmap.html
        ├── twin.html
        ├── tyc.html
        ├── quiz.html
        ├── why.html
        └── glossary.html
```

---

## Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd pqc-django
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv .venv
   # Windows (PowerShell):
   .venv\Scripts\Activate.ps1
   # Windows (CMD):
   .venv\Scripts\activate.bat
   # macOS / Linux:
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create a `.env` file** in the project root (next to `manage.py`):
   ```env
   GEMINI_API_KEY=your-google-ai-studio-api-key
   GEMINI_MODEL=gemini-4-hydrogen
   ```

5. **Run the server:**
   ```bash
   python manage.py runserver
   ```
   Open `http://127.0.0.1:8000/` in your browser.

---

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `GEMINI_API_KEY` | For Ask AI | *(none)* | Google AI Studio / Gemini API key |
| `GEMINI_MODEL` | No | `gemini-4-hydrogen` | Primary Gemini model name |
| `DEBUG` | No | `1` | Set to `0` in production |
| `SECRET_KEY` | In prod | `dev-only-change-me` | Django secret key |
| `ALLOWED_HOSTS` | In prod | `localhost,127.0.0.1` | Comma-separated allowed hostnames (e.g. `.onrender.com`) |

`pqc/settings.py` automatically loads `.env` if present, without overriding existing system environment variables.

---

## AI Assistant (`/api/ask/`)

- **Method:** `POST`
- **Payload:** `{ "message": "...", "history": [...], "level": "0" }`
- **Rate Limiting:** 15 requests per minute per client IP.
- **Resilience:** Automatically retries transient errors (`429`, `500`, `502`, `503`, `504`, or network hiccups) and falls back to `gemini-3.5-flash-lite` / `gemini-3.1-flash-lite` if the primary model is experiencing high demand.

---

## Security & Educational Notes

- **No database:** No user accounts or sensitive personal data are stored on the server.
- **API key protection:** `GEMINI_API_KEY` is read exclusively by Django on the server and never sent to the browser.
- **Classroom simulations:** The Shor’s algorithm, QFT, LWE, and Digital Twin demos run classical simulations designed to build intuition; they do not execute on real quantum hardware.
