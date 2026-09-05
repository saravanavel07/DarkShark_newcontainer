# DarkShark — Oceanic Container Agent & Live Stream Studio (Unique README)

> Lightweight, zero-daemon container orchestration with a live broadcast-style dashboard and eBPF-based direct-socket mesh.

---

## Public App (Important — Keep this link visible)

Launch the live demo directly in any browser (no Google sign-in required):

https://ais-pre-ninb7ahekwsfrn4pszksdw-174758451431.asia-southeast1.run.app

> This public URL is intentionally preserved and must remain unchanged.

---

## What is DarkShark?

DarkShark is an experimental frontend-first studio that visualizes and controls a novel "zero-daemon" container runtime. It blends real-time telemetry, animated topology views, a realistic shark mascot, and developer tooling into a single live experience.

Key goals:
- Demonstrate low-overhead container management patterns using cgroups v2 and namespaces.
- Visualize an eBPF-powered direct-socket mesh with low-latency packet flows.
- Provide an interactive live-stream-style UI for monitoring, chaos testing, and remediation.

---

## Highlights (What you'll see in the UI)

- Live broadcast bar with 60 FPS telemetry and throughput meters.
- Topology radar showing packet flows between container tiers.
- Container fleet matrix with instantaneous health metrics and one-click remediation.
- Interactive agent-like terminal for simulated controls (bench, heal, chaos, scale).
- Realistic gold shark emblem with motion and visual polish.

---

## Technology Stack

- Frontend: React + TypeScript + Vite
- Styling: Tailwind CSS
- Icons: Lucide React
- Server: Node.js + Express (simple middleware for dev/prod previews)

---

## Quickstart (Local)

1. Clone the repo

   git clone https://github.com/saravanavel07/DarkShark_newcontainer.git

2. Install dependencies

   npm install

3. Start development server (Vite)

   npm run dev

4. Build for production

   npm run build

5. Preview production build

   npm run start

Open http://localhost:3000 to view the app locally.

---

## Notes & Attribution

- This README intentionally preserves the public demo URL above. If you mirror or fork this repository, keep that link visible only if you are authorized to host or reference the demo.
- The project is an experimental visualization and is not intended as a production container runtime replacement.

---

## Contact / Contribute

Found an issue or want to contribute? Open an issue or a PR in this repository. For quick feedback, use the Issues tab on GitHub.


---

_This README was refreshed to provide a focused, unique overview while keeping the public demo link unchanged as requested._