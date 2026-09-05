import { ContainerItem, SmartAlert, NetworkMeshNode, NetworkMeshLink, SimulationScenario } from './types';

export const INITIAL_CONTAINERS: ContainerItem[] = [
  {
    id: "ds-c01",
    name: "dockshark-ingress",
    image: "dockshark/mesh-edge",
    tag: "v2.8-pelagic",
    status: "hunting",
    cpu: 18.4,
    memoryMb: 14.8,
    memoryLimitMb: 128,
    networkRxKb: 4820,
    networkTxKb: 9240,
    ports: ["80:80", "443:443", "9090:eBPF"],
    uptime: "14d 8h 22m",
    replicas: 3,
    ipAddress: "10.42.0.1",
    meshTier: "surface",
    logs: [
      "[eBPF-CORE] Direct kernel socket map initialized at eth0",
      "[INGRESS] Routing 4,200 req/sec with zero iptables latency",
      "[SONAR-PING] Handshake verified with redis-coral in 0.08ms"
    ],
    healthScore: 99,
    dockerOverheadDeltaMb: 240,
  },
  {
    id: "ds-c02",
    name: "inference-mako",
    image: "dockshark/ai-sentinel",
    tag: "v3.1-quant",
    status: "running",
    cpu: 42.1,
    memoryMb: 88.5,
    memoryLimitMb: 512,
    networkRxKb: 1420,
    networkTxKb: 3890,
    ports: ["50051:gRPC"],
    uptime: "4d 12h 05m",
    replicas: 2,
    ipAddress: "10.42.0.2",
    meshTier: "pelagic",
    logs: [
      "[AI-CORE] Model weights loaded into shared memory zero-copy",
      "[SENTINEL] Anomaly detector: 0 out-of-bounds metrics in fleet",
      "[MAKO] Processing streaming telemetry tokens"
    ],
    healthScore: 96,
    dockerOverheadDeltaMb: 480,
  },
  {
    id: "ds-c03",
    name: "redis-coral",
    image: "dockshark/cache-fin",
    tag: "v7.4-turbo",
    status: "degraded",
    cpu: 68.9,
    memoryMb: 112.4,
    memoryLimitMb: 128,
    networkRxKb: 8930,
    networkTxKb: 12400,
    ports: ["6379:6379"],
    uptime: "21d 04h 11m",
    replicas: 2,
    ipAddress: "10.42.0.3",
    meshTier: "pelagic",
    logs: [
      "[WARNING] Memory consumption reached 87.8% of soft allocation",
      "[PREDATOR-MON] Dynamic memory ballooning triggered",
      "[eBPF] Diverting cold keys to abyssal swap buffer"
    ],
    healthScore: 78,
    dockerOverheadDeltaMb: 180,
  },
  {
    id: "ds-c04",
    name: "auth-predator",
    image: "dockshark/crypt-ocean",
    tag: "v1.9-hardened",
    status: "running",
    cpu: 12.2,
    memoryMb: 22.1,
    memoryLimitMb: 256,
    networkRxKb: 2100,
    networkTxKb: 2400,
    ports: ["8443:8443"],
    uptime: "18d 19h 40m",
    replicas: 4,
    ipAddress: "10.42.0.4",
    meshTier: "surface",
    logs: [
      "[AUTH] Ed25519 session tokens validated: 18,400/min",
      "[SECURITY] Zero unauthorized socket probes detected"
    ],
    healthScore: 100,
    dockerOverheadDeltaMb: 210,
  },
  {
    id: "ds-c05",
    name: "postgres-abyssal",
    image: "dockshark/lake-depths",
    tag: "v16.2-wal",
    status: "running",
    cpu: 28.6,
    memoryMb: 145.2,
    memoryLimitMb: 1024,
    networkRxKb: 3400,
    networkTxKb: 6700,
    ports: ["5432:5432"],
    uptime: "32d 11h 00m",
    replicas: 1,
    ipAddress: "10.42.0.5",
    meshTier: "abyssal",
    logs: [
      "[STORAGE] NVMe direct-IO stream active with 0.04ms fsync",
      "[REPLICATION] Abyssal follower synchronized at offset 88921"
    ],
    healthScore: 98,
    dockerOverheadDeltaMb: 350,
  },
  {
    id: "ds-c06",
    name: "vector-sonar",
    image: "dockshark/vector-index",
    tag: "v1.4-hnsw",
    status: "running",
    cpu: 31.0,
    memoryMb: 64.0,
    memoryLimitMb: 512,
    networkRxKb: 1950,
    networkTxKb: 2100,
    ports: ["9200:9200"],
    uptime: "9d 06h 15m",
    replicas: 2,
    ipAddress: "10.42.0.6",
    meshTier: "pelagic",
    logs: [
      "[HNSW] Index partitions warmed in unified L3 cache",
      "[SONAR] Nearest-neighbor query latency: 1.1ms"
    ],
    healthScore: 95,
    dockerOverheadDeltaMb: 290,
  },
  {
    id: "ds-c07",
    name: "worker-pelagic-01",
    image: "dockshark/flow-executor",
    tag: "v4.0-go",
    status: "hunting",
    cpu: 48.3,
    memoryMb: 34.2,
    memoryLimitMb: 256,
    networkRxKb: 5400,
    networkTxKb: 4800,
    ports: ["--:internal"],
    uptime: "2d 14h 50m",
    replicas: 6,
    ipAddress: "10.42.0.7",
    meshTier: "pelagic",
    logs: [
      "[WORKER] Consuming event queue: 8,400 messages/sec",
      "[AUTOSCALE] Shark Swarm controller maintained 6 target isolates"
    ],
    healthScore: 97,
    dockerOverheadDeltaMb: 310,
  },
  {
    id: "ds-c08",
    name: "telemetry-fin",
    image: "dockshark/pulse-aggregator",
    tag: "v2.2-ebpf",
    status: "running",
    cpu: 9.8,
    memoryMb: 18.6,
    memoryLimitMb: 128,
    networkRxKb: 7200,
    networkTxKb: 8100,
    ports: ["4317:OTLP", "9091:Prom"],
    uptime: "30d 01h 10m",
    replicas: 1,
    ipAddress: "10.42.0.8",
    meshTier: "surface",
    logs: [
      "[OTLP] eBPF ring buffer reading 120,000 tracepoints/sec",
      "[METRICS] Continuous delta transmitted to live HUD"
    ],
    healthScore: 99,
    dockerOverheadDeltaMb: 160,
  }
];

export const INITIAL_ALERTS: SmartAlert[] = [
  {
    id: "alt-01",
    timestamp: "Just now",
    severity: "critical",
    service: "redis-coral",
    targetContainer: "redis-coral",
    title: "High Memory Surge Threat (87.8% RSS)",
    message: "Approaching hard ceiling. Docker would silently trigger OOMKiller and terminate database queries. DockShark eBPF dynamic ballooning is active.",
    metric: "112.4 MB / 128 MB",
    metricTrigger: "RSS > 85% soft limit",
    autoRemediation: "Dynamic isolate ballooning (+64MB) & cache sweep",
    autoHealable: true,
    isResolved: false,
    actionLabel: "Auto-Balloon + Flush Cache"
  },
  {
    id: "alt-02",
    timestamp: "2m ago",
    severity: "warning",
    service: "inference-mako",
    targetContainer: "inference-mako",
    title: "Inference Latency Blip (>45ms)",
    message: "Batch queue backlog on replica #2 due to concurrent prompt stream. DockShark load balancer is shifting 30% traffic to cold spare.",
    metric: "48.2ms p99",
    metricTrigger: "p99 socket latency > 40ms",
    autoRemediation: "Spawn Mako Micro-Isolate replica #3",
    autoHealable: true,
    isResolved: false,
    actionLabel: "Spawn Mako Replica"
  },
  {
    id: "alt-03",
    timestamp: "14m ago",
    severity: "info",
    service: "dockshark-ingress",
    targetContainer: "dockshark-ingress",
    title: "Direct eBPF Socket Redirection Verified",
    message: "Zero packet drops observed across 1.4M incoming TLS handshakes. Hop latency verified at 0.08ms.",
    metric: "0.08ms latency",
    metricTrigger: "Kernel socket handshake OK",
    autoRemediation: "Zero-copy socket routing confirmed",
    autoHealable: false,
    isResolved: true,
    actionLabel: "View Topology Trace"
  }
];

export const MESH_NODES: NetworkMeshNode[] = [
  { id: "dockshark-ingress", label: "ingress-gateway", role: "ingress", x: 18, y: 50, status: "healthy", activeConnections: 1420, latencyMs: 0.08 },
  { id: "auth-predator", label: "auth-predator", role: "service", x: 40, y: 22, status: "healthy", activeConnections: 890, latencyMs: 0.12 },
  { id: "inference-mako", label: "inference-mako", role: "ai-worker", x: 44, y: 78, status: "stressed", activeConnections: 450, latencyMs: 0.42 },
  { id: "redis-coral", label: "redis-coral", role: "cache", x: 62, y: 30, status: "stressed", activeConnections: 2100, latencyMs: 0.14 },
  { id: "worker-pelagic-01", label: "worker-swarm", role: "service", x: 65, y: 70, status: "healthy", activeConnections: 1280, latencyMs: 0.18 },
  { id: "vector-sonar", label: "vector-sonar", role: "ai-worker", x: 82, y: 25, status: "healthy", activeConnections: 340, latencyMs: 0.22 },
  { id: "postgres-abyssal", label: "postgres-abyssal", role: "database", x: 86, y: 68, status: "healthy", activeConnections: 670, latencyMs: 0.16 },
];

export const MESH_LINKS: NetworkMeshLink[] = [
  { source: "dockshark-ingress", target: "auth-predator", protocol: "eBPF-Direct", bandwidthMbps: 1200, latencyMs: 0.12, packetLossPercent: 0 },
  { source: "dockshark-ingress", target: "inference-mako", protocol: "Zero-Copy", bandwidthMbps: 840, latencyMs: 0.42, packetLossPercent: 0 },
  { source: "auth-predator", target: "redis-coral", protocol: "eBPF-Direct", bandwidthMbps: 2400, latencyMs: 0.14, packetLossPercent: 0.01 },
  { source: "inference-mako", target: "worker-pelagic-01", protocol: "gRPC-Pelagic", bandwidthMbps: 1600, latencyMs: 0.18, packetLossPercent: 0 },
  { source: "redis-coral", target: "vector-sonar", protocol: "Zero-Copy", bandwidthMbps: 900, latencyMs: 0.22, packetLossPercent: 0 },
  { source: "worker-pelagic-01", target: "postgres-abyssal", protocol: "eBPF-Direct", bandwidthMbps: 3100, latencyMs: 0.16, packetLossPercent: 0 },
  { source: "vector-sonar", target: "postgres-abyssal", protocol: "Zero-Copy", bandwidthMbps: 450, latencyMs: 0.28, packetLossPercent: 0 },
];

export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: "sim-ddos",
    name: "Packet Storm / DDoS Wave",
    type: "ddos",
    severity: "critical",
    description: "Floods the ingress layer with 250,000 SYN packets/sec to test eBPF wire-speed drop filters vs Docker iptables lockup.",
    docksharkCountermeasure: "eBPF Shark-Filter drops malicious hashes in kernel space before allocating sk_buff. 0% CPU lockup.",
    impactDurationSec: 12
  },
  {
    id: "sim-oom",
    name: "Microservice Memory Leak (OOM Hazard)",
    type: "memory-leak",
    severity: "high",
    description: "Simulates an uncollected byte buffer in redis-coral growing past container allocation limits.",
    docksharkCountermeasure: "Shark Dynamic Memory Ballooning auto-allocates swap page table and flushes cold keys before OOMKiller strikes.",
    impactDurationSec: 10
  },
  {
    id: "sim-sever",
    name: "Node Crash & Shark Self-Heal",
    type: "node-sever",
    severity: "critical",
    description: "Hard-kills replica nodes to test sub-millisecond container migration and IP address preservation.",
    docksharkCountermeasure: "Autonomous Swarm Controller respawns micro-isolate in 38ms; re-points virtual socket with zero TCP reset.",
    impactDurationSec: 8
  },
  {
    id: "sim-surge",
    name: "Black Friday Traffic Surge (10x Load)",
    type: "traffic-surge",
    severity: "medium",
    description: "Simulates an abrupt surge of 50,000 checkout payloads across all worker nodes simultaneously.",
    docksharkCountermeasure: "Hydrodynamic auto-scale scales worker isolates from 6 to 18 within 85ms with balanced load distribution.",
    impactDurationSec: 15
  }
];

export const DOCKER_VS_DOCKSHARK_COMPARISON = [
  {
    feature: "Daemon Memory Footprint",
    docker: "1,200MB - 1,800MB (Heavy dockerd daemon + containerd + dockershim)",
    gordonAi: "N/A (Relies on standard Docker runtime)",
    dockshark: "18.4MB total (Direct micro-isolate runtime, zero heavyweight daemon)",
    winner: "dockshark",
    advantage: "98% reduction in memory overhead"
  },
  {
    feature: "Networking Architecture",
    docker: "Complex Linux bridges, veth pairs, NAT & brittle iptables rules",
    gordonAi: "Basic terminal prompts without network visibility",
    dockshark: "Zero-Overhead eBPF Mesh: kernel socket redirection, 0.08ms hop",
    winner: "dockshark",
    advantage: "15x faster container-to-container latency"
  },
  {
    feature: "Live Visualization",
    docker: "Limited / non-existent CLI tables (`docker ps`) or separate 3rd party tools",
    gordonAi: "Minimal or conversational text-only UI with no live topology",
    dockshark: "Fluid continuous motion topology, live packet flows, sonar radar, HUD",
    winner: "dockshark",
    advantage: "100% real-time animated spatial visibility"
  },
  {
    feature: "Debugging & Failure Recovery",
    docker: "Silent OOMKilled crashes, manual logs digging, lost networking state",
    gordonAi: "Static LLM advice without autonomous kernel execution",
    dockshark: "Predator Autonomous Healer: dynamic memory ballooning & instant failover",
    winner: "dockshark",
    advantage: "Sub-40ms automated self-healing without packet loss"
  },
  {
    feature: "Developer Experience & Branding",
    docker: "Monochrome static CLI, generic whale icon, high cognitive load",
    gordonAi: "Generic chat bot wrapper with minimal identity",
    dockshark: "Futuristic Oceanic Predator identity, live swimming shark, terminal agility",
    winner: "dockshark",
    advantage: "Engaging, memorable, lightning-fast developer delight"
  }
];
