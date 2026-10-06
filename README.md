# DockShark

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
</p>

<p align="center">
  <strong>Zero-daemon container intelligence for the oceanic edge of modern deployment.</strong>
</p>

DockShark is a futuristic container orchestration and monitoring experience built as a web app that simulates a high-speed, eBPF-driven container control plane. It blends live telemetry, animated topology views, autonomous health analysis, and terminal-style operations into a single interactive dashboard.

This project is designed to showcase a concept: what if container management felt less like raw infrastructure and more like a live, intelligent marine command center?

## Live demo

Open the app here:

https://ais-pre-ninb7ahekwsfrn4pszksdw-174758451431.asia-southeast1.run.app

## Why DockShark?

Modern container tooling often suffers from:

- heavy daemon overhead
- noisy operational clutter
- poor live observability
- slow debugging workflows
- fragmented UI experiences

DockShark reimagines this as a streamlined oceanic command interface where the system feels alive: packet flows, container health, mesh topology, and engineered responses are all visible in real time.

## Core features

- Live telemetry dashboard with high-frequency metric streams
- Animated container mesh visualizations
- Ocean-inspired “predator” design language
- AI-powered operational query endpoint using Gemini
- Fallback diagnostic engine for local logic and triage
- Express server with health and telemetry APIs
- Production build pipeline with Vite + TypeScript
- Responsive frontend for desktop and browser-based demos

## Technology stack

- Frontend: React + TypeScript + Vite
- Styling: Tailwind CSS
- Backend: Express + Node.js
- AI integration: Google Gemini via `@google/genai`
- Visualization: animated React UI and live telemetry styling
- Runtime: Node.js + esbuild-based production build

## Project structure

```text
DarkShark_newcontainer/
├── index.html
├── package.json
├── server.ts
├── tsconfig.json
├── vite.config.ts
├── metadata.json
├── PROJECT_LINKS.md
├── README.md
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   └── ...
├── public/
│   └── ...
└── dist/
    └── build output after npm run build
```

## Getting started

### 1) Clone the repository

```bash
git clone https://github.com/saravanavel07/DarkShark_newcontainer.git
cd DarkShark_newcontainer
```

### 2) Install dependencies

```bash
npm install
```

### 3) Start the local app

```bash
npm run dev
```

The app runs on:

```text
http://localhost:3000
```

### 4) Build for production

```bash
npm run build
```

### 5) Run the production build

```bash
npm run start
```

## Environment variables

This project supports AI-powered responses with Gemini when an API key is configured.

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_key_here
```

If no key is provided, the app falls back to an internal diagnostic engine to keep the experience running.

## API highlights

The server exposes a few useful endpoints:

```text
GET /api/health
GET /api/telemetry/stats
POST /api/ai/agent
```

These are used for system status, metrics, and AI-guided container troubleshooting flows.

## Design direction

DockShark follows an oceanic operational aesthetic:

- dark deep-water base palette
- gold and crimson signal accents
- predator-inspired motion effects
- command-center terminal panels
- real-time telemetry feel without overwhelming the user

## Notes

- This is an experimental interface and concept project.
- It is designed to showcase a high-concept orchestration dashboard rather than replace a production container runtime.
- The public demo link is intentionally preserved in the project documentation for quick access.

## License

This project does not currently declare a license file in the repository root. Please review the repository permissions before copying or distributing the project beyond personal use.

## Author

Built by [saravanavel07](https://github.com/saravanavel07)

---

<p align="center">
  <strong>Track the swarm. Read the current. Respond like a predator.</strong>
</p>
