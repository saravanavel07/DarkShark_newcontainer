import React, { useEffect, useState } from 'react';
import { SharkLogo } from './SharkLogo';
import { Radio, ShieldAlert, Cpu, Activity, Zap, Palette, FileCode, Stethoscope } from 'lucide-react';
import { DesignConfig } from '../types';

interface HeaderHUDProps {
  onOpenSimulator: () => void;
  onOpenComparison: () => void;
  onOpenDesign: () => void;
  onOpenMigration: () => void;
  onOpenDoctor: () => void;
  onToggleTheme: () => void;
  activeAlertCount: number;
  isSimulating: boolean;
  activeSimulationName?: string;
  designConfig: DesignConfig;
}

export const HeaderHUD: React.FC<HeaderHUDProps> = ({
  onOpenSimulator,
  onOpenComparison,
  onOpenDesign,
  onOpenMigration,
  onOpenDoctor,
  onToggleTheme,
  activeAlertCount,
  isSimulating,
  activeSimulationName,
  designConfig,
}) => {
  const [sonarAngle, setSonarAngle] = useState(0);
  const [pulseCount, setPulseCount] = useState(15840);
  const [liveLatency, setLiveLatency] = useState(0.13);

  // Continuous motion: rotating radar and fluctuating sub-second telemetry
  useEffect(() => {
    const radarInterval = setInterval(() => {
      setSonarAngle((prev) => (prev + 3.5) % 360);
    }, 16);

    const telemetryInterval = setInterval(() => {
      setPulseCount((prev) => prev + Math.floor(Math.random() * 12 + 3));
      setLiveLatency(+(0.11 + Math.random() * 0.04).toFixed(2));
    }, 1000);

    return () => {
      clearInterval(radarInterval);
      clearInterval(telemetryInterval);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e7d8c9]/18 bg-[#090f18]/85 backdrop-blur-2xl px-4 py-2.5 transition-all text-[#f5efe6] font-['Syne','Plus_Jakarta_Sans',sans-serif] shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Left: Shark Logo with live swimming motion & thunder surges */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <SharkLogo 
            size="md" 
            showSpeedControls={true} 
            motionStyle={designConfig.sharkMotion}
            theme={designConfig.theme}
            accentColor={designConfig.accentColor}
          />
          
          {isSimulating && (
            <div className="md:hidden flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ff2a55]/20 border border-[#ff2a55] text-[#ff2a55] text-[10px] font-mono animate-pulse shadow-[0_0_10px_rgba(255,42,85,0.4)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a55] animate-ping" />
              CHAOS ACTIVE
            </div>
          )}
        </div>

        {/* Center: Live Continuous Telemetry Gauges (Dark Blur + Sand Accents + Pastel Fills) */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-1 w-full md:w-auto justify-center">
          
          {/* Gauge 1: RAM Metric (-89% vs Docker) */}
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-[#e7d8c9]/20 bg-[#0c1422]/70 backdrop-blur-xl text-xs font-mono shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-all hover:border-[#e7d8c9]/40">
            <div className="p-1 rounded-lg bg-white/5 border border-white/10">
              <Cpu className="w-3.5 h-3.5 text-[#e7d8c9] animate-pulse" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[9px] font-['Syne',sans-serif] text-[#c4b5a2] uppercase tracking-wider">DAEMON RAM</span>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white text-xs tracking-tight">18.4 MB</span>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#ff2a55]/20 text-[#ff2a55] border border-[#ff2a55]/40 animate-pulse">
                  -89% vs Docker
                </span>
              </div>
            </div>
          </div>

          {/* Gauge 2: eBPF Hop Latency */}
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-[#e7d8c9]/20 bg-[#0c1422]/70 backdrop-blur-xl text-xs font-mono shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-all hover:border-[#e7d8c9]/40">
            <div className="p-1 rounded-lg bg-sky-400/10 border border-sky-400/20">
              <Activity className="w-3.5 h-3.5 text-sky-300 animate-bounce" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[9px] font-['Syne',sans-serif] text-[#c4b5a2] uppercase tracking-wider">eBPF HOP LATENCY</span>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white text-xs">{liveLatency}ms</span>
                <span className="text-[9px] text-[#e7d8c9] flex items-center">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-1" />
                  Zero Bridge Loss
                </span>
              </div>
            </div>
          </div>

          {/* Gauge 3: Hydro-Sonar Radar (Continuous 360-deg sweep) */}
          <div className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-[#e7d8c9]/20 bg-[#0c1422]/70 backdrop-blur-xl text-xs font-mono shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
            <div className="relative w-8 h-8 rounded-full border border-[#e7d8c9]/30 bg-[#060b12] overflow-hidden flex items-center justify-center">
              <div className="absolute w-5 h-5 rounded-full border border-[#e7d8c9]/15" />
              <div className="absolute w-2.5 h-2.5 rounded-full bg-sky-400/25" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#ff2a55] animate-ping" />
              <div 
                className="absolute inset-0 origin-center pointer-events-none"
                style={{ transform: `rotate(${sonarAngle}deg)` }}
              >
                <div 
                  className="w-1/2 h-full bg-gradient-to-r from-transparent to-[#e7d8c9]/45 ml-auto" 
                  style={{ clipPath: 'polygon(100% 0, 100% 50%, 0 50%)' }}
                />
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-1 text-[9px] font-['Syne',sans-serif] text-[#c4b5a2] uppercase tracking-wider">
                <Radio className="w-3 h-3 text-[#e7d8c9] animate-pulse" />
                <span>SONAR SWARM</span>
              </div>
              <span className="font-bold text-[11px] text-white font-mono">{pulseCount.toLocaleString()} pkts/s</span>
            </div>
          </div>

        </div>

        {/* Right: Actions & Tools (Terminal Style Buttons) */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end flex-wrap">
          
          {/* Docker Compose to DockShark Migration Studio */}
          <button
            id="open-migration-btn"
            onClick={onOpenMigration}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-['Syne',sans-serif] font-bold border border-[#e7d8c9]/25 bg-[#0e1624]/80 text-[#eddcc8] hover:text-white hover:border-[#e7d8c9]/50 hover:bg-[#131d2e] transition-all shadow-sm"
          >
            <FileCode className="w-3.5 h-3.5 text-sky-400" />
            <span>Compose Studio</span>
          </button>

          {/* Incident Doctor */}
          <button
            id="open-doctor-btn"
            onClick={onOpenDoctor}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-['Syne',sans-serif] font-bold border border-[#ff2a55]/40 bg-[#ff2a55]/10 text-[#ff2a55] hover:bg-[#ff2a55]/20 hover:border-[#ff2a55]/60 transition-all shadow-[0_0_12px_rgba(255,42,85,0.2)]"
          >
            <Stethoscope className="w-3.5 h-3.5 text-[#ff2a55] animate-pulse" />
            <span className="hidden sm:inline">Incident</span> Doctor
          </button>

          {/* Simulation Lab button */}
          <button
            id="open-simulator-btn"
            onClick={onOpenSimulator}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-['Syne',sans-serif] font-bold transition-all ${
              isSimulating
                ? 'bg-[#ff2a55] text-white border border-[#ff2a55] shadow-[0_0_20px_rgba(255,42,85,0.6)] animate-pulse'
                : 'bg-[#101828]/80 text-[#f5efe6] border border-[#e7d8c9]/25 hover:border-white/40 hover:bg-[#162238]'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isSimulating ? 'text-white' : 'text-[#ff2a55]'}`} />
            <span className="hidden sm:inline">Simulation</span>
          </button>

          {/* Docker vs DockShark Architectural Comparison */}
          <button
            id="open-comparison-btn"
            onClick={onOpenComparison}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-['Syne',sans-serif] font-bold border border-[#e7d8c9]/20 bg-[#0e1624]/80 text-[#c4b5a2] hover:text-white hover:border-[#e7d8c9]/40 transition-all"
          >
            <span>vs Docker</span>
          </button>

          {/* Smart Alerts pill with Continuous Pulse */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#ff2a55]/40 bg-[#ff2a55]/15 text-[#ff2a55] text-xs font-mono shadow-[0_0_12px_rgba(255,42,85,0.2)]">
            <ShieldAlert className="w-3.5 h-3.5 text-[#ff2a55] animate-predator" />
            <span className="font-bold text-white">{activeAlertCount}</span>
            <span className="text-[10px] text-[#ff2a55] font-semibold hidden sm:inline">THREATS</span>
          </div>

        </div>

      </div>

      {/* Active Chaos Scenario Banner */}
      {isSimulating && (
        <div className="mt-2.5 py-1.5 px-4 bg-gradient-to-r from-[#ff2a55]/25 via-rose-950/60 to-[#ff2a55]/25 border border-[#ff2a55] rounded-xl flex items-center justify-between text-xs font-mono text-white shadow-[0_0_20px_rgba(255,42,85,0.3)]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff2a55] animate-ping" />
            <span className="font-bold text-[#ff2a55] tracking-wider">CHAOS SIMULATION ACTIVE:</span>
            <span className="text-[#f5efe6]">{activeSimulationName || 'Packet Storm Simulation'}</span>
          </div>
          <span className="text-[11px] text-[#eddcc8] flex items-center gap-1 font-semibold animate-pulse">
            <Zap className="w-3 h-3 text-sky-400" />
            DockShark Thunder Auto-Remediator in Flight...
          </span>
        </div>
      )}
    </header>
  );
};
