import React, { useState } from 'react';
import { SharkMotionStyle, ThemeMode, AccentColor } from '../types';
import { Zap, Sparkles } from 'lucide-react';
import goldSharkImg from '../assets/images/dockshark_gold_logo_1788584962566.jpg';

interface SharkLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSpeedControls?: boolean;
  className?: string;
  huntingMode?: boolean;
  motionStyle?: SharkMotionStyle;
  theme?: ThemeMode;
  accentColor?: AccentColor;
}

export const SharkLogo: React.FC<SharkLogoProps> = ({
  size = 'md',
  showSpeedControls = false,
  className = '',
  huntingMode = false,
}) => {
  const [thunderBurst, setThunderBurst] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Dimensions formatted compactly like standard high-class SaaS apps (e.g. 36-42px)
  const dims = {
    sm: { box: 32, emblem: 'w-8 h-8', titleSize: 'text-sm', badge: 'text-[9px]' },
    md: { box: 40, emblem: 'w-10 h-10', titleSize: 'text-base', badge: 'text-[10px]' },
    lg: { box: 48, emblem: 'w-12 h-12', titleSize: 'text-lg', badge: 'text-[11px]' },
  }[size];

  return (
    <div 
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* High-Class Luxury Realistic 3D Gold Shark Emblem */}
      <div className="relative group cursor-pointer" onClick={() => setThunderBurst((p) => !p)}>
        
        {/* Subtle Ambient Gold Aura */}
        <div 
          className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/30 via-yellow-400/20 to-amber-600/30 blur-sm transition-all duration-300 group-hover:blur-md opacity-80"
          style={{ animation: thunderBurst ? 'pulse 2.5s infinite' : 'none' }}
        />

        {/* Outer Luxury Metallic Gold Bezel */}
        <div className={`relative ${dims.emblem} rounded-xl p-[1.5px] bg-gradient-to-tr from-amber-500 via-[#ffd700] to-amber-700 shadow-[0_4px_16px_rgba(245,158,11,0.35),0_0_8px_rgba(255,215,0,0.25)] transition-transform duration-300 group-hover:scale-105 overflow-hidden flex items-center justify-center`}>
          
          {/* Inner dark container */}
          <div className="w-full h-full rounded-[10px] bg-[#070d16] overflow-hidden relative flex items-center justify-center">
            
            {/* Realistic 3D Great White Shark with Brushed Gold Textures and Live Swimming Motion */}
            <img
              src={goldSharkImg}
              alt="DockShark High Class Realistic Gold Shark"
              className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-110"
              style={{
                filter: 'contrast(1.15) brightness(1.08) drop-shadow(0 0 4px rgba(251,191,36,0.3))',
                animation: 'sharkMotionGlide 4s ease-in-out infinite',
              }}
            />

            {/* Glowing Red Predator Eye Overlay Pulse */}
            <div 
              className="absolute w-1.5 h-1.5 rounded-full bg-[#ff2a55] shadow-[0_0_8px_#ff2a55,0_0_12px_#ff2a55]"
              style={{
                top: '36%',
                left: '42%',
                animation: 'pulse 1.2s ease-in-out infinite',
              }}
            />

            {/* Live Crackling Golden Thunder / Lightning Spark Overlays */}
            {thunderBurst && (
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 100 100"
              >
                {/* Electric Arc 1: Top Fin to Nose */}
                <path
                  d="M 52,18 L 48,34 L 56,38 L 44,58"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-90"
                  style={{
                    filter: 'drop-shadow(0 0 4px #f59e0b)',
                    animation: 'thunderFlash 1.6s infinite ease-in-out',
                  }}
                />
                {/* Electric Arc 2: Ventral spark */}
                <path
                  d="M 28,68 L 36,54 L 32,50 L 42,38"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="opacity-80"
                  style={{
                    filter: 'drop-shadow(0 0 3px #38bdf8)',
                    animation: 'thunderFlash 2.1s infinite 0.4s ease-in-out',
                  }}
                />
              </svg>
            )}

            {/* Metallic Gold Sheen Sweep */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full pointer-events-none"
              style={{
                animation: 'sheenSweep 3.8s ease-in-out infinite',
              }}
            />

          </div>
        </div>

        {/* Live Active Thunder Indicator Dot */}
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-tr from-amber-500 to-yellow-300 border border-[#070d16]" />
        </span>
      </div>

      {/* Brand Typography (Short, Clean, High-Class - Unwanted Words Removed) */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-center gap-2">
          <span className={`font-['Syne',sans-serif] font-black tracking-wide ${dims.titleSize} text-transparent bg-clip-text bg-gradient-to-r from-[#ffffff] via-[#fef08a] to-[#d97706] drop-shadow-[0_1px_8px_rgba(245,158,11,0.3)]`}>
            DOCKSHARK
          </span>
          
          {/* Subtle Live Stream Status Indicator */}
          <span className="px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[10px] font-['Syne',sans-serif] font-semibold text-[#c4b5a2] tracking-wider uppercase">
            NEXT-GEN ZERO DAEMON
          </span>
          <span className="text-[9px] text-[#ff2a55] font-bold">• 18.4MB</span>
        </div>
      </div>

      {/* Optional Compact Thunder Toggle Button */}
      {showSpeedControls && (
        <button
          onClick={() => setThunderBurst((p) => !p)}
          title="Toggle Thunder Overdrive"
          className={`hidden xl:flex items-center gap-1 px-2 py-1 rounded-lg border text-[10px] font-mono font-bold transition-all ml-1 ${
            thunderBurst
              ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.25)]'
              : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          <Zap className={`w-3 h-3 ${thunderBurst ? 'text-amber-400 fill-amber-400 animate-pulse' : 'text-slate-400'}`} />
          <span>THUNDER</span>
        </button>
      )}

      {/* Embedded Animations Style */}
      <style>{`
        @keyframes sharkMotionGlide {
          0%, 100% { transform: scale(1.02) translateY(0px) rotate(0deg); }
          25% { transform: scale(1.05) translateY(-1px) rotate(0.8deg); }
          50% { transform: scale(1.02) translateY(0.5px) rotate(0deg); }
          75% { transform: scale(1.06) translateY(-0.8px) rotate(-0.8deg); }
        }
        @keyframes thunderFlash {
          0%, 100% { opacity: 0.1; }
          40% { opacity: 0.95; }
          45% { opacity: 0.3; }
          50% { opacity: 1; }
          55% { opacity: 0.2; }
        }
        @keyframes sheenSweep {
          0% { transform: translateX(-150%) skewX(-20deg); }
          30%, 100% { transform: translateX(200%) skewX(-20deg); }
        }
      `}</style>
    </div>
  );
};
