import React, { useState } from 'react';
import { ContainerItem, ThemeMode, LayoutDensity } from '../types';
import { Box, Play, Square, Zap, Terminal, Search, Shield, Cpu, Activity } from 'lucide-react';

interface ContainerSwarmGridProps {
  containers: ContainerItem[];
  onScale: (id: string, delta: number) => void;
  onHeal: (id: string) => void;
  onInspect: (container: ContainerItem) => void;
  onToggleStatus: (id: string) => void;
  theme?: ThemeMode;
  density?: LayoutDensity;
  isCompactMode?: boolean;
}

export const ContainerSwarmGrid: React.FC<ContainerSwarmGridProps> = ({
  containers,
  onScale,
  onHeal,
  onInspect,
  onToggleStatus,
  density = 'spacious',
  isCompactMode = false,
}) => {
  const [tierFilter, setTierFilter] = useState<'all' | 'surface' | 'pelagic' | 'abyssal'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = containers.filter((c) => {
    if (tierFilter !== 'all' && c.meshTier !== tierFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return c.name.toLowerCase().includes(q) || c.image.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="flex flex-col rounded-2xl border border-[#e7d8c9]/20 bg-[#0a111c]/85 backdrop-blur-2xl transition-all font-['Syne','Plus_Jakarta_Sans',sans-serif] text-[#f5efe6] shadow-[0_8px_32px_rgba(0,0,0,0.55)] p-4">
      
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-[#e7d8c9]/15">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300">
            <Box className="w-4 h-4 text-amber-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-['Syne',sans-serif] font-black tracking-wide text-white">
                LIVE CONTAINER FLEET MATRIX
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                {filtered.length} ACTIVE ISOLATES
              </span>
            </div>
            <p className="text-[11px] text-[#c4b5a2] font-sans">
              Autonomous zero-daemon isolates with real-time direct socket telemetry
            </p>
          </div>
        </div>

        {/* Search & Tier Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#c4b5a2]" />
            <input
              type="text"
              placeholder="Search fleet..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-2.5 py-1 rounded-xl bg-[#060b13]/80 border border-[#e7d8c9]/20 text-xs font-mono text-white placeholder-[#c4b5a2]/60 focus:outline-none focus:border-amber-400/60 w-36 sm:w-44 transition-all"
            />
          </div>

          {/* Ocean Depth Tier Filter */}
          <div className="flex items-center gap-1 p-0.5 rounded-xl border border-[#e7d8c9]/20 bg-[#060b13]/80 text-xs font-mono">
            {(['all', 'surface', 'pelagic', 'abyssal'] as const).map((tier) => (
              <button
                key={tier}
                id={`filter-tier-${tier}`}
                onClick={() => setTierFilter(tier)}
                className={`px-2.5 py-1 rounded-lg transition-all capitalize font-semibold text-[11px] ${
                  tierFilter === tier
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40 shadow-sm'
                    : 'text-[#c4b5a2] hover:text-white'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Streamlined Live Table - Unwanted Columns Removed */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs font-mono">
          <thead>
            <tr className="border-b border-[#e7d8c9]/10 text-[10px] text-[#c4b5a2] uppercase tracking-wider">
              <th className="py-2.5 px-3 font-semibold">Micro-Isolate</th>
              <th className="py-2.5 px-3 font-semibold">Health & Status</th>
              <th className="py-2.5 px-3 font-semibold">CPU Core Load</th>
              <th className="py-2.5 px-3 font-semibold">Memory RSS (Docker Benefit)</th>
              <th className="py-2.5 px-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e7d8c9]/5">
            {filtered.map((item) => {
              const isDegraded = item.status === 'degraded';
              const isHunting = item.status === 'hunting';
              const memoryPercent = Math.round((item.memoryMb / item.memoryLimitMb) * 100);

              return (
                <tr
                  key={item.id}
                  id={`fleet-row-${item.id}`}
                  className={`group transition-colors ${
                    isDegraded
                      ? 'bg-[#ff2a55]/10 hover:bg-[#ff2a55]/15'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  {/* Col 1: Micro-Isolate Name & Image */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        {isDegraded ? (
                          <>
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff2a55] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff2a55]" />
                          </>
                        ) : (
                          <>
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                          </>
                        )}
                      </span>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="font-['Syne',sans-serif] font-bold text-white group-hover:text-amber-300 transition-colors">
                            {item.name}
                          </span>
                          <span className="px-1.5 py-0.2 rounded text-[9px] uppercase font-bold tracking-wider bg-white/5 border border-white/10 text-[#eddcc8]">
                            {item.meshTier}
                          </span>
                        </div>
                        <span className="text-[10px] text-[#c4b5a2] opacity-75">
                          {item.image}:{item.tag}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Col 2: Status & Health Score */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider ${
                          isDegraded
                            ? 'bg-[#ff2a55]/25 text-[#ff2a55] border border-[#ff2a55]/50 animate-pulse'
                            : isHunting
                            ? 'bg-sky-500/20 text-sky-200 border border-sky-500/40 animate-pulse'
                            : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-[11px] text-[#eddcc8] font-bold">
                        {item.healthScore}%
                      </span>
                    </div>
                  </td>

                  {/* Col 3: CPU Load with Live Gradient Bar */}
                  <td className="py-3 px-3">
                    <div className="flex flex-col gap-1 w-32 sm:w-40">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-[#c4b5a2]">eBPF Core</span>
                        <span className={item.cpu > 60 ? 'text-[#ff2a55] font-bold' : 'text-white'}>
                          {item.cpu}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full overflow-hidden bg-[#060b13]">
                        <div
                          className={`h-full transition-all duration-300 ${
                            item.cpu > 60
                              ? 'bg-[#ff2a55] shadow-[0_0_8px_rgba(255,42,85,0.6)]'
                              : 'bg-gradient-to-r from-amber-400 to-yellow-200'
                          }`}
                          style={{ width: `${item.cpu}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Col 4: Memory RSS & Docker Savings */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="text-white font-bold text-xs">
                          {item.memoryMb} MB
                        </span>
                        <span className="text-[9px] text-[#c4b5a2]">
                          of {item.memoryLimitMb}MB soft ceiling
                        </span>
                      </div>
                      <span className="px-1.5 py-0.5 rounded bg-[#ff2a55]/15 text-[#ff2a55] font-bold text-[10px] border border-[#ff2a55]/30 whitespace-nowrap">
                        -{item.dockerOverheadDeltaMb}MB Docker
                      </span>
                    </div>
                  </td>

                  {/* Col 5: Actions */}
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* Scale Controls */}
                      <div className="flex items-center gap-1 bg-[#121c2d] border border-[#e7d8c9]/20 rounded-lg p-0.5">
                        <button
                          id={`scale-down-${item.id}`}
                          onClick={() => onScale(item.id, -1)}
                          disabled={item.replicas <= 1}
                          className="w-4 h-4 rounded flex items-center justify-center disabled:opacity-20 text-[#eddcc8] hover:text-white transition-all text-xs"
                        >
                          -
                        </button>
                        <span className="px-1 text-[10px] font-bold text-white">{item.replicas}x</span>
                        <button
                          id={`scale-up-${item.id}`}
                          onClick={() => onScale(item.id, 1)}
                          className="w-4 h-4 rounded flex items-center justify-center text-[#eddcc8] hover:text-white transition-all text-xs"
                        >
                          +
                        </button>
                      </div>

                      {/* Inspect / Auto-Heal */}
                      {isDegraded ? (
                        <button
                          id={`heal-btn-${item.id}`}
                          onClick={() => onHeal(item.id)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ff2a55] text-white text-[10px] font-['Syne',sans-serif] font-bold hover:bg-[#ff2a55]/80 transition-all shadow-[0_0_12px_rgba(255,42,85,0.5)] animate-pulse"
                        >
                          <Zap className="w-2.5 h-2.5" />
                          Auto-Heal
                        </button>
                      ) : (
                        <button
                          id={`inspect-btn-${item.id}`}
                          onClick={() => onInspect(item)}
                          className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] border border-[#e7d8c9]/25 bg-[#121c2d]/70 text-[#eddcc8] hover:text-white hover:border-[#e7d8c9]/50 transition-all"
                        >
                          <Terminal className="w-2.5 h-2.5 text-sky-400" />
                          Inspect
                        </button>
                      )}

                      {/* Pause / Resume */}
                      <button
                        id={`toggle-status-${item.id}`}
                        onClick={() => onToggleStatus(item.id)}
                        title={item.status === 'stopped' ? 'Resume' : 'Pause'}
                        className="p-1 rounded-lg text-[#c4b5a2] hover:text-white hover:bg-white/10 transition-all"
                      >
                        {item.status === 'stopped' ? (
                          <Play className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Square className="w-3 h-3 text-[#c4b5a2]" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};
