import React, { useState, useEffect } from 'react';
import { Radio, Video, Play, Pause, Zap, Shield, Sparkles, Activity, Camera, Eye, Cpu, Bell } from 'lucide-react';
import { DesignConfig } from '../types';

export type StreamFeedChannel = 'master' | 'topology' | 'fleet' | 'alerts' | 'terminal';

interface LiveStreamControlBarProps {
  activeChannel: StreamFeedChannel;
  onSelectChannel: (channel: StreamFeedChannel) => void;
  isSimulating: boolean;
  onTriggerSurge: () => void;
  onAutoHealAll: () => void;
  activeAlertCount: number;
  totalContainers: number;
  designConfig: DesignConfig;
}

export const LiveStreamControlBar: React.FC<LiveStreamControlBarProps> = ({
  activeChannel,
  onSelectChannel,
  isSimulating,
  onTriggerSurge,
  onAutoHealAll,
  activeAlertCount,
  totalContainers,
}) => {
  const [streamSeconds, setStreamSeconds] = useState(1942);
  const [isPaused, setIsPaused] = useState(false);
  const [fps, setFps] = useState(60);
  const [bitrate, setBitrate] = useState(4.82);
  const [audioBars, setAudioBars] = useState<number[]>([40, 75, 55, 90, 65, 80, 45, 95, 70, 85, 60, 100]);
  const [snapshotSuccess, setSnapshotSuccess] = useState(false);

  // Live stream broadcast timer & live telemetry jitter
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setStreamSeconds((s) => s + 1);
    }, 1000);

    const jitter = setInterval(() => {
      setFps(Math.floor(59 + Math.random() * 2));
      setBitrate(+(4.75 + Math.random() * 0.18).toFixed(2));
      setAudioBars(Array.from({ length: 12 }, () => Math.floor(25 + Math.random() * 75)));
    }, 280);

    return () => {
      clearInterval(timer);
      clearInterval(jitter);
    };
  }, [isPaused]);

  const formatStreamTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600).toString().padStart(2, '0');
    const mins = Math.floor((totalSec % 3600) / 60).toString().padStart(2, '0');
    const secs = (totalSec % 60).toString().padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  const handleSnapshot = () => {
    setSnapshotSuccess(true);
    setTimeout(() => setSnapshotSuccess(false), 2000);
  };

  const channels: { id: StreamFeedChannel; label: string; icon: typeof Radio; badge?: string }[] = [
    { id: 'master', label: 'MASTER STUDIO', icon: Video, badge: '60 FPS' },
    { id: 'topology', label: 'TOPOLOGY RADAR', icon: Activity },
    { id: 'fleet', label: 'CONTAINER FLEET', icon: Cpu, badge: `${totalContainers}` },
    { id: 'alerts', label: 'SENTINEL ALERTS', icon: Bell, badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined },
    { id: 'terminal', label: 'LIVE KERNEL', icon: Radio },
  ];

  return (
    <div className="w-full flex flex-col gap-2 font-['Syne','Plus_Jakarta_Sans',sans-serif]">
      {/* Top Broadcast Status Strip */}
      <div className="rounded-2xl border border-[#e7d8c9]/20 bg-[#090f18]/90 backdrop-blur-2xl px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.6)] flex flex-wrap items-center justify-between gap-3">
        
        {/* Left: Live Stream Indicator & Broadcast Time */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-[#ff2a55]/15 border border-[#ff2a55]/40 text-[#ff2a55] shadow-[0_0_15px_rgba(255,42,85,0.3)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff2a55] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff2a55]" />
            </span>
            <span className="text-xs font-black tracking-wider font-mono">
              {isPaused ? 'STREAM PAUSED' : 'LIVE ON AIR'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs text-[#eddcc8]">
            <span className="font-bold text-white tracking-widest">{formatStreamTime(streamSeconds)}</span>
            <span className="opacity-40 text-[#c4b5a2]">•</span>
            <span className="text-[11px] text-emerald-400 font-bold">{fps} FPS</span>
            <span className="opacity-40 text-[#c4b5a2]">•</span>
            <span className="text-[11px] text-sky-300 font-semibold">{bitrate} Gbps eBPF</span>
          </div>

          {/* Real-Time Audio / Telemetry Frequency Bars */}
          <div className="hidden md:flex items-center gap-0.5 h-4 px-2 py-0.5 rounded-lg bg-black/40 border border-white/5">
            {audioBars.map((height, i) => (
              <span
                key={i}
                className="w-0.5 rounded-full transition-all duration-200"
                style={{
                  height: `${height}%`,
                  backgroundColor: i % 2 === 0 ? '#fbbf24' : '#38bdf8',
                }}
              />
            ))}
          </div>
        </div>

        {/* Center: Stream Channel Switcher (Sleek Tabs) */}
        <div className="flex items-center gap-1 p-1 rounded-xl border border-[#e7d8c9]/20 bg-[#060b13]/85 text-xs">
          {channels.map((ch) => {
            const isActive = activeChannel === ch.id;
            const Icon = ch.icon;

            return (
              <button
                key={ch.id}
                id={`stream-channel-${ch.id}`}
                onClick={() => onSelectChannel(ch.id)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-['Syne',sans-serif] font-bold tracking-wide transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/25 via-yellow-500/20 to-amber-600/20 text-white border border-amber-400/40 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                    : 'text-[#c4b5a2] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-[#c4b5a2]'}`} />
                <span className="text-xs">{ch.label}</span>
                {ch.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold ${
                    isActive ? 'bg-amber-400 text-black' : 'bg-white/10 text-white'
                  }`}>
                    {ch.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Live Stream Broadcast Actions */}
        <div className="flex items-center gap-2">
          {/* Pause / Resume Stream */}
          <button
            id="toggle-stream-pause"
            onClick={() => setIsPaused((p) => !p)}
            title={isPaused ? 'Resume live stream' : 'Pause live stream'}
            className="p-1.5 rounded-xl border border-[#e7d8c9]/20 bg-[#0c1422]/80 text-[#c4b5a2] hover:text-white hover:border-[#e7d8c9]/40 transition-all"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          {/* Snapshot Telemetry */}
          <button
            id="stream-snapshot-btn"
            onClick={handleSnapshot}
            title="Capture live stream snapshot"
            className="p-1.5 rounded-xl border border-[#e7d8c9]/20 bg-[#0c1422]/80 text-[#c4b5a2] hover:text-white hover:border-[#e7d8c9]/40 transition-all relative"
          >
            <Camera className="w-3.5 h-3.5" />
            {snapshotSuccess && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-emerald-500 text-black text-[10px] font-bold whitespace-nowrap shadow-lg">
                CAPTURED!
              </span>
            )}
          </button>

          {/* Quick Auto-Heal */}
          <button
            id="stream-autoheal-all"
            onClick={onAutoHealAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#142033]/90 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 hover:border-amber-400 transition-all shadow-[0_0_12px_rgba(245,158,11,0.2)]"
          >
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Auto-Heal Fleet</span>
          </button>

          {/* Trigger Chaos Surge */}
          <button
            id="stream-trigger-surge"
            onClick={onTriggerSurge}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              isSimulating
                ? 'bg-[#ff2a55] text-white border border-[#ff2a55] shadow-[0_0_20px_rgba(255,42,85,0.6)] animate-pulse'
                : 'bg-[#ff2a55]/20 text-[#ff2a55] border border-[#ff2a55]/50 hover:bg-[#ff2a55]/30'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isSimulating ? 'text-white' : 'text-[#ff2a55]'}`} />
            <span>{isSimulating ? 'CHAOS SURGE ACTIVE' : 'TEST SURGE'}</span>
          </button>
        </div>

      </div>

      {/* Real-time Broadcast Marquee Ticker */}
      <div className="w-full overflow-hidden rounded-xl border border-[#e7d8c9]/10 bg-[#060b12]/90 py-1 px-3 flex items-center gap-3 text-[11px] font-mono text-[#c4b5a2]">
        <div className="flex items-center gap-1 text-amber-400 font-bold whitespace-nowrap">
          <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
          <span>LIVE TELEMETRY STREAM:</span>
        </div>
        <div className="overflow-hidden relative flex-1">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-6">
            <span>⚡ eBPF direct socket pipeline active [0.08ms hop]</span>
            <span className="text-[#eddcc8]">•</span>
            <span className="text-white">Daemon RAM: 18.4MB (-89% vs Docker daemon overhead)</span>
            <span className="text-[#eddcc8]">•</span>
            <span className="text-emerald-400">Zero packet loss across 1.4M incoming TLS handshakes</span>
            <span className="text-[#eddcc8]">•</span>
            <span className="text-amber-300">Zero-Daemon Micro-Isolates armed with autonomous predator auto-healing</span>
            <span className="text-[#eddcc8]">•</span>
            <span className="text-sky-300">NVMe direct-IO active at 0.04ms fsync</span>
          </div>
        </div>
      </div>

      {/* Embedded Marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 28s linear infinite;
        }
      `}</style>
    </div>
  );
};
