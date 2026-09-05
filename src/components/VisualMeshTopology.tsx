import React, { useState, useEffect } from 'react';
import { NetworkMeshNode, NetworkMeshLink, ContainerItem, ThemeMode, LayoutDensity } from '../types';
import { Network, Zap, ShieldCheck, ArrowRightLeft, Radio, AlertTriangle, RefreshCw } from 'lucide-react';

interface VisualMeshTopologyProps {
  nodes: NetworkMeshNode[];
  links: NetworkMeshLink[];
  containers: ContainerItem[];
  isSimulating: boolean;
  onSelectContainer?: (containerName: string) => void;
  onHealNode?: (nodeId: string) => void;
  theme?: ThemeMode;
  density?: LayoutDensity;
}

export const VisualMeshTopology: React.FC<VisualMeshTopologyProps> = ({
  nodes,
  links,
  containers,
  isSimulating,
  onSelectContainer,
  onHealNode,
  density = 'spacious',
}) => {
  const [selectedNode, setSelectedNode] = useState<NetworkMeshNode | null>(nodes[0] || null);
  const [hoveredLink, setHoveredLink] = useState<NetworkMeshLink | null>(null);
  const [packetTick, setPacketTick] = useState(0);
  const [activeFilter, setActiveFilter] = useState<'all' | 'stressed' | 'ebpf'>('all');

  const isCompact = density === 'compact';

  // Continuous live packet movement ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setPacketTick((prev) => (prev + 1) % 100);
    }, 35);
    return () => clearInterval(timer);
  }, []);

  const getNodeCoords = (id: string) => {
    const n = nodes.find((node) => node.id === id);
    return n ? { x: n.x, y: n.y } : { x: 50, y: 50 };
  };

  const getMatchedContainer = (nodeId: string) => {
    return containers.find((c) => c.name === nodeId || c.id === nodeId);
  };

  const filteredNodes = nodes.filter((n) => {
    if (activeFilter === 'stressed') return n.status === 'stressed';
    if (activeFilter === 'ebpf') return n.role === 'ingress' || n.role === 'service';
    return true;
  });

  return (
    <div className={`relative flex flex-col rounded-2xl border border-[#e7d8c9]/18 bg-[#0a111c]/80 backdrop-blur-2xl transition-all overflow-hidden font-['Syne','Plus_Jakarta_Sans',sans-serif] text-[#f5efe6] shadow-[0_8px_32px_rgba(0,0,0,0.55)] ${
      isCompact ? 'p-3' : 'p-4'
    }`}>
      
      {/* Topology Header bar with White & Sand typography */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-[#e7d8c9]/15">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl border border-[#e7d8c9]/25 bg-[#121c2d]/70 text-[#e7d8c9] shadow-sm">
            <Network className="w-4 h-4 text-[#e7d8c9] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-['Syne',sans-serif] font-bold tracking-wide text-white">
                ZERO-OVERHEAD eBPF OCEAN MESH
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-['Fira_Code',monospace] font-semibold bg-[#e7d8c9]/15 text-[#f5efe6] border border-[#e7d8c9]/30">
                LIVE TOPOLOGY
              </span>
            </div>
            <p className="text-[11px] text-[#c4b5a2] font-sans">
              Replaces Docker iptables/bridge overhead with sub-0.15ms direct kernel-socket redirection
            </p>
          </div>
        </div>

        {/* Filter controls & status */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <button
            id="mesh-filter-all"
            onClick={() => setActiveFilter('all')}
            className={`px-2.5 py-1 rounded-lg transition-all font-semibold ${
              activeFilter === 'all'
                ? 'bg-[#e7d8c9]/20 text-white border border-[#e7d8c9]/40 shadow-sm'
                : 'text-[#c4b5a2] hover:text-white'
            }`}
          >
            All Nodes ({nodes.length})
          </button>
          <button
            id="mesh-filter-stressed"
            onClick={() => setActiveFilter('stressed')}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 font-semibold ${
              activeFilter === 'stressed'
                ? 'bg-[#ff2a55]/20 text-[#ff2a55] border border-[#ff2a55]/40 shadow-sm'
                : 'text-[#c4b5a2] hover:text-[#ff2a55]'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a55] animate-ping" />
            Stressed
          </button>
          <button
            id="mesh-filter-ebpf"
            onClick={() => setActiveFilter('ebpf')}
            className={`px-2.5 py-1 rounded-lg transition-all font-semibold ${
              activeFilter === 'ebpf'
                ? 'bg-sky-500/20 text-sky-200 border border-sky-500/40 shadow-sm'
                : 'text-[#c4b5a2] hover:text-sky-300'
            }`}
          >
            Direct Socket
          </button>
        </div>
      </div>

      {/* Interactive SVG Mesh Canvas with Pastel Gradients & Continuous Motion */}
      <div className="relative w-full h-[320px] sm:h-[360px] rounded-xl border border-[#e7d8c9]/15 bg-[#060b13] overflow-hidden flex items-center justify-center select-none shadow-inner">
        
        {/* Background underwater sonar radar grid inside SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            {/* Pastel Link Gradient */}
            <linearGradient id="linkPastelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#a5f3fc" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.7" />
            </linearGradient>

            <linearGradient id="stressedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2a55" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#e11d48" stopOpacity="0.8" />
            </linearGradient>
            
            <filter id="packetGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle concentric circles (radar ripples) */}
          <circle cx="50" cy="50" r="18" fill="none" stroke="rgba(231, 216, 201, 0.08)" strokeDasharray="1 3" />
          <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(231, 216, 201, 0.06)" strokeDasharray="1 3" />
          <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(231, 216, 201, 0.04)" />
          
          {/* Sonar axis lines */}
          <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(231, 216, 201, 0.06)" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(231, 216, 201, 0.06)" />

          {/* Render links with animated packets in continuous motion */}
          {links.map((link, idx) => {
            const src = getNodeCoords(link.source);
            const tgt = getNodeCoords(link.target);
            const isStressed = link.source === 'redis-coral' || link.target === 'inference-mako' || isSimulating;
            
            // Calculate bezier control point for smooth organic curve
            const midX = (src.x + tgt.x) / 2;
            const midY = (src.y + tgt.y) / 2 + (idx % 2 === 0 ? 5 : -5);
            const pathD = `M ${src.x} ${src.y} Q ${midX} ${midY} ${tgt.x} ${tgt.y}`;

            // Animated packet position along the curve (using quadratic bezier)
            const t = ((packetTick * 1.6 + idx * 18) % 100) / 100;
            const px = (1 - t) * (1 - t) * src.x + 2 * (1 - t) * t * midX + t * t * tgt.x;
            const py = (1 - t) * (1 - t) * src.y + 2 * (1 - t) * t * midY + t * t * tgt.y;

            // Second packet for continuous streaming feel
            const t2 = (t + 0.5) % 1;
            const p2x = (1 - t2) * (1 - t2) * src.x + 2 * (1 - t2) * t2 * midX + t2 * t2 * tgt.x;
            const p2y = (1 - t2) * (1 - t2) * src.y + 2 * (1 - t2) * t2 * midY + t2 * t2 * tgt.y;

            return (
              <g 
                key={`${link.source}-${link.target}`} 
                className="cursor-pointer pointer-events-auto"
                onMouseEnter={() => setHoveredLink(link)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {/* Connection line */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isStressed ? 'url(#stressedGrad)' : 'url(#linkPastelGrad)'}
                  strokeWidth={isStressed ? '0.8' : '0.55'}
                  strokeOpacity={isStressed ? '0.9' : '0.5'}
                  strokeDasharray={link.protocol === 'Zero-Copy' ? '1 1.5' : 'none'}
                />

                {/* Packet 1 in continuous live motion */}
                <circle
                  cx={px}
                  cy={py}
                  r={isStressed ? '1.2' : '0.85'}
                  fill={isStressed ? '#ff2a55' : '#ffffff'}
                  filter="url(#packetGlow)"
                />

                {/* Packet 2 in continuous live motion (Pastel Sand) */}
                <circle
                  cx={p2x}
                  cy={p2y}
                  r={isStressed ? '1.0' : '0.75'}
                  fill={isStressed ? '#ff2a55' : '#eddcc8'}
                />
              </g>
            );
          })}
        </svg>

        {/* Render interactive HTML Nodes over SVG */}
        {filteredNodes.map((node) => {
          const isSelected = selectedNode?.id === node.id;
          const isStressed = node.status === 'stressed' || (isSimulating && node.role === 'ingress');
          const matchedContainer = getMatchedContainer(node.id);

          return (
            <div
              key={node.id}
              id={`node-${node.id}`}
              onClick={() => {
                setSelectedNode(node);
                if (matchedContainer && onSelectContainer) {
                  onSelectContainer(matchedContainer.name);
                }
              }}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute cursor-pointer transition-transform duration-200 hover:scale-110 z-20 group"
            >
              {/* Outer pulsing ring for stressed nodes in predator red */}
              {isStressed && (
                <div className="absolute -inset-2 rounded-xl border border-[#ff2a55] animate-ping pointer-events-none" />
              )}

              {/* Node Card / Pill with Dark Blur & Sand Accents */}
              <div
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xl border backdrop-blur-xl text-xs font-mono transition-all ${
                  isSelected
                    ? 'bg-[#152238]/95 border-sky-400 text-white shadow-[0_0_20px_rgba(56,189,248,0.4)] ring-1 ring-sky-400'
                    : isStressed
                    ? 'bg-[#220d15]/90 border-[#ff2a55] text-white shadow-[0_0_16px_rgba(255,42,85,0.4)]'
                    : 'bg-[#0d1624]/85 border-[#e7d8c9]/22 text-[#f5efe6] hover:border-[#e7d8c9]/50 hover:bg-[#121f33]'
                }`}
              >
                {/* Node Status Dot in continuous motion */}
                <span
                  className={`w-2 h-2 rounded-full ${
                    isStressed
                      ? 'bg-[#ff2a55] animate-predator'
                      : 'bg-emerald-400 animate-pulse'
                  }`}
                />

                {/* Node Label in Calliperri style */}
                <div className="flex flex-col text-left">
                  <span className="font-['Syne',sans-serif] font-bold text-[11px] truncate max-w-[110px] leading-tight text-white">
                    {node.label}
                  </span>
                  <span className="text-[9px] text-[#c4b5a2]">
                    {node.latencyMs}ms | {node.role}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Live Hovered Link Tooltip */}
        {hoveredLink && (
          <div className="absolute top-3 left-3 bg-[#0a111c]/95 border border-[#e7d8c9]/35 rounded-xl p-2.5 text-xs font-mono text-[#eddcc8] z-30 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center gap-1.5 font-['Syne',sans-serif] font-bold text-white">
              <span>{hoveredLink.source}</span>
              <ArrowRightLeft className="w-3 h-3 text-sky-400" />
              <span>{hoveredLink.target}</span>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] mt-1.5 text-[#c4b5a2]">
              <span>Protocol: <b className="text-white">{hoveredLink.protocol}</b></span>
              <span>Bandwidth: <b className="text-white">{hoveredLink.bandwidthMbps} Mbps</b></span>
              <span>Latency: <b className="text-sky-300">{hoveredLink.latencyMs}ms</b></span>
              <span>Drop Rate: <b className="text-[#ff2a55]">{hoveredLink.packetLossPercent}%</b></span>
            </div>
          </div>
        )}

        {/* Mesh Live Legend bottom-left */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-3 bg-[#080d16]/85 border border-[#e7d8c9]/20 px-3 py-1 rounded-xl text-[10px] font-mono text-[#c4b5a2]">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-white">eBPF Zero-Copy</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a55] animate-ping" />
            <span className="text-[#ff2a55] font-semibold">Predator Triage</span>
          </div>
        </div>

        {/* Sonar sweep indicator bottom-right */}
        <div className="absolute bottom-2.5 right-2.5 text-[10px] font-mono text-[#e7d8c9] flex items-center gap-1.5 bg-[#080d16]/85 border border-[#e7d8c9]/20 px-2.5 py-1 rounded-xl">
          <Radio className="w-3 h-3 text-[#e7d8c9] animate-pulse" />
          <span>Real-Time Kernel Trace</span>
        </div>
      </div>

      {/* Node Inspector Drawer below canvas */}
      {selectedNode && (
        <div className="mt-3 p-3 rounded-xl border border-[#e7d8c9]/20 bg-[#0d1522]/80 backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl border ${
              selectedNode.status === 'stressed' 
                ? 'bg-[#ff2a55]/15 border-[#ff2a55]/40 text-[#ff2a55]' 
                : 'bg-[#e7d8c9]/10 border-[#e7d8c9]/30 text-[#eddcc8]'
            }`}>
              {selectedNode.status === 'stressed' ? <AlertTriangle className="w-4 h-4 animate-bounce" /> : <ShieldCheck className="w-4 h-4 text-emerald-400" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-['Syne',sans-serif] font-bold text-sm text-white">{selectedNode.label}</span>
                <span className="text-[10px] px-2 py-0.2 rounded-full border border-[#e7d8c9]/20 bg-[#e7d8c9]/10 text-[#eddcc8]">
                  Role: {selectedNode.role}
                </span>
                <span className={`text-[10px] px-2 py-0.2 rounded-full font-bold ${
                  selectedNode.status === 'stressed' 
                    ? 'bg-[#ff2a55]/20 text-[#ff2a55] border border-[#ff2a55]/40 animate-pulse' 
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {selectedNode.status.toUpperCase()}
                </span>
              </div>
              <p className="text-[11px] text-[#c4b5a2] mt-0.5 font-sans">
                Active Connections: <b className="text-white font-mono">{selectedNode.activeConnections}</b> | Socket Latency: <b className="text-sky-300 font-mono">{selectedNode.latencyMs}ms</b> | IPTables Bypass: <b className="text-emerald-300 font-mono">100% Active</b>
              </p>
            </div>
          </div>

          {/* Quick Actions for selected node */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            {selectedNode.status === 'stressed' && onHealNode && (
              <button
                id={`heal-node-${selectedNode.id}`}
                onClick={() => onHealNode(selectedNode.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ff2a55]/25 hover:bg-[#ff2a55]/40 text-[#ff2a55] border border-[#ff2a55] font-['Syne',sans-serif] font-bold text-xs transition-all shadow-[0_0_12px_rgba(255,42,85,0.3)]"
              >
                <Zap className="w-3.5 h-3.5 text-[#ff2a55] animate-bounce" />
                Shark Auto-Heal
              </button>
            )}
            <button
              id={`trace-node-${selectedNode.id}`}
              onClick={() => {
                if (onSelectContainer) {
                  onSelectContainer(selectedNode.id);
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#e7d8c9]/10 hover:bg-[#e7d8c9]/20 text-[#eddcc8] hover:text-white border border-[#e7d8c9]/30 text-xs font-['Syne',sans-serif] font-semibold transition-all"
            >
              <RefreshCw className="w-3 h-3 text-[#e7d8c9]" />
              Inspect Container
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
