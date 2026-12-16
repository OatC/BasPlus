# BasPlus — BAS+ Prototype (Front-End Only)

**What this is:** A runnable front-end prototype of the improved BAS+ UTM shuttle app. It implements the wireframes and the improvements IP1–IP3. **No backend, no database, no login, no hosting** — all context is simulated in the demo panel.

**Repository:** `https://github.com/OatC/BasPlus`

## How to run (exact commands)

**Option A — just open the file (no install):**
1. Download/clone this repo.
2. Open `index.html` in any modern browser (Chrome/Edge/Firefox). Done — no build step.

**Option B — local server (recommended, avoids file:// quirks):**
```bash
# Requires: Python 3.10+ (check: python3 --version)
python3 -m http.server 8000
# Then open: http://localhost:8000/index.html
```
Or with Node (if you prefer):
```bash
# Requires: Node.js 18+ (check: node --version)
npx serve .
```

**Versions used:** HTML5, CSS3 (no framework), JavaScript ES6 (no framework, no build). Tested on Chrome 120+ / Edge 120+ / Firefox 121+. No `npm install` needed.

## How to use the demo panel

The right-hand **Demo panel** simulates context. Screens react **automatically** — you do not need to tap the phone:

| Try this | What happens automatically | Rule |
|---|---|---|
| Set **ETA = 3** | Arrival banner appears on Next-bus screen (once only, no 30-second repeat) | R2 |
| Tap **BLE: Bus nearby? Yes** | Bus-pass screen opens by itself | R1 |
| Tap **Network: Offline** | Offline screen appears; cached pass still works | R5 |
| Set **Location = Walking** (ETA > 5) | Walking arrow + distance appears | R4 |
| Tap **Snooze today: On** | All alerts pause (student control wins) | R5 / IP2 |

Also try: **Snooze 1 hour** / **Not taking bus today** on the banner or Why screen — undo in **1 tap** (≤2 taps required). Toggle **EN | BM** in the header to switch English / Bahasa Melayu. Every screen shows its contrast badge (16.1:1) and uses 48 dp buttons with screen-reader labels.

## Folder structure

```
BasPlus/
├── index.html          # All 6 screens + demo panel (S1–S6)
├── css/
│   └── style.css       # Design tokens: one font scale, one palette, one button style
├── js/
│   └── app.js          # Context simulation + rules engine (R1–R5) + i18n EN/BM
└── README.md           # This file
```

## Scope & limitations

- **In scope:** 6 screens/states, auto-reactive rules, bilingual UI, accessibility (contrast, 48 dp, aria-labels), student snooze/undo, offline cached pass, Close-pass button.
- **Out of scope (by brief):** No real GPS/BLE, no server/ETA calculation, no database, no login, no push notifications, no hosting. ETA/confidence/freshness are simulated values.
- **Limitations:** QR is a placeholder graphic; map is schematic; rule log is in-memory only; delete-my-data is local demo only.

## Git history

```bash
git log --oneline --date=short --format="%h %ad %s"
```
