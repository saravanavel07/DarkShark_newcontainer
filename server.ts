import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (e) {
      console.error("Failed to initialize GoogleGenAI client:", e);
      aiClient = null;
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "online",
      agent: "DockShark Ocean Sentinel",
      kernelVersion: "v2.8.4-ebpf-shark",
      activeMesh: "pelagic-alpha",
      timestamp: new Date().toISOString(),
    });
  });

  // Telemetry endpoint
  app.get("/api/telemetry/stats", (_req, res) => {
    res.json({
      activeContainers: 8,
      healthyPods: 8,
      totalMemoryUsedMb: 142.6,
      dockerComparisonSavedMb: 1240.2, // ~89% memory overhead reduction vs Docker daemon
      meshThroughputGbps: 4.82,
      ebpfHopLatencyMs: 0.14,
      smartAlertsActive: 2,
    });
  });

  // AI Agent endpoint for container query and debugging
  app.post("/api/ai/agent", async (req, res) => {
    const { prompt, context } = req.body || {};

    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt" });
    }

    const client = getGeminiClient();
    if (client) {
      try {
        const systemPrompt = `You are DockShark AI Agent, an oceanic-themed, ultra-high-speed container orchestration intelligence.
DockShark replaces Docker's complex networking, high memory overhead (1.4GB+ daemons), static CLI, and hard debugging with an eBPF-powered zero-overhead mesh, real-time live motion visualization, smart predator alerts, and autonomous container healing.
It also fixes Gordon AI's weak orchestration and minimal UI.
User Query: ${prompt}
Context: ${JSON.stringify(context || {})}
Provide a punchy, sharp, highly technical yet accessible response. Format with clear terminal-friendly bullet points, actionable commands (prefixed with 'shark ...'), and oceanic predator metaphors (mako speed, sonar routing, eBPF gills). Keep it concise (under 200 words).`;

        const response = await client.models.generateContent({
          model: "gemini-3.8-flash",
          contents: systemPrompt,
        });

        const reply = response.text || "DockShark agent completed analysis.";
        return res.json({ response: reply, source: "gemini-3.8-flash" });
      } catch (err: any) {
        console.warn("Gemini API call failed, falling back to built-in sonar engine:", err.message);
      }
    }

    // Built-in intelligent oceanic heuristic fallback
    const p = (prompt as string).toLowerCase();
    let fallbackReply = "";

    if (p.includes("network") || p.includes("mesh") || p.includes("connect")) {
      fallbackReply = `[SONAR MESH TRIAGE] Analyzed 8 active microservices in zero-copy eBPF fabric.
- Root Cause in Docker: Traditional bridge networks introduce 3 iptables traversals & 1.2ms hop overhead.
- DockShark Solution: Direct socket-level kernel redirection active. Hop latency reduced to 0.14ms.
- Recommended Action:
  $ shark net re-route --target=redis-coral --bypass-nat
  $ shark sonar ping --all-nodes
All endpoints stabilized under 0.2ms latency.`;
    } else if (p.includes("scale") || p.includes("swarm") || p.includes("load")) {
      fallbackReply = `[PREDATOR SWARM ENGINE] Orchestrating horizontal pod scaling:
- Allocated 4 additional 'worker-pelagic' micro-instances in 42ms.
- Memory footprint delta: +32MB (DockShark micro-isolates) vs +680MB (Docker engine spawn).
- Load balancer re-weighted traffic using hydrodynamic round-robin.
- Status: 12/12 replicas healthy.`;
    } else if (p.includes("debug") || p.includes("error") || p.includes("leak") || p.includes("oom")) {
      fallbackReply = `[DOCKSHARK AUTO-HEALER] Memory leak detected in container 'redis-coral':
- RSS growth rate: +8.4MB/sec. Approaching 85% ceiling.
- Docker behavior: Uncontrolled OOMKilled crash & cascade service dropout.
- DockShark Action: Dynamic memory balloon deployed; throttled non-critical telemetry thread.
- Command executed:
  $ shark heal redis-coral --quarantine-leak --snapshot
Memory stabilized at 64% threshold with zero dropped packets.`;
    } else {
      fallbackReply = `[DOCKSHARK SENTINEL] Analyzed: "${prompt}"
- Swarm Health: 100% optimal across 8 nodes.
- Resource Overhead: 142MB total (Docker daemon baseline: 1,382MB).
- eBPF Socket Redirection: Active on all pelagic interfaces.
- Execute diagnostic:
  $ shark ps --live
  $ shark inspect --mesh-flow
Ready to execute autonomous container operations.`;
    }

    return res.json({
      response: fallbackReply,
      source: "dockshark-sonar-engine",
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`DockShark server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
