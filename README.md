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

DockShark is a futuristic container orchestration and monitoring experience built as a web application that visualizes a high-speed, eBPF-inspired container control plane. It combines live telemetry, animated container topology, operational health analysis, and terminal-style AI-assisted workflows in one immersive command center.

The project demonstrates a concept: container infrastructure can feel less like a collection of detached resources and more like a living, intelligent marine ecosystem.

## Live Demo

Open the deployed DockShark interface:

**https://ais-pre-ninb7ahekwsfrn4pszksdw-174758451431.asia-southeast1.run.app**

## Live Motion and Animations

DockShark is built as an active, continuously moving interface rather than a static dashboard.

- **Live ocean environment:** animated underwater backgrounds, depth layers, particles, currents, and environmental glow create a living command-center atmosphere.
- **Animated shark identity:** the DockShark logo and branding use predator-inspired motion and visual emphasis to make system activity feel immediate.
- **Container swarm movement:** container nodes, status indicators, and mesh relationships animate across the interface to communicate changing activity.
- **Live telemetry streams:** metric updates and operational events appear with real-time visual transitions instead of abrupt page-level refreshes.
- **Animated topology links:** the visual mesh uses moving connections and reactive node states to represent traffic and system relationships.
- **Smart alert motion:** beacon states, warning pulses, critical signals, and health indicators draw attention without hiding underlying metrics.
- **Terminal response effects:** AI and incident responses progress through animated terminal-style states, logs, and operator feedback.
- **Interactive modal motion:** inspection panels, chaos simulations, migration tools, and design controls open as focused operational overlays.
- **State-aware transitions:** healthy, warning, degraded, and critical states can change color, pulse behavior, and visual prominence.
- **Responsive motion:** animations are designed to remain visually useful on desktop and browser-based demo screens while preserving dashboard readability.

### Animation Experience

| Area | Visual behavior |
|---|---|
| Ocean background | Depth movement, ambient particles, and oceanic atmosphere |
| Header HUD | Live status signals, operator controls, and animated system information |
| Container swarm | Dynamic node layout, state changes, and swarm-level activity |
| Telemetry stream | Continuously updated operational events and metric presentation |
| Mesh topology | Animated links between containers, services, and nodes |
| Alert beacon | Pulsing warnings and visual priority signals |
| Terminal agent | Sequential responses, diagnostic activity, and command feedback |
| Modals | Focused overlays for inspection, migration, chaos testing, and customization |

Motion is used as an information layer: it helps operators notice health changes and system activity while keeping the interface organized and readable.

## Why DockShark?

Modern container tooling often suffers from:

- Heavy daemon overhead
- Noisy operational clutter
- Poor live observability
- Slow debugging workflows
- Fragmented interfaces

DockShark reimagines these experiences as a streamlined oceanic command interface where packet flows, container health, mesh topology, and operational responses remain visible in real time.

## Core Features

- Live telemetry dashboard with high-frequency metric streams
- Animated container mesh and swarm visualizations
- Ocean-inspired predator design language
- AI-powered operational query flow using Gemini
- Fallback diagnostic engine for local troubleshooting
- Express server with health and telemetry APIs
- Interactive container inspection
- Chaos simulation controls
- Docker migration studio
- Human-focused incident analysis
- Live stream controls
- Design customization tools
- Production build pipeline with Vite and TypeScript
- Responsive layout for desktop and browser demonstrations

## Technology Stack

- **Frontend:** React + TypeScript + Vite
- **Styling:** Tailwind CSS and custom CSS animations
- **Backend:** Express + Node.js
- **AI Integration:** Google Gemini through `@google/genai`
- **Visualization:** React components, live telemetry, CSS motion, and animated UI states
- **Runtime:** Node.js with an esbuild-based production build

## Project Structure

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
│   ├── index.css
│   ├── mockData.ts
│   ├── types.ts
│   ├── vite-env.d.ts
│   ├── assets/
│   └── components/
│       ├── ChaosSimulatorModal.tsx
│       ├── ContainerInspectModal.tsx
│       ├── ContainerSwarmGrid.tsx
│       ├── DesignCustomizerModal.tsx
│       ├── DockerComparisonModal.tsx
│       ├── DockerMigrationStudio.tsx
│       ├── HeaderHUD.tsx
│       ├── HumanIncidentDoctor.tsx
│       ├── LiveStreamControlBar.tsx
│       ├── LiveTelemetryStream.tsx
│       ├── OceanBackground.tsx
│       ├── SharkLogo.tsx
│       ├── SmartAlertsBeacon.tsx
│       ├── TerminalAgentShell.tsx
│       └── VisualMeshTopology.tsx
└── public/
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/saravanavel07/DarkShark_newcontainer.git
cd DarkShark_newcontainer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 4. Build for Production

```bash
npm run build
```

### 5. Run the Production Build

```bash
npm run start
```

## Environment Variables

DockShark can use Gemini for AI-powered operational responses.

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

If no API key is configured, the app uses an internal fallback diagnostic engine so the interface remains usable during local demos.

## API Highlights

The server exposes the following endpoints:

```text
GET  /api/health
GET  /api/telemetry/stats
POST /api/ai/agent
```

These endpoints support system status, telemetry metrics, and AI-guided container troubleshooting flows.

## Design Direction

DockShark follows an oceanic operational aesthetic:

- Dark deep-water color palette
- Gold and crimson signal accents
- Predator-inspired live motion
- Command-center terminal panels
- Real-time telemetry presentation
- Clear visual priority for healthy, warning, and critical states
- Motion that communicates system activity rather than simply decorating the interface

## Notes

- This is an experimental interface and concept project.
- The application demonstrates orchestration concepts rather than replacing a production container runtime.
- The public demo link is intentionally preserved for quick access.
- Live data should be considered simulated unless connected to a real telemetry or container-control backend.

## License

This repository does not currently include a declared license file. Review the repository permissions before copying or distributing the project beyond personal use.

## Author

Built by [saravanavel07](https://github.com/saravanavel07)

---

<p align="center">
  <strong>Track the swarm. Read the current. Respond like a predator.</strong>
</p>
