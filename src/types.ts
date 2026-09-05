export type ContainerStatus = 'hunting' | 'running' | 'degraded' | 'healing' | 'paused' | 'stopped';

export interface ContainerItem {
  id: string;
  name: string;
  image: string;
  tag: string;
  status: ContainerStatus;
  cpu: number; // percentage 0-100
  memoryMb: number;
  memoryLimitMb: number;
  networkRxKb: number;
  networkTxKb: number;
  ports: string[];
  uptime: string;
  replicas: number;
  ipAddress: string;
  meshTier: 'surface' | 'pelagic' | 'abyssal';
  logs: string[];
  healthScore: number; // 0-100
  dockerOverheadDeltaMb: number; // memory saved compared to Docker daemon
}

export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface SmartAlert {
  id: string;
  timestamp: string;
  severity: AlertSeverity;
  service?: string;
  targetContainer?: string;
  title: string;
  message: string;
  metric?: string;
  metricTrigger?: string;
  autoRemediation?: string;
  autoHealable: boolean;
  isResolved: boolean;
  actionLabel?: string;
}

export interface NetworkMeshNode {
  id: string;
  label: string;
  role: 'ingress' | 'service' | 'cache' | 'database' | 'ai-worker';
  x: number; // percentage in svg canvas
  y: number;
  status: 'healthy' | 'stressed' | 're-routing';
  activeConnections: number;
  latencyMs: number;
}

export interface NetworkMeshLink {
  source: string;
  target: string;
  protocol: 'eBPF-Direct' | 'gRPC-Pelagic' | 'Zero-Copy';
  bandwidthMbps: number;
  latencyMs: number;
  packetLossPercent: number;
}

export interface TelemetrySnapshot {
  time: string;
  cpuUsage: number;
  memoryUsageMb: number;
  networkGbps: number;
  ebpfIoOps: number;
  hopLatencyMs: number;
  dockerBenchmarkOverheadMb: number;
}

export interface SimulationScenario {
  id: string;
  name: string;
  type: 'ddos' | 'memory-leak' | 'partition' | 'node-sever' | 'traffic-surge';
  severity: 'critical' | 'high' | 'medium';
  description: string;
  docksharkCountermeasure: string;
  impactDurationSec: number;
}

export interface TerminalLogEntry {
  id: string;
  timestamp: string;
  source: 'KERNEL' | 'SONAR' | 'SWARM' | 'AGENT' | 'eBPF' | 'USER';
  level: 'info' | 'warn' | 'error' | 'success' | 'predator';
  text: string;
}

export type ThemeMode = 'human-craft' | 'deep-marine' | 'nordic-sre' | 'midnight-carbon';
export type LayoutDensity = 'spacious' | 'compact';
export type SharkMotionStyle = 'hydro-living' | 'minimalist' | 'sonar-blueprint';
export type BackgroundStyle = 'particles' | 'blueprint-grid' | 'clean';
export type AccentColor = 'teal' | 'cyan' | 'emerald' | 'indigo' | 'coral';

export interface DesignConfig {
  theme: ThemeMode;
  density: LayoutDensity;
  sharkMotion: SharkMotionStyle;
  background: BackgroundStyle;
  accentColor: AccentColor;
  showScanlines: boolean;
  reducedMotion: boolean;
}
