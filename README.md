# Cycling Training Tracker

A Next.js + Material UI planner for cycling sessions. Set the total time, a warm-up and cool-down block at each end, and a list of intervals (mode, minutes, speed) that repeats until the middle of the session is full.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `app/layout.js` – root layout
- `app/page.js` – planner UI (Material UI)
- `lib/timeline.js` – builds the minute-by-minute plan and computes totals and average speed
