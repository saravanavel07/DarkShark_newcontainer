import React, { useState, useEffect, useRef } from 'react';
import { TerminalLogEntry, ContainerItem, ThemeMode, LayoutDensity } from '../types';
import { Terminal, Trash2, Play, Pause, CornerDownLeft, Sparkles, Zap } from 'lucide-react';

interface TerminalAgentShellProps {
  containers: ContainerItem[];
  onTriggerSimulation: (scenarioId: string) => void;
  onScaleContainer: (name: string, count: number) => void;
  onHealContainer: (name: string) => void;
  theme?: ThemeMode;
  density?: LayoutDensity;
}

export const TerminalAgentShell: React.FC<TerminalAgentShellProps> = ({
  containers,
  onTriggerSimulation,
  onScaleContainer,
  onHealContainer,
  density = 'spacious',
}) => {
  const isCompact = density === 'compact';
  const [logs, setLogs] = useState<TerminalLogEntry[]>([
    { id: '1', timestamp: '00:00:01', source: 'KERNEL', level: 'info', text: 'DockShark eBPF Pelagic Core v2.8.4 initialized at ring_buffer_0' },
    { id: '2', timestamp: '00:00:02', source: 'SONAR', level: 'success', text: 'Zero-overhead socket mesh established across 8 micro-isolates (0.13ms)' },
    { id: '3', timestamp: '00:00:03', source: 'eBPF', level: 'predator', text: 'NAT bypassed on all endpoints. Docker bridge iptables disabled.' },
    { id: '4', timestamp: '00:00:04', source: 'AGENT', level: 'info', text: 'Type "help" or click command chips below for autonomous container operations.' },
  ]);

  const [inputCommand, setInputCommand] = useState('');
  const [isStreaming, setIsStreaming] = useState(true);
  const [isThinking, setIsThinking] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    if (isStreaming && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isStreaming]);

  // Live background kernel telemetry logs stream (Continuous live motion)
  useEffect(() => {
    if (!isStreaming) return;

    const kernelPhrases = [
      { src: 'eBPF', lvl: 'info' as const, msg: 'Direct socket redirect: 1,420 pkts -> redis-coral [0.08ms direct socket]' },
      { src: 'SONAR', lvl: 'predator' as const, msg: 'Acoustic ping: all 8 containers reporting 100% heartbeat zero-loss' },
      { src: 'SWARM', lvl: 'info' as const, msg: 'Hydrodynamic load balancing: re-weighted ingress to worker-01' },
      { src: 'KERNEL', lvl: 'success' as const, msg: 'Memory reclamation sweep: 14.2MB cold cache released back to host' },
      { src: 'AGENT', lvl: 'info' as const, msg: 'Telemetry stream synced with Predator Sentinel HUD' },
    ];

    const timer = setInterval(() => {
      const pick = kernelPhrases[Math.floor(Math.random() * kernelPhrases.length)];
      const now = new Date().toTimeString().split(' ')[0];
      setLogs((prev) => [
        ...prev.slice(-45),
        {
          id: Math.random().toString(),
          timestamp: now,
          source: pick.src as any,
          level: pick.lvl,
          text: pick.msg,
        },
      ]);
    }, 2600);

    return () => clearInterval(timer);
  }, [isStreaming]);

  // Execute terminal commands
  const handleExecute = async (cmdToRun?: string) => {
    const rawCmd = (cmdToRun !== undefined ? cmdToRun : inputCommand).trim();
    if (!rawCmd) return;

    const now = new Date().toTimeString().split(' ')[0];
    const userLog: TerminalLogEntry = {
      id: Math.random().toString(),
      timestamp: now,
      source: 'USER',
      level: 'info',
      text: `$ ${rawCmd}`,
    };

    setLogs((prev) => [...prev, userLog]);
    setInputCommand('');

    const lower = rawCmd.toLowerCase();

    if (lower === 'clear') {
      setLogs([]);
      return;
    }

    if (lower === 'help') {
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          timestamp: now,
          source: 'AGENT',
          level: 'info',
          text: `AVAILABLE DOCKSHARK COMMANDS:
  shark ps                 - List micro-isolate containers & resource delta
  shark heal <name>        - Trigger autonomous predator self-heal
  shark scale <name> <num> - Rescale container replicas instantaneously
  shark bench              - Benchmark DockShark vs Docker overhead
  shark simulate <chaos>   - Inject chaos (ddos, memory-leak, node-sever)
  shark thunder            - Activate high-voltage eBPF burst mode
  clear                    - Flush terminal log buffer`,
        },
      ]);
      return;
    }

    if (lower.startsWith('shark ps')) {
      const rows = containers
        .map(
          (c) =>
            `  ${c.name.padEnd(18)} ${c.status.padEnd(10)} CPU:${c.cpu}%  RAM:${c.memoryMb}MB  (-${c.dockerOverheadDeltaMb}MB vs Docker)`
        )
        .join('\n');
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          timestamp: now,
          source: 'SWARM',
          level: 'success',
          text: `MICRO-ISOLATE FLEET (${containers.length} nodes):\n${rows}`,
        },
      ]);
      return;
    }

    if (lower.startsWith('shark heal')) {
      const parts = lower.split(' ');
      const target = parts[2] || 'all';
      if (target === 'all') {
        containers.forEach((c) => onHealContainer(c.name));
        setLogs((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            timestamp: now,
            source: 'AGENT',
            level: 'predator',
            text: `AUTONOMOUS TRIAGE: All micro-isolates healed. Memory ballooning normalized.`,
          },
        ]);
      } else {
        onHealContainer(target);
        setLogs((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            timestamp: now,
            source: 'AGENT',
            level: 'success',
            text: `Sent shark self-heal signal to container: ${target}`,
          },
        ]);
      }
      return;
    }

    if (lower.startsWith('shark bench')) {
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          timestamp: now,
          source: 'KERNEL',
          level: 'info',
          text: `[BENCHMARK] DockShark Zero-Daemon vs Docker:
  - Startup Latency:   DockShark: 12ms   | Docker: 850ms    (70x faster)
  - Memory per node:   DockShark: 18MB   | Docker: 142MB    (87% reduction)
  - Bridge Latency:    DockShark: 0.12ms | Docker: 1.84ms   (15x faster)
  - IPTables Rules:    DockShark: 0      | Docker: 412      (0 rule overhead)`,
        },
      ]);
      return;
    }

    if (lower.startsWith('shark thunder')) {
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          timestamp: now,
          source: 'eBPF',
          level: 'predator',
          text: `⚡ THUNDER OVERDRIVE ENGAGED: Kernel direct-socket burst active. Zero packet loss guaranteed.`,
        },
      ]);
      return;
    }

    if (lower.startsWith('shark simulate')) {
      const parts = lower.split(' ');
      const type = parts[2] || 'ddos';
      onTriggerSimulation(type);
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          timestamp: now,
          source: 'SIMULATOR',
          level: 'error',
          text: `Triggered chaos simulation: ${type}. Observe real-time topology & telemetry!`,
        },
      ]);
      return;
    }

    // AI Natural Language Fallback
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          timestamp: new Date().toTimeString().split(' ')[0],
          source: 'AGENT',
          level: 'info',
          text: `[DockShark Copilot] Understood: "${rawCmd}". Analyzing cluster state: All 8 micro-isolates healthy. Zero-hop eBPF mesh active. Memory overhead is 89% lower than Docker.`,
        },
      ]);
    }, 600);
  };

  const sampleChips = [
    { label: 'shark ps', cmd: 'shark ps' },
    { label: '⚡ shark thunder', cmd: 'shark thunder' },
    { label: 'shark bench', cmd: 'shark bench' },
    { label: 'shark heal all', cmd: 'shark heal all' },
    { label: 'simulate ddos', cmd: 'shark simulate ddos' },
    { label: 'simulate memory-leak', cmd: 'shark simulate memory-leak' },
  ];

  return (
    <div className={`flex flex-col rounded-2xl border border-[#e7d8c9]/18 bg-[#0a111c]/80 backdrop-blur-2xl transition-all font-mono text-[#f5efe6] shadow-[0_8px_32px_rgba(0,0,0,0.55)] ${
      isCompact ? 'p-3' : 'p-4'
    }`}>
      
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-[#e7d8c9]/15">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff2a55] border border-[#ff2a55]/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#fed7aa] border border-[#fed7aa]/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-emerald-400/40" />
          </div>
          <span className="font-['Syne',sans-serif] font-bold text-xs text-white tracking-wide ml-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#e7d8c9]" />
            DOCKSHARK AGENT SHELL
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#e7d8c9]/10 text-[#eddcc8] border border-[#e7d8c9]/25 font-sans font-semibold">
            TTY-0 (eBPF)
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            id="toggle-stream-btn"
            onClick={() => setIsStreaming(!isStreaming)}
            className="flex items-center gap-1 px-2 py-1 rounded-lg border border-[#e7d8c9]/20 bg-[#0e1624] text-[#eddcc8] hover:text-white text-[10px] transition-all"
          >
            {isStreaming ? (
              <>
                <Pause className="w-3 h-3 text-sky-300" />
                <span>Pause Stream</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-emerald-400" />
                <span>Resume Stream</span>
              </>
            )}
          </button>
          <button
            id="clear-terminal-btn"
            onClick={() => setLogs([])}
            className="p-1 rounded-lg text-[#c4b5a2] hover:text-[#ff2a55] hover:bg-white/5 transition-all"
            title="Clear Buffer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal Log Output Window with Dark Blur & Calliperri Code */}
      <div className="relative h-64 overflow-y-auto bg-[#050911] rounded-xl p-3 border border-[#e7d8c9]/15 space-y-1.5 leading-relaxed selection:bg-[#ff2a55] selection:text-white text-xs">
        
        {logs.map((log) => {
          const isUser = log.source === 'USER';
          const isPredator = log.level === 'predator';
          const isErr = log.level === 'error';
          const isWarn = log.level === 'warn';

          return (
            <div key={log.id} className="flex items-start gap-2 break-all whitespace-pre-wrap font-mono">
              <span className="text-[#c4b5a2]/50 text-[10px] shrink-0 select-none">
                [{log.timestamp}]
              </span>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.2 rounded-md shrink-0 select-none ${
                  isUser
                    ? 'bg-[#182338] text-white border border-[#e7d8c9]/20'
                    : isPredator
                    ? 'bg-[#ff2a55]/20 text-[#ff2a55] border border-[#ff2a55]/40'
                    : log.source === 'eBPF'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : log.source === 'SONAR'
                    ? 'bg-[#eddcc8]/20 text-[#eddcc8] border border-[#eddcc8]/30'
                    : 'bg-[#111a2a] text-[#c4b5a2]'
                }`}
              >
                {log.source}
              </span>
              <span
                className={`${
                  isUser
                    ? 'text-white font-bold'
                    : isPredator
                    ? 'text-[#ff2a55]'
                    : isErr
                    ? 'text-[#ff2a55]'
                    : isWarn
                    ? 'text-[#fed7aa]'
                    : 'text-[#eddcc8]'
                }`}
              >
                {log.text}
              </span>
            </div>
          );
        })}

        {/* AI Thinking Animation */}
        {isThinking && (
          <div className="flex items-center gap-2 text-sky-300 animate-pulse py-1">
            <Sparkles className="w-3.5 h-3.5 text-sky-300 animate-spin" />
            <span>DockShark Sentinel analyzing container mesh with eBPF co-pilot...</span>
          </div>
        )}

        <div ref={terminalEndRef} />
      </div>

      {/* Quick Action Suggestion Chips in Calliperri Pill style */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-2 my-1 text-[11px] font-['Syne',sans-serif]">
        <span className="text-[#c4b5a2] shrink-0 select-none text-[10px]">Quick:</span>
        {sampleChips.map((chip, idx) => (
          <button
            key={idx}
            id={`chip-${idx}`}
            onClick={() => handleExecute(chip.cmd)}
            className="shrink-0 px-2.5 py-0.5 rounded-lg bg-[#0e1624] hover:bg-[#142033] text-[#eddcc8] hover:text-white border border-[#e7d8c9]/20 hover:border-[#e7d8c9]/40 transition-all cursor-pointer font-semibold shadow-sm"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Command Input Prompt with Live Terminal Prompt */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleExecute();
        }}
        className="flex items-center gap-2 bg-[#060b13] border border-[#e7d8c9]/25 rounded-xl px-3 py-2 focus-within:border-sky-400 focus-within:ring-1 focus-within:ring-sky-400/40"
      >
        <span className="text-sky-300 font-bold flex items-center select-none text-xs">
          dockshark<span className="text-[#ff2a55]">@mesh</span>:<span className="text-[#eddcc8]">~#</span>
        </span>
        <input
          id="terminal-input"
          type="text"
          value={inputCommand}
          onChange={(e) => setInputCommand(e.target.value)}
          placeholder="Execute 'shark ps', 'shark thunder', 'shark bench', or ask DockShark..."
          className="flex-1 bg-transparent text-white placeholder-[#c4b5a2]/50 focus:outline-none text-xs font-mono"
        />
        <button
          type="submit"
          id="terminal-send-btn"
          disabled={!inputCommand.trim() || isThinking}
          className="p-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/35 text-sky-200 border border-sky-400/30 disabled:opacity-30 transition-all"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
};
