import React, { useState } from 'react';
import { SimulationScenario } from '../types';
import { SIMULATION_SCENARIOS } from '../mockData';
import { Zap, X, ShieldAlert, Play, CheckCircle2, Flame, RefreshCcw } from 'lucide-react';

interface ChaosSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerScenario: (scenario: SimulationScenario) => void;
  activeScenarioId?: string;
  isSimulating: boolean;
}

export const ChaosSimulatorModal: React.FC<ChaosSimulatorModalProps> = ({
  isOpen,
  onClose,
  onTriggerScenario,
  activeScenarioId,
  isSimulating,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl rounded-xl bg-[#091420] border border-teal-500/30 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.8)] font-mono text-xs max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-teal-500/20 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-rose-950/70 border border-[#ff2a55] text-[#ff2a55]">
              <Flame className="w-5 h-5 text-[#ff2a55] animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-['Outfit',sans-serif] font-bold text-white tracking-wide">
                  DOCKSHARK CHAOS SIMULATION LAB
                </h2>
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-rose-500/20 text-[#ff2a55] font-bold border border-rose-500/40">
                  eBPF RESILIENCE
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Stress-test network throughput, packet drops, OOM threats, and autonomous healing
              </p>
            </div>
          </div>

          <button
            id="close-simulator-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scenarios Grid */}
        <div className="space-y-3">
          {SIMULATION_SCENARIOS.map((scen) => {
            const isActive = activeScenarioId === scen.id && isSimulating;

            return (
              <div
                key={scen.id}
                className={`p-4 rounded-lg border transition-all ${
                  isActive
                    ? 'bg-rose-950/50 border-[#ff2a55] shadow-[0_0_16px_rgba(255,42,85,0.3)]'
                    : 'bg-slate-900/70 border-teal-500/20 hover:border-teal-400/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white">{scen.name}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[9px] uppercase font-bold ${
                        scen.severity === 'critical'
                          ? 'bg-rose-500/20 text-[#ff2a55] border border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {scen.severity}
                    </span>
                    <span className="text-slate-500 text-[10px]">{scen.impactDurationSec}s runtime</span>
                  </div>

                  <button
                    id={`trigger-scen-${scen.id}`}
                    onClick={() => onTriggerScenario(scen)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-teal-500/20 hover:bg-teal-500/40 text-teal-200 border border-teal-400/40'
                    }`}
                  >
                    {isActive ? (
                      <>
                        <RefreshCcw className="w-3 h-3 animate-spin text-white" />
                        In Progress...
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" />
                        Inject Chaos
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-300 font-sans leading-relaxed mb-2">
                  {scen.description}
                </p>

                <div className="p-2 rounded bg-slate-950/80 border border-teal-500/15 text-[11px] text-teal-300 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold">DockShark Autonomous Response: </span>
                    <span className="text-teal-200/90">{scen.docksharkCountermeasure}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="mt-4 pt-3 border-t border-teal-500/20 flex items-center justify-between text-[11px] text-slate-400">
          <span>Simulation triggers live animations across all topology nodes and graphs.</span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:text-white"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
