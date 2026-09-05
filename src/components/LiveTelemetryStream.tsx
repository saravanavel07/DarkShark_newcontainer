import React, { useState, useEffect } from 'react';
import { TelemetrySnapshot, ThemeMode, LayoutDensity } from '../types';
import { Activity, Cpu, HardDrive, Waves, Zap, ArrowDownUp } from 'lucide-react';

interface LiveTelemetryStreamProps {
  isSimulating: boolean;
  theme?: ThemeMode;
  density?: LayoutDensity;
}

export const LiveTelemetryStream: React.FC<LiveTelemetryStreamProps> = ({
  isSimulating,
  density = 'spacious',
}) => {
  const isCompact = density === 'compact';

  const [history, setHistory] = useState<TelemetrySnapshot[]>(() => {
    // Seed initial 18 data points
    return Array.from({ length: 18 }, (_, i) => {
      const baseCpu = 24 + Math.sin(i * 0.5) * 8;
      return {
        time: `${i}s`,
        cpuUsage: baseCpu,
        memoryUsageMb: 138 + Math.cos(i * 0.4) * 6,
        networkGbps: 3.8 + Math.sin(i * 0.8) * 0.8,
        ebpfIoOps: 85000 + Math.floor(Math.sin(i) * 12000),
        hopLatencyMs: 0.12 + Math.random() * 0.04,
        dockerBenchmarkOverheadMb: 1380 + Math.random() * 40,
      };
    });
  });

  const [activeTab, setActiveTab] = useState<'cpu' | 'memory' | 'network' | 'latency'>('cpu');

  // Push new data points continuously to create rolling ocean telemetry wave
  useEffect(() => {
    const interval = setInterval(() => {
      setHistory((prev) => {
        const last = prev[prev.length - 1];
        const nextTime = `${parseInt(last.time) + 1}s`;

        // If simulation is active, inject sharp turbulence in metrics
        const nextCpu = Math.min(95, Math.max(12, 
          (last.cpuUsage + (Math.random() * 10 - 4.5)) * (isSimulating ? 1.08 : 1)
        ));

        const nextMemory = Math.min(220, Math.max(125,
          last.memoryUsageMb + (isSimulating ? 6 : (Math.random() * 4 - 2))
        ));

        const nextNet = Math.min(18, Math.max(2.1,
          (last.networkGbps + (Math.random() * 1.2 - 0.5)) * (isSimulating ? 1.4 : 1)
        ));

        const nextLatency = isSimulating
          ? +(0.35 + Math.random() * 0.25).toFixed(2)
          : +(0.11 + Math.random() * 0.06).toFixed(2);

        const newPoint: TelemetrySnapshot = {
          time: nextTime,
          cpuUsage: Math.round(nextCpu * 10) / 10,
          memoryUsageMb: Math.round(nextMemory * 10) / 10,
          networkGbps: Math.round(nextNet * 10) / 10,
          ebpfIoOps: Math.round(82000 + Math.random() * 16000 * (isSimulating ? 2 : 1)),
          hopLatencyMs: nextLatency,
          dockerBenchmarkOverheadMb: 1380 + Math.random() * 30,
        };

        return [...prev.slice(1), newPoint];
      });
    }, 850);

    return () => clearInterval(interval);
  }, [isSimulating]);

  const latest = history[history.length - 1] || {
    cpuUsage: 28,
    memoryUsageMb: 142,
    networkGbps: 4.2,
    hopLatencyMs: 0.14,
    dockerBenchmarkOverheadMb: 1380,
  };

  // Generate SVG path coordinates for smooth continuous wave
  const getSvgPathData = (metricKey: keyof TelemetrySnapshot, minVal: number, maxVal: number) => {
    const width = 500;
    const height = 120;
    const step = width / (history.length - 1);

    const points = history.map((pt, idx) => {
      const val = pt[metricKey] as number;
      const normalized = Math.max(0, Math.min(1, (val - minVal) / (maxVal - minVal)));
      const x = idx * step;
      const y = height - normalized * (height - 24) - 12;
      return { x, y };
    });

    // Build smooth cubic bezier curve through points
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX = (p0.x + p1.x) / 2;
      d += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`;
    }

    const areaD = `${d} L 500 120 L 0 120 Z`;

    return { lineD: d, areaD, points };
  };

  const currentConfig = {
    cpu: { key: 'cpuUsage' as keyof TelemetrySnapshot, min: 0, max: 100, unit: '%', label: 'Cluster CPU Hydro-Load' },
    memory: { key: 'memoryUsageMb' as keyof TelemetrySnapshot, min: 100, max: 240, unit: 'MB', label: 'Micro-Isolate Footprint' },
    network: { key: 'networkGbps' as keyof TelemetrySnapshot, min: 0, max: 20, unit: 'Gbps', label: 'eBPF Direct Throughput' },
    latency: { key: 'hopLatencyMs' as keyof TelemetrySnapshot, min: 0, max: 0.7, unit: 'ms', label: 'Zero-Bridge Socket Latency' },
  }[activeTab];

  const { lineD, areaD, points } = getSvgPathData(currentConfig.key, currentConfig.min, currentConfig.max);

  return (
    <div className={`flex flex-col rounded-2xl border border-[#e7d8c9]/18 bg-[#0a111c]/80 backdrop-blur-2xl transition-all font-['Syne','Plus_Jakarta_Sans',sans-serif] text-[#f5efe6] shadow-[0_8px_32px_rgba(0,0,0,0.55)] ${
      isCompact ? 'p-3' : 'p-4'
    }`}>
      
      {/* Header with White & Sand Accents and Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-[#e7d8c9]/15">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl border border-[#e7d8c9]/25 bg-[#121c2d]/70 text-[#e7d8c9]">
            <Waves className="w-4 h-4 text-[#e7d8c9] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-['Syne',sans-serif] font-bold tracking-wide text-white">
                LIVE TELEMETRY STREAM
              </h3>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#e7d8c9]/15 text-[#eddcc8] border border-[#e7d8c9]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                850ms TICK
              </span>
            </div>
            <p className="text-[11px] text-[#c4b5a2] font-sans">
              Continuous live kernel sampling without dockerd telemetry daemon stalls
            </p>
          </div>
        </div>

        {/* Metric Selector Tabs */}
        <div className="flex items-center gap-1 rounded-xl p-1 text-xs font-['Syne',sans-serif] border border-[#e7d8c9]/20 bg-[#060b13]/80">
          {[
            { id: 'cpu', label: 'CPU Wave', icon: Cpu },
            { id: 'memory', label: 'Isolates (MB)', icon: HardDrive },
            { id: 'network', label: 'Throughput', icon: ArrowDownUp },
            { id: 'latency', label: 'Latency (ms)', icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-telemetry-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all font-semibold ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-400/25 to-teal-400/25 text-white border border-sky-400/40 shadow-sm'
                    : 'text-[#c4b5a2] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#e7d8c9]" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Key Stats Row with Calliperri display typography */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        
        {/* Stat 1: Live CPU */}
        <div className="p-2.5 rounded-xl border border-[#e7d8c9]/15 bg-[#0e1625]/70 backdrop-blur-md">
          <div className="text-[10px] text-[#c4b5a2] font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>SWARM LOAD</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold font-['Syne',sans-serif] text-white">
              {latest.cpuUsage}%
            </span>
            <span className="text-[10px] text-[#eddcc8]">vCPU</span>
          </div>
        </div>

        {/* Stat 2: DockShark Micro-Isolates RAM */}
        <div className="p-2.5 rounded-xl border border-[#e7d8c9]/15 bg-[#0e1625]/70 backdrop-blur-md">
          <div className="text-[10px] text-[#c4b5a2] font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>ISOLATE FOOTPRINT</span>
            <span className="text-[9px] font-mono text-emerald-400 font-bold">-89%</span>
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold font-['Syne',sans-serif] text-white">
              {latest.memoryUsageMb}
            </span>
            <span className="text-[10px] text-[#eddcc8]">MB (vs 1.4GB)</span>
          </div>
        </div>

        {/* Stat 3: eBPF Throughput */}
        <div className="p-2.5 rounded-xl border border-[#e7d8c9]/15 bg-[#0e1625]/70 backdrop-blur-md">
          <div className="text-[10px] text-[#c4b5a2] font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>KERNEL BYPASS</span>
            <span className="text-[9px] font-mono text-sky-400 font-bold">0.0 DROP</span>
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold font-['Syne',sans-serif] text-white">
              {latest.networkGbps}
            </span>
            <span className="text-[10px] text-[#eddcc8]">Gbps</span>
          </div>
        </div>

        {/* Stat 4: Socket Latency */}
        <div className="p-2.5 rounded-xl border border-[#e7d8c9]/15 bg-[#0e1625]/70 backdrop-blur-md">
          <div className="text-[10px] text-[#c4b5a2] font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>SOCKET LATENCY</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a55] animate-ping" />
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold font-['Syne',sans-serif] text-white">
              {latest.hopLatencyMs}
            </span>
            <span className="text-[10px] text-[#eddcc8]">ms (direct)</span>
          </div>
        </div>

      </div>

      {/* The Animated Undulating SVG Wave Canvas with Pastel Gradient */}
      <div className="relative w-full h-[150px] rounded-xl border border-[#e7d8c9]/15 bg-[#060a12] overflow-hidden p-2">
        
        {/* Subtle grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between p-3 opacity-15 pointer-events-none">
          <div className="border-b border-white w-full" />
          <div className="border-b border-white w-full" />
          <div className="border-b border-white w-full" />
        </div>

        <svg viewBox="0 0 500 120" preserveAspectRatio="none" className="w-full h-full overflow-visible">
          <defs>
            {/* Pastel Gradient for wave fill */}
            <linearGradient id="telemetryPastelFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" /> {/* Pastel Lavender */}
              <stop offset="50%" stopColor="#a5f3fc" stopOpacity="0.25" /> {/* Pastel Sky */}
              <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.03" /> {/* Soft Peach */}
            </linearGradient>

            {/* Glowing stroke gradient */}
            <linearGradient id="telemetryStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a5f3fc" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="85%" stopColor="#eddcc8" />
              <stop offset="100%" stopColor="#ff2a55" />
            </linearGradient>

            <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Fill under the wave */}
          <path d={areaD} fill="url(#telemetryPastelFill)" />

          {/* Stroke wave line in continuous live motion */}
          <path
            d={lineD}
            fill="none"
            stroke="url(#telemetryStrokeGrad)"
            strokeWidth="2.4"
            filter="url(#waveGlow)"
            className="transition-all duration-300"
          />

          {/* Floating Anomaly Predator Beacon Nodes on the wave */}
          {points.map((pt, i) => {
            const isLast = i === points.length - 1;
            const isHighAnomaly = isSimulating && i % 4 === 0;

            if (isLast) {
              return (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="6" fill="#ff2a55" opacity="0.3" className="animate-ping" />
                  <circle cx={pt.x} cy={pt.y} r="3.5" fill="#ffffff" stroke="#ff2a55" strokeWidth="2" filter="url(#waveGlow)" />
                </g>
              );
            }

            if (isHighAnomaly) {
              return (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="2.8"
                  fill="#ff2a55"
                  className="animate-pulse"
                />
              );
            }

            if (i % 3 === 0) {
              return (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="1.8"
                  fill="#eddcc8"
                  opacity="0.8"
                />
              );
            }

            return null;
          })}
        </svg>

        {/* Live floating HUD watermark */}
        <div className="absolute top-2 right-3 flex items-center gap-2 text-[10px] font-mono text-[#eddcc8]/75 bg-[#0c1422]/80 px-2 py-0.5 rounded-lg border border-[#e7d8c9]/20">
          <Zap className="w-3 h-3 text-[#ff2a55] animate-pulse" />
          <span>AUTONOMOUS STREAM</span>
        </div>
      </div>

      {/* Bottom Summary Bar comparing with Docker */}
      <div className="mt-3 pt-2.5 border-t border-[#e7d8c9]/15 flex flex-wrap items-center justify-between text-xs text-[#c4b5a2] font-mono gap-2">
        <div className="flex items-center gap-2">
          <span className="text-white font-semibold">Docker Overhead Saved:</span>
          <span className="text-emerald-400 font-bold">~1,240 MB RAM / host</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-[#eddcc8]">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping mr-1" />
          <span>Zero-Copy Direct Pipe: <b>ACTIVE</b></span>
        </div>
      </div>

    </div>
  );
};
