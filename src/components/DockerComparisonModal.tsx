import React from 'react';
import { DOCKER_VS_DOCKSHARK_COMPARISON } from '../mockData';
import { X, Check, AlertCircle, Shield, Zap, Sparkles } from 'lucide-react';

interface DockerComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DockerComparisonModal: React.FC<DockerComparisonModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-4xl rounded-xl bg-[#08121d] border border-teal-500/30 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.85)] font-mono text-xs max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-teal-500/20 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-teal-500/20 border border-teal-400/40 text-teal-300">
              <Sparkles className="w-5 h-5 text-teal-300 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-['Outfit',sans-serif] font-bold text-white tracking-wide">
                WHY DOCKSHARK? THE NEXT-GEN CONTAINER AGENT
              </h2>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                Overcoming Docker daemon drawbacks and Gordon AI limitations with oceanic speed and intelligence
              </p>
            </div>
          </div>

          <button
            id="close-comparison-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Highlight Summary Banners */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-slate-900/80 border border-teal-500/25">
            <span className="text-[10px] text-slate-400 block uppercase">Daemon Memory Reduction</span>
            <span className="text-lg font-bold text-teal-200">-89.4%</span>
            <p className="text-[10px] text-slate-400 font-sans mt-1">18.4MB micro-runtime vs 1.4GB dockerd</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/80 border border-teal-500/25">
            <span className="text-[10px] text-slate-400 block uppercase">Network Hop Latency</span>
            <span className="text-lg font-bold text-cyan-200">0.14ms</span>
            <p className="text-[10px] text-slate-400 font-sans mt-1">Direct kernel redirection vs Linux bridge iptables</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/80 border border-rose-500/30">
            <span className="text-[10px] text-[#ff2a55] block uppercase font-bold">Predator Auto-Heal</span>
            <span className="text-lg font-bold text-[#ff2a55]">Sub-40ms</span>
            <p className="text-[10px] text-slate-400 font-sans mt-1">Dynamic memory ballooning prevents silent OOMs</p>
          </div>
        </div>

        {/* Detailed Comparison Table */}
        <div className="overflow-x-auto rounded-lg border border-teal-500/20">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/90 border-b border-teal-500/20 text-[11px] text-slate-400">
                <th className="p-3">Architectural Vector</th>
                <th className="p-3 text-slate-400">Standard Docker</th>
                <th className="p-3 text-slate-400">Gordon AI</th>
                <th className="p-3 text-teal-300 font-bold bg-teal-950/40">DockShark Agent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-teal-500/10">
              {DOCKER_VS_DOCKSHARK_COMPARISON.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                  <td className="p-3 font-bold text-white font-['Outfit',sans-serif]">
                    {row.feature}
                  </td>
                  <td className="p-3 text-slate-400 font-sans text-[11px] leading-relaxed">
                    <span className="text-rose-400 mr-1">✕</span>
                    {row.docker}
                  </td>
                  <td className="p-3 text-slate-400 font-sans text-[11px] leading-relaxed">
                    <span className="text-amber-400 mr-1">⚠</span>
                    {row.gordonAi}
                  </td>
                  <td className="p-3 text-teal-200 font-sans text-[11px] font-semibold bg-teal-950/30 leading-relaxed">
                    <div className="flex items-start gap-1">
                      <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <div>
                        <span>{row.dockshark}</span>
                        <div className="mt-1 text-[10px] text-[#ff2a55] font-mono font-bold">
                          ★ {row.advantage}
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Close Button */}
        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-teal-600/30 hover:bg-teal-600/50 text-teal-200 border border-teal-400/40 font-bold transition-all"
          >
            Return to Oceanic HUD
          </button>
        </div>

      </div>
    </div>
  );
};
