<p align="center">
  <img src="https://raw.githubusercontent.com/saravanavel07/DarkShark_newcontainer/main/src/assets/images/dockshark_gold_logo_1788584962566.jpg" alt="Original DockShark gold shark logo" width="360" />
</p>

<h1 align="center">DockShark</h1>

<p align="center"><strong>Track the swarm. Read the current. Respond like a predator.</strong></p>

<p align="center">
  <a href="https://ais-pre-ninb7ahekwsfrn4pszksdw-174758451431.asia-southeast1.run.app"><strong>🌊 Launch the live demo</strong></a>
</p>

<p align="center">
  <img src="assets/readme-particles.svg" alt="Animated underwater particles and DockShark telemetry wave" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
</p>

DockShark is a futuristic container-orchestration dashboard concept. It brings an oceanic visual style to container fleet monitoring, telemetry, topology, alerts, and AI-assisted operational interactions.

## ✨ Highlights

- **Live-motion interface** with underwater depth, ambient glow, telemetry waves, and floating particles.
- **Container fleet dashboard** with topology links, health indicators, and interactive controls.
- **Operations tools** including a terminal-style agent, alerts, and chaos simulations.
- **Responsive technology showcase** with animated technology cards.
- **Reduced-motion support** for visitors who prefer fewer animations.

> **Demo note:** The public demo is a visual concept. Treat operational metrics and container actions as simulated unless connected to a real telemetry or control backend.

## 🧰 Tech stack

| Area | Technology | Purpose |
|---|---|---|
| UI | React 19 | Interactive component-based interface |
| Language | TypeScript | Typed frontend and server code |
| Build tool | Vite 6 | Frontend development and bundling |
| Styling | Tailwind CSS 4 + custom CSS | Layout, visual theme, and animations |
| Server | Node.js + Express 4 | HTTP server and API endpoints |
| AI integration | Google GenAI SDK | Gemini-powered operational responses |
| Motion | Motion | Interface animations |
| Icons | Lucide React | UI icons |

## 🚀 Run locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/saravanavel07/DarkShark_newcontainer.git
cd DarkShark_newcontainer
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build and run the production server:

```bash
npm run build
npm run start
```

## 🔐 Environment variables

To enable Gemini-powered operational responses, create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

Without a key, the app uses its internal fallback diagnostic engine for local demos.

## 🔌 API highlights

```text
GET  /api/health
GET  /api/telemetry/stats
POST /api/ai/agent
```

## 🌐 Links

- **Live demo:** [Open DockShark](https://ais-pre-ninb7ahekwsfrn4pszksdw-174758451431.asia-southeast1.run.app)
- **Project links:** [Deployment and access details](PROJECT_LINKS.md)

## 📄 License

No license file is currently declared. Please review repository permissions before redistributing this project.

<p align="center"><sub>Built by <a href="https://github.com/saravanavel07">saravanavel07</a></sub></p>
