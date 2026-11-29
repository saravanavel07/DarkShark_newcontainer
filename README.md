# DockShark

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
</p>

<p align="center"><strong>Zero-daemon container intelligence for the oceanic edge of modern deployment.</strong></p>

DockShark is a futuristic container orchestration and monitoring experience built as a web application. It visualizes a high-speed, eBPF-inspired container control plane through live telemetry, animated topology, container health, and operator tools. This is an experimental interface concept; it does not replace a production container runtime.

## Live Demo

[Open the deployed DockShark interface](https://ais-pre-ninb7ahekwsfrn4pszksdw-174758451431.asia-southeast1.run.app)

## Live Technology Stack

The application includes an animated technology-stack showcase beneath the dashboard. It presents medium-sized official brand marks, subtle staggered floating motion, hover highlights, responsive cards, and links to each technology's documentation. Motion respects the user's reduced-motion preference. The original marks are served by [Simple Icons](https://simpleicons.org/).

| Area | Technology | Role |
|---|---|---|
| UI | React 19 | Component-based interactive interface |
| Language | TypeScript | Typed application and server code |
| Build/dev server | Vite 6 | Frontend development and production bundling |
| Styling | Tailwind CSS 4 + custom CSS | Layout, visual theme, and animations |
| Backend | Node.js + Express 4 | HTTP server and API endpoints |
| AI | Google Gemini (`@google/genai`) | AI-assisted operational responses |
| Motion | Motion | Animation library available to the interface |
| Icons | Lucide React | Interface controls and symbols |

### Technology articles and official guides

- [React: Quick Start](https://react.dev/learn)
- [TypeScript: The Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Vite: Getting Started](https://vite.dev/guide/)
- [Tailwind CSS: Installation](https://tailwindcss.com/docs/installation)
- [Node.js: Learn](https://nodejs.org/en/learn)
- [Express: Getting Started](https://expressjs.com/en/starter/hello-world.html)
- [Gemini API: Documentation](https://ai.google.dev/gemini-api/docs)
- [Motion for React: Documentation](https://motion.dev/docs/react)

## Live Motion and Features

- Animated underwater backgrounds, depth layers, particles, and ambient glow.
- Container swarm, topology links, telemetry, and health indicators with live visual transitions.
- Terminal-style agent responses, alerts, and incident feedback.
- Interactive container inspection, chaos simulations, migration tools, and design controls.
- Responsive dashboard and animated technology cards with reduced-motion support.

## Getting Started

```bash
git clone https://github.com/saravanavel07/DarkShark_newcontainer.git
cd DarkShark_newcontainer
npm install
npm run dev
```

Open `http://localhost:3000`.

Build and run the production server:

```bash
npm run build
npm run start
```

## Environment Variables

For Gemini-powered operational responses, create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

Without a key, the app uses an internal fallback diagnostic engine for local demos.

## API Highlights

```text
GET  /api/health
GET  /api/telemetry/stats
POST /api/ai/agent
```

## Project Structure

```text
DarkShark_newcontainer/
├── server.ts
├── package.json
├── README.md
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    └── components/
        ├── TechStackShowcase.tsx
        └── tech-stack.css
```

## Notes

- This is an experimental interface and concept project. Live operational data should be treated as simulated unless connected to a real telemetry or container-control backend.
- The public demo link is provided for quick access; availability may change.
- No license file is currently declared. Review repository permissions before redistributing the project.

## Author

Built by [saravanavel07](https://github.com/saravanavel07).

<p align="center"><strong>Track the swarm. Read the current. Respond like a predator.</strong></p>
