import React, { useState } from 'react';
import { X, Stethoscope, AlertTriangle, CheckCircle2, ArrowRight, ShieldAlert, Zap, Wrench } from 'lucide-react';
import { ThemeMode } from '../types';

interface HumanIncidentDoctorProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onAutoFix: (serviceName: string) => void;
}

interface IncidentCase {
  id: string;
  errorTitle: string;
  errorCode: string;
  plainEnglish: string;
  dockerRootCause: string;
  docksharkRemedy: string;
  affectedService: string;
  isResolved?: boolean;
}

const INCIDENT_CASES: IncidentCase[] = [
  {
    id: 'inc-oom-137',
    errorTitle: 'Command failed: Container terminated with exit code 137',
    errorCode: 'OOMKilled (Exit 137)',
    plainEnglish: 'The Linux kernel abruptly shot your container in the head because it ran out of memory. Standard Docker has static cgroup ceilings, so the moment a spike hits, the process dies instantly.',
    dockerRootCause: 'Rigid cgroup memory limits with no dynamic elasticity; cold cache pages are not proactively reclaimed before OOM killer triggers.',
    docksharkRemedy: 'Dynamic Predator Ballooning. DockShark continuously monitors memory velocity in the kernel; 40ms before OOM threshold, it expands virtual memory and evicts dormant memory pages without dropping the process.',
    affectedService: 'redis-coral',
  },
  {
    id: 'inc-port-conflict',
    errorTitle: 'Error response from daemon: driver failed programming external connectivity: bind: address already in use',
    errorCode: 'EADDRINUSE (Port 8080)',
    plainEnglish: 'Another lingering or crashed process or zombie docker-proxy is hoarding the port, preventing your container from launching.',
    dockerRootCause: 'docker-proxy holds listening sockets independently of the container. If dockerd crashes or restarts uncleanly, port mappings become orphaned in iptables.',
    docksharkRemedy: 'Zero-daemon eBPF SO_REUSEPORT redirection. DockShark never spawns docker-proxy; it steers ingress packets directly to active container thread sockets.',
    affectedService: 'dockshark-ingress',
  },
  {
    id: 'inc-daemon-socket',
    errorTitle: 'Cannot connect to the Docker daemon at unix:///var/run/docker.sock. Is the docker daemon running?',
    errorCode: 'ENOENT / Connection Refused',
    plainEnglish: 'The monolithic background Docker daemon crashed, got stuck, or froze, bringing down CLI management for all containers.',
    dockerRootCause: 'Single point of failure. All Docker commands must pass through a heavy 1.4GB dockerd Go daemon.',
    docksharkRemedy: 'Daemonless micro-architecture. DockShark agents operate independently via kernel tracepoints. There is no central daemon to crash.',
    affectedService: 'api-nautilus',
  },
  {
    id: 'inc-iptables-corruption',
    errorTitle: 'iptables: No chain/target/match by that name (DOCKER-USER)',
    errorCode: 'IPTABLES_ERR_CORRUPT',
    plainEnglish: 'The host firewall reloaded (e.g. UFW or firewalld) and wiped out Docker\'s custom iptables rules, breaking all container networking silently.',
    dockerRootCause: 'Docker heavily depends on fragile Linux iptables chains that easily conflict with system firewalls and VPN software.',
    docksharkRemedy: 'eBPF TC (Traffic Control) & XDP direct socket routing. Completely bypasses iptables rulesets so host firewall changes cannot sever container traffic.',
    affectedService: 'inference-mako',
  },
];

export const HumanIncidentDoctor: React.FC<HumanIncidentDoctorProps> = ({
  isOpen,
  onClose,
  theme,
  onAutoFix,
}) => {
  const [selectedCase, setSelectedCase] = useState<IncidentCase>(INCIDENT_CASES[0]);
  const [fixedList, setFixedList] = useState<string[]>([]);

  if (!isOpen) return null;

  const isLight = theme === 'human-craft';

  const handleFix = (c: IncidentCase) => {
    onAutoFix(c.affectedService);
    if (!fixedList.includes(c.id)) {
      setFixedList([...fixedList, c.id]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-mono text-xs">
      <div className={`relative w-full max-w-4xl rounded-xl border p-6 shadow-2xl max-h-[92vh] overflow-y-auto ${
        isLight
          ? 'bg-white border-slate-300 text-slate-900'
          : 'bg-[#08121d] border-teal-500/30 text-slate-200'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-current/15 mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border ${
              isLight
                ? 'bg-rose-50 border-rose-300 text-[#ff2a55]'
                : 'bg-rose-950 border-rose-500/40 text-[#ff2a55]'
            }`}>
              <Stethoscope className="w-5 h-5 text-[#ff2a55]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-['Outfit',sans-serif] font-bold tracking-wide">
                  HUMAN INCIDENT DOCTOR & DOCKER ERROR TRANSLATOR
                </h2>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30">
                  PLAIN ENGLISH SRE
                </span>
              </div>
              <p className="text-[11px] opacity-75 font-sans mt-0.5">
                Demystifying cryptic container crash codes with plain English explanations and autonomous DockShark remedies
              </p>
            </div>
          </div>

          <button
            id="close-incident-doctor"
            onClick={onClose}
            className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Incident Selector tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
          {INCIDENT_CASES.map((item) => {
            const isSelected = selectedCase.id === item.id;
            const isFixed = fixedList.includes(item.id);

            return (
              <button
                key={item.id}
                onClick={() => setSelectedCase(item)}
                className={`p-2.5 rounded-lg border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#ff2a55] bg-rose-500/10 font-bold'
                    : 'border-current/15 hover:border-current/30 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase text-[#ff2a55] font-bold">
                    {item.errorCode}
                  </span>
                  {isFixed && (
                    <span className="text-[9px] text-teal-500 flex items-center gap-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5" /> Healed
                    </span>
                  )}
                </div>
                <span className="text-xs font-['Outfit',sans-serif] line-clamp-1">
                  {item.affectedService}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Incident Deep-Dive */}
        <div className={`p-4 rounded-xl border mb-4 ${
          isLight
            ? 'bg-slate-50 border-slate-200'
            : 'bg-slate-900/60 border-teal-500/20'
        }`}>
          
          {/* Cryptic Error Header */}
          <div className="mb-4">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
              Raw Cryptic Error (What standard Docker shows you):
            </span>
            <div className="p-2.5 rounded-lg bg-black text-rose-400 font-mono text-xs border border-rose-500/30 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-[#ff2a55] mt-0.5" />
              <span>{selectedCase.errorTitle}</span>
            </div>
          </div>

          {/* Plain English Translation */}
          <div className="mb-4">
            <span className="text-[10px] text-teal-500 uppercase tracking-wider block mb-1 font-bold">
              Plain English Translation for Humans:
            </span>
            <p className="text-xs font-sans leading-relaxed opacity-90">
              {selectedCase.plainEnglish}
            </p>
          </div>

          {/* Side by side: Docker Root Cause vs DockShark Autonomous Remedy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            
            <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/10">
              <span className="text-[10px] font-bold uppercase text-amber-500 block mb-1">
                Legacy Docker Architecture Flaw:
              </span>
              <p className="text-[11px] font-sans opacity-85 leading-relaxed">
                {selectedCase.dockerRootCause}
              </p>
            </div>

            <div className="p-3 rounded-lg border border-teal-500/30 bg-teal-500/10">
              <span className="text-[10px] font-bold uppercase text-teal-500 block mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-teal-500" />
                DockShark Autonomous Remedy:
              </span>
              <p className="text-[11px] font-sans opacity-85 leading-relaxed">
                {selectedCase.docksharkRemedy}
              </p>
            </div>

          </div>

          {/* Action to auto-heal */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] opacity-75 font-sans">
              Affected Micro-isolate: <code className="font-bold text-[#ff2a55]">{selectedCase.affectedService}</code>
            </span>

            <button
              onClick={() => handleFix(selectedCase)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                fixedList.includes(selectedCase.id)
                  ? 'bg-teal-600 text-white'
                  : 'bg-[#ff2a55] text-white hover:bg-rose-600 shadow-md'
              }`}
            >
              {fixedList.includes(selectedCase.id) ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Remedy Applied & Health Restored
                </>
              ) : (
                <>
                  <Wrench className="w-3.5 h-3.5" />
                  Execute DockShark Autonomous Fix
                </>
              )}
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-current/15">
          <span className="text-[11px] opacity-70 font-sans">
            DockShark eBPF telemetry intercepts 14 kernel exit vectors before fatal signals reach userspace.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-teal-950 dark:bg-slate-800 text-teal-200 border border-teal-500/30 hover:bg-teal-900"
          >
            Close Doctor
          </button>
        </div>

      </div>
    </div>
  );
};
