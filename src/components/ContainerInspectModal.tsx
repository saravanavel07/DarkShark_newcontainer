import React, { useState } from 'react';
import { ContainerItem, ThemeMode } from '../types';
import { X, Terminal, Cpu, HardDrive, Network, Zap, RotateCcw, Play, Check, Server, FileText } from 'lucide-react';

interface ContainerInspectModalProps {
  container: ContainerItem | null;
  onClose: () => void;
  onHeal: (id: string) => void;
  onRestart: (id: string) => void;
  theme?: ThemeMode;
}

export const ContainerInspectModal: React.FC<ContainerInspectModalProps> = ({
  container,
  onClose,
  onHeal,
  onRestart,
  theme = 'deep-marine',
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'exec' | 'env'>('overview');
  const [execInput, setExecInput] = useState('');
  const [execOutput, setExecOutput] = useState<string[]>([
    'DockShark micro-isolate interactive tty attached.',
    `Connected to kernel namespace isolate-${container?.id || '01'}`,
    'Type "help", "top", "env", "ls -la", "netstat", or "ping gateway"',
  ]);

  if (!container) return null;

  const isLight = theme === 'human-craft';

  const handleExecCommand = (cmdToRun?: string) => {
    const cmd = (cmdToRun !== undefined ? cmdToRun : execInput).trim();
    if (!cmd) return;

    let response = '';
    if (cmd === 'help') {
      response = 'Available commands: top, env, ls -la, netstat, ps aux, ebpf-trace, ping gateway, clear';
    } else if (cmd === 'top') {
      response = `PID 1  root   0.4% CPU  ${container.memoryMb}MB RAM   /usr/local/bin/${container.name}\nPID 14 worker 0.1% CPU  4.2MB RAM    [ebpf-worker-thread]`;
    } else if (cmd === 'env') {
      response = `NODE_ENV=production\nSERVICE_NAME=${container.name}\nIP_ADDRESS=${container.ipAddress}\nDOCKSHARK_TIER=${container.meshTier}\nEBPF_DIRECT_ROUTING=1`;
    } else if (cmd === 'ls -la' || cmd === 'ls') {
      response = 'drwxr-xr-x 2 root root 4096 Sep 04 21:50 app\n-rw-r--r-- 1 root root  248 Sep 04 21:50 config.json\n-rwxr-xr-x 1 root root 8192 Sep 04 21:50 server.bin\ndrwxr-xr-x 4 root root 4096 Sep 04 21:50 node_modules';
    } else if (cmd === 'netstat' || cmd === 'netstat -tuln') {
      response = `tcp4  0.0.0.0:${container.ports[0] || '8080'}  LISTEN  (eBPF Direct Redirection active, 0.12ms hop)`;
    } else if (cmd === 'ping gateway') {
      response = '64 bytes from 10.42.0.1: icmp_seq=1 ttl=64 time=0.082 ms (eBPF zero-hop)';
    } else if (cmd === 'clear') {
      setExecOutput([]);
      setExecInput('');
      return;
    } else {
      response = `Executed: ${cmd} (exit status: 0)`;
    }

    setExecOutput((prev) => [...prev, `$ ${cmd}`, response]);
    setExecInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-mono text-xs">
      <div className={`relative w-full max-w-3xl rounded-xl border p-6 shadow-2xl max-h-[92vh] overflow-y-auto ${
        isLight
          ? 'bg-white border-slate-300 text-slate-900'
          : 'bg-[#08121d] border-teal-500/30 text-slate-200'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-current/15 mb-4">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-lg border ${
              isLight
                ? 'bg-teal-50 border-teal-300 text-teal-700'
                : 'bg-teal-950 border-teal-500/30 text-teal-300'
            }`}>
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-['Outfit',sans-serif] font-bold tracking-wide">
                  {container.name}
                </h2>
                <span className={`text-[10px] px-1.5 py-0.2 rounded border ${
                  isLight ? 'bg-slate-100 border-slate-300 text-slate-700' : 'bg-slate-800 border-teal-500/30 text-teal-300'
                }`}>
                  {container.tag}
                </span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded uppercase font-bold ${
                  container.status === 'degraded'
                    ? 'bg-rose-500/20 text-[#ff2a55] border border-rose-500/40'
                    : 'bg-teal-500/20 text-teal-600 dark:text-teal-300'
                }`}>
                  {container.status}
                </span>
              </div>
              <p className="text-[11px] opacity-75 font-sans mt-0.5">
                Micro-isolate ID: {container.id} | IP: {container.ipAddress} | Uptime: {container.uptime}
              </p>
            </div>
          </div>

          <button
            id="close-inspect-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab navigation */}
        <div className="flex items-center gap-2 border-b border-current/15 pb-2 mb-4">
          <button
            id="tab-inspect-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              activeTab === 'overview'
                ? 'bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            Overview & Telemetry
          </button>
          <button
            id="tab-inspect-exec"
            onClick={() => setActiveTab('exec')}
            className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'exec'
                ? 'bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            Live Exec Shell (Human Interactive)
          </button>
          <button
            id="tab-inspect-env"
            onClick={() => setActiveTab('env')}
            className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'env'
                ? 'bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Env & Mounts
          </button>
        </div>

        {activeTab === 'overview' && (
          <div>
            {/* Vital stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              <div className={`p-2.5 rounded-lg border ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-teal-500/20'
              }`}>
                <span className="text-[10px] opacity-70 block">CPU Core</span>
                <span className="text-sm font-bold text-teal-600 dark:text-teal-200">{container.cpu}%</span>
                <span className="text-[9px] text-teal-500 block mt-0.5">Hydrodynamic slice</span>
              </div>

              <div className={`p-2.5 rounded-lg border ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-teal-500/20'
              }`}>
                <span className="text-[10px] opacity-70 block">Resident Memory</span>
                <span className="text-sm font-bold text-cyan-600 dark:text-cyan-200">{container.memoryMb} MB</span>
                <span className="text-[9px] opacity-60 block mt-0.5">Cap: {container.memoryLimitMb} MB</span>
              </div>

              <div className={`p-2.5 rounded-lg border ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-teal-500/20'
              }`}>
                <span className="text-[10px] opacity-70 block">Active Replicas</span>
                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-200">{container.replicas} Pods</span>
                <span className="text-[9px] text-teal-500 block mt-0.5">Swarm autoscaled</span>
              </div>

              <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10">
                <span className="text-[10px] text-[#ff2a55] block font-bold">Overhead Saved</span>
                <span className="text-sm font-bold text-[#ff2a55]">+{container.dockerOverheadDeltaMb} MB</span>
                <span className="text-[9px] opacity-70 block mt-0.5">vs Docker daemon</span>
              </div>
            </div>

            {/* Socket binding */}
            <div className={`p-3 rounded-lg border mb-4 ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/70 border-teal-500/20'
            }`}>
              <div className="flex items-center gap-1.5 text-xs font-bold mb-1.5">
                <Network className="w-3.5 h-3.5 text-teal-500" />
                <span>eBPF Direct Kernel Redirection Map</span>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px]">
                {container.ports.map((p, idx) => (
                  <span key={idx} className={`px-2 py-0.5 rounded border ${
                    isLight ? 'bg-teal-50 border-teal-200 text-teal-700' : 'bg-teal-950 text-teal-200 border-teal-500/30'
                  }`}>
                    Socket: {p} (NAT & iptables Bypassed)
                  </span>
                ))}
              </div>
            </div>

            {/* Logs stream */}
            <div className="mb-4">
              <span className="text-xs font-bold block mb-1 flex items-center gap-1.5 opacity-90">
                <Terminal className="w-3.5 h-3.5 text-teal-500" /> Live Micro-isolate Stream
              </span>
              <div className={`h-36 rounded-lg p-3 border overflow-y-auto space-y-1 font-mono text-[11px] ${
                isLight ? 'bg-slate-900 text-teal-300 border-slate-300' : 'bg-[#04080e] text-teal-200/90 border-teal-500/20'
              }`}>
                {container.logs.map((log, i) => (
                  <div key={i} className="leading-relaxed">
                    <span className="text-slate-500 mr-2">[{new Date().toLocaleTimeString()}]</span>
                    {log}
                  </div>
                ))}
                <div className="text-cyan-400 text-[11px] animate-pulse">
                  [STREAM] eBPF socket tracing active... listening to tracepoint sys_enter_sendto
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'exec' && (
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between text-xs">
              <span className="opacity-75">Human Interactive Container Shell:</span>
              <div className="flex gap-1">
                {['top', 'env', 'ls -la', 'netstat'].map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => handleExecCommand(cmd)}
                    className="px-2 py-0.5 rounded text-[10px] bg-teal-500/15 text-teal-600 dark:text-teal-300 border border-teal-500/30 hover:bg-teal-500/30"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            {/* Terminal screen */}
            <div className={`h-60 rounded-lg p-3 border overflow-y-auto font-mono text-[11px] leading-relaxed ${
              isLight ? 'bg-slate-900 text-teal-300 border-slate-300' : 'bg-[#04080e] text-teal-200 border-teal-500/30'
            }`}>
              {execOutput.map((line, idx) => (
                <div key={idx} className={line.startsWith('$') ? 'text-cyan-400 font-bold' : 'opacity-85 whitespace-pre-wrap'}>
                  {line}
                </div>
              ))}
            </div>

            {/* Input row */}
            <div className="flex gap-2">
              <input
                type="text"
                value={execInput}
                onChange={(e) => setExecInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleExecCommand()}
                placeholder="Type command (e.g. ls -la, ps aux, env, top)..."
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-mono border focus:outline-none focus:ring-1 ${
                  isLight
                    ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-teal-500'
                    : 'bg-[#04080e] border-teal-500/30 text-white focus:ring-teal-400'
                }`}
              />
              <button
                onClick={() => handleExecCommand()}
                className="px-4 py-1.5 rounded-lg bg-teal-600 text-white font-bold hover:bg-teal-500"
              >
                Exec
              </button>
            </div>
          </div>
        )}

        {activeTab === 'env' && (
          <div className="space-y-3 mb-4">
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-teal-500/20'
            }`}>
              <span className="text-xs font-bold block mb-2 text-teal-500">Active Environment Variables:</span>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between py-1 border-b border-current/10">
                  <span className="opacity-70">NODE_ENV</span>
                  <span className="font-bold">production</span>
                </div>
                <div className="flex justify-between py-1 border-b border-current/10">
                  <span className="opacity-70">MICRO_ISOLATE_ID</span>
                  <span className="font-bold">{container.id}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-current/10">
                  <span className="opacity-70">EBPF_DIRECT_SOCKET_REDIRECTION</span>
                  <span className="font-bold text-teal-500">ENABLED (0.12ms)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="opacity-70">MEMORY_BALLOONING_PREDATOR</span>
                  <span className="font-bold text-teal-500">ACTIVE (OOM GUARD)</span>
                </div>
              </div>
            </div>

            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-teal-500/20'
            }`}>
              <span className="text-xs font-bold block mb-2 text-teal-500">Direct Kernel Volume Mounts:</span>
              <div className="text-[11px] space-y-1">
                <div className="flex items-center gap-2">
                  <HardDrive className="w-3.5 h-3.5 text-teal-500" />
                  <span>/var/lib/{container.name}/data</span>
                  <span className="text-xs opacity-60">→ NVMe direct zero-copy</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-current/15">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onHeal(container.id)}
              className="flex items-center gap-1 px-3 py-1.5 rounded bg-rose-600/20 hover:bg-rose-600/40 text-[#ff2a55] border border-[#ff2a55] font-bold"
            >
              <Zap className="w-3.5 h-3.5" />
              Shark Auto-Heal
            </button>
            <button
              onClick={() => onRestart(container.id)}
              className="flex items-center gap-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Sub-40ms Respawn
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-teal-950 dark:bg-slate-800 text-teal-200 border border-teal-500/30 hover:bg-teal-900 font-bold"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
