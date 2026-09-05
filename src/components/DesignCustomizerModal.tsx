import React from 'react';
import { DesignConfig, ThemeMode, LayoutDensity, SharkMotionStyle, BackgroundStyle, AccentColor } from '../types';
import { X, Palette, Check, Sparkles, Layout, Activity, Eye, Sliders, Shield, Sun, Moon, Terminal, Compass } from 'lucide-react';

interface DesignCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: DesignConfig;
  onChangeConfig: (newConfig: Partial<DesignConfig>) => void;
}

export const DesignCustomizerModal: React.FC<DesignCustomizerModalProps> = ({
  isOpen,
  onClose,
  config,
  onChangeConfig,
}) => {
  if (!isOpen) return null;

  const themes: {
    id: ThemeMode;
    name: string;
    badge: string;
    description: string;
    icon: typeof Sun;
    previewBg: string;
    previewBorder: string;
    previewText: string;
    accentColor: string;
  }[] = [
    {
      id: 'human-craft',
      name: 'Human Craft (Editorial Light)',
      badge: 'Mankind of Project',
      description: 'Human-centered engineering studio: warm porcelain canvas, crisp slate borders, charcoal typography, and calm sage accents. Zero artificial clutter.',
      icon: Sun,
      previewBg: 'bg-[#f8fafc]',
      previewBorder: 'border-slate-300',
      previewText: 'text-slate-900',
      accentColor: '#0d9488',
    },
    {
      id: 'deep-marine',
      name: 'Deep Marine (Oceanic Dark)',
      badge: 'Pelagic Pastel',
      description: 'The original oceanic dashboard with glowing bioluminescent telemetry, hydrodynamic waves, and vibrant crimson predator tripwires.',
      icon: Moon,
      previewBg: 'bg-[#08121d]',
      previewBorder: 'border-teal-500/40',
      previewText: 'text-slate-100',
      accentColor: '#2dd4bf',
    },
    {
      id: 'nordic-sre',
      name: 'Nordic SRE Console',
      badge: 'Production DevOps',
      description: 'Distraction-free industrial console: cool slate & zinc tones, high contrast, clean monospace typography, and precision laser alerts.',
      icon: Terminal,
      previewBg: 'bg-[#18181b]',
      previewBorder: 'border-zinc-600',
      previewText: 'text-zinc-100',
      accentColor: '#38bdf8',
    },
    {
      id: 'midnight-carbon',
      name: 'Midnight Hydro-Carbon',
      badge: 'OLED High-Contrast',
      description: 'Deep obsidian black surface with high-visibility cyber emerald, electric cyan, and laser red highlights for nocturnal engineering.',
      icon: Sparkles,
      previewBg: 'bg-[#030712]',
      previewBorder: 'border-emerald-500/40',
      previewText: 'text-white',
      accentColor: '#10b981',
    },
  ];

  const accents: { id: AccentColor; label: string; hex: string }[] = [
    { id: 'teal', label: 'Pastel Seafoam', hex: '#14b8a6' },
    { id: 'cyan', label: 'Arctic Sky', hex: '#06b6d4' },
    { id: 'emerald', label: 'Kernel Emerald', hex: '#10b981' },
    { id: 'indigo', label: 'Royal Oceanic', hex: '#6366f1' },
    { id: 'coral', label: 'Predator Red', hex: '#ff2a55' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-mono text-xs">
      <div className={`relative w-full max-w-3xl rounded-xl border p-6 shadow-2xl max-h-[92vh] overflow-y-auto ${
        config.theme === 'human-craft'
          ? 'bg-white border-slate-300 text-slate-900'
          : 'bg-[#09131f] border-teal-500/30 text-slate-200'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-current/15 mb-5">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border ${
              config.theme === 'human-craft'
                ? 'bg-teal-50 border-teal-300 text-teal-700'
                : 'bg-teal-950/80 border-teal-400/40 text-teal-300'
            }`}>
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-['Outfit',sans-serif] font-bold tracking-wide">
                  DESIGN SYSTEM & WORKSPACE CUSTOMIZER
                </h2>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30">
                  LIVE ADAPTIVE
                </span>
              </div>
              <p className="text-[11px] opacity-75 font-sans mt-0.5">
                Switch from cyber-oceanic dark mode to grounded human engineering studio or precision SRE console
              </p>
            </div>
          </div>

          <button
            id="close-design-customizer"
            onClick={onClose}
            className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section 1: Theme Presets */}
        <div className="mb-6">
          <label className="text-xs font-bold block mb-2.5 flex items-center gap-1.5 uppercase tracking-wider opacity-90">
            <Sliders className="w-3.5 h-3.5 text-teal-500" />
            Theme Archetype (The "Mankind of Project" Switch)
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {themes.map((t) => {
              const isSelected = config.theme === t.id;
              const IconComp = t.icon;

              return (
                <button
                  key={t.id}
                  id={`theme-select-${t.id}`}
                  onClick={() => onChangeConfig({ theme: t.id })}
                  className={`relative p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#ff2a55] ring-2 ring-[#ff2a55]/30 shadow-lg'
                      : 'border-current/15 hover:border-current/30 hover:scale-[1.01]'
                  } ${t.previewBg} ${t.previewText}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: t.accentColor }}
                      />
                      <span className="font-bold text-sm font-['Outfit',sans-serif]">
                        {t.name}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#ff2a55] text-white">
                        <Check className="w-2.5 h-2.5" /> ACTIVE
                      </span>
                    )}
                  </div>

                  <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider mb-2 opacity-80 border border-current/20">
                    {t.badge}
                  </span>

                  <p className="text-[11px] font-sans opacity-75 leading-relaxed">
                    {t.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Layout Density & Shark Mascot Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          
          {/* Density */}
          <div className="p-4 rounded-xl border border-current/15 bg-black/5 dark:bg-white/5">
            <label className="text-xs font-bold block mb-2 flex items-center gap-1.5 uppercase tracking-wider opacity-90">
              <Layout className="w-3.5 h-3.5 text-teal-500" />
              Layout Density
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="density-spacious"
                onClick={() => onChangeConfig({ density: 'spacious' })}
                className={`p-2.5 rounded-lg border text-center transition-all ${
                  config.density === 'spacious'
                    ? 'bg-teal-500/20 border-teal-500 font-bold text-teal-600 dark:text-teal-300'
                    : 'border-current/15 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="font-bold text-xs">Spacious Studio</div>
                <div className="text-[10px] font-sans opacity-75 mt-0.5">Editorial human breathing room</div>
              </button>

              <button
                id="density-compact"
                onClick={() => onChangeConfig({ density: 'compact' })}
                className={`p-2.5 rounded-lg border text-center transition-all ${
                  config.density === 'compact'
                    ? 'bg-teal-500/20 border-teal-500 font-bold text-teal-600 dark:text-teal-300'
                    : 'border-current/15 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="font-bold text-xs">Compact SRE Matrix</div>
                <div className="text-[10px] font-sans opacity-75 mt-0.5">High data-to-pixel ratio</div>
              </button>
            </div>
          </div>

          {/* Shark mascot style */}
          <div className="p-4 rounded-xl border border-current/15 bg-black/5 dark:bg-white/5">
            <label className="text-xs font-bold block mb-2 flex items-center gap-1.5 uppercase tracking-wider opacity-90">
              <Activity className="w-3.5 h-3.5 text-teal-500" />
              Shark Motion & Mascot Mode
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'hydro-living', label: 'Hydro Living', desc: 'Active Tail & Fins' },
                { id: 'minimalist', label: 'Apex Minimal', desc: 'Quiet Emblem' },
                { id: 'sonar-blueprint', label: 'Wireframe', desc: 'Blueprint Vector' },
              ].map((s) => (
                <button
                  key={s.id}
                  id={`shark-motion-${s.id}`}
                  onClick={() => onChangeConfig({ sharkMotion: s.id as SharkMotionStyle })}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    config.sharkMotion === s.id
                      ? 'bg-teal-500/20 border-teal-500 font-bold text-teal-600 dark:text-teal-300'
                      : 'border-current/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="font-bold text-[11px]">{s.label}</div>
                  <div className="text-[9px] font-sans opacity-70 mt-0.5">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Section 3: Background Canvas & Accent Color */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          
          {/* Background Canvas */}
          <div className="p-4 rounded-xl border border-current/15 bg-black/5 dark:bg-white/5">
            <label className="text-xs font-bold block mb-2 flex items-center gap-1.5 uppercase tracking-wider opacity-90">
              <Eye className="w-3.5 h-3.5 text-teal-500" />
              Background Canvas Style
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'particles', label: 'Aquatic Drift', desc: 'Floating Particles' },
                { id: 'blueprint-grid', label: 'Blueprint Grid', desc: 'Engineering Coords' },
                { id: 'clean', label: 'Clean Plane', desc: 'Zero Background Motion' },
              ].map((bg) => (
                <button
                  key={bg.id}
                  id={`bg-style-${bg.id}`}
                  onClick={() => onChangeConfig({ background: bg.id as BackgroundStyle })}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    config.background === bg.id
                      ? 'bg-teal-500/20 border-teal-500 font-bold text-teal-600 dark:text-teal-300'
                      : 'border-current/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="font-bold text-[11px]">{bg.label}</div>
                  <div className="text-[9px] font-sans opacity-70 mt-0.5">{bg.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Accent Color */}
          <div className="p-4 rounded-xl border border-current/15 bg-black/5 dark:bg-white/5">
            <label className="text-xs font-bold block mb-2 flex items-center gap-1.5 uppercase tracking-wider opacity-90">
              <Palette className="w-3.5 h-3.5 text-teal-500" />
              Primary Accent Hue
            </label>
            <div className="flex items-center justify-between gap-1">
              {accents.map((acc) => (
                <button
                  key={acc.id}
                  id={`accent-color-${acc.id}`}
                  onClick={() => onChangeConfig({ accentColor: acc.id })}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all flex-1 ${
                    config.accentColor === acc.id
                      ? 'border-current ring-1 ring-current bg-black/10 dark:bg-white/10 font-bold'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded-full border border-black/20 dark:border-white/20"
                    style={{ backgroundColor: acc.hex }}
                  />
                  <span className="text-[9px]">{acc.label}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Footer info and apply */}
        <div className="flex items-center justify-between pt-4 border-t border-current/15">
          <div className="text-[11px] opacity-70 font-sans">
            Changes apply instantly to all topological nodes, telemetry waves, and UI containers.
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg font-bold bg-[#ff2a55] text-white hover:bg-rose-600 transition-all shadow-md"
          >
            Apply & Return to HUD
          </button>
        </div>

      </div>
    </div>
  );
};
