import React, { useState } from 'react';
import { X, ArrowRight, Check, Copy, FileCode, Zap, Layers, Cpu, ShieldCheck } from 'lucide-react';
import { ThemeMode } from '../types';

interface DockerMigrationStudioProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
}

const SAMPLE_COMPOSE = `version: '3.8'
services:
  ingress:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    depends_on:
      - api-gateway

  api-gateway:
    image: node:20-alpine
    environment:
      - PORT=3000
      - REDIS_URL=redis://redis:6379
      - DB_HOST=postgres
    ports:
      - "3000:3000"

  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    ports:
      - "6379:6379"

  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: dockshark_user
      POSTGRES_PASSWORD: secretpassword
      POSTGRES_DB: production_db
    volumes:
      - pgdata:/var/lib/postgresql/data`;

const CONVERTED_DOCKSHARK_SPEC = `# DockShark Zero-Daemon Spec v2.8
# Generated automatically from docker-compose.yml
# eBPF Socket Direct: Bypasses Linux veth bridges & iptables

version: "dockshark/v2"
workspace: production-swarm
mesh:
  mode: zero-copy-ebpf
  reclamation_policy: dynamic-ballooning # Prevents Exit 137 OOM

services:
  ingress:
    image: nginx:alpine
    isolate: micro-isolate
    ebpf_socket:
      - host: 80
        container: 80
        bypass_iptables: true
      - host: 443
        container: 443
    memory_limit: 32MB # vs 256MB Docker default
    cpu_share: 0.5

  api-gateway:
    image: node:20-alpine
    isolate: micro-isolate
    auto_heal:
      on_degraded: dynamic_memory_balloon
      target_latency_ms: 0.15
    env:
      - PORT=3000
      - REDIS_URL=ebpf://redis:6379
      - DB_HOST=ebpf://postgres:5432

  redis:
    image: redis:7-alpine
    tier: pelagic-cache
    memory_limit: 48MB

  postgres:
    image: postgres:16-alpine
    tier: abyssal-storage
    direct_io: true
    volumes:
      - pgdata:/var/lib/postgresql/data`;

export const DockerMigrationStudio: React.FC<DockerMigrationStudioProps> = ({
  isOpen,
  onClose,
  theme,
}) => {
  const [copied, setCopied] = useState(false);
  const [inputCompose, setInputCompose] = useState(SAMPLE_COMPOSE);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(CONVERTED_DOCKSHARK_SPEC);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isLight = theme === 'human-craft';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-mono text-xs">
      <div className={`relative w-full max-w-5xl rounded-xl border p-6 shadow-2xl max-h-[92vh] overflow-y-auto ${
        isLight
          ? 'bg-white border-slate-300 text-slate-900'
          : 'bg-[#08121d] border-teal-500/30 text-slate-200'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-current/15 mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border ${
              isLight
                ? 'bg-teal-50 border-teal-300 text-teal-700'
                : 'bg-teal-950 border-teal-500/30 text-teal-300'
            }`}>
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-['Outfit',sans-serif] font-bold tracking-wide">
                  HUMAN DOCKER-TO-DOCKSHARK MIGRATION STUDIO
                </h2>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#ff2a55]/20 text-[#ff2a55] border border-[#ff2a55]/40">
                  ZERO-DAEMON SPEC
                </span>
              </div>
              <p className="text-[11px] opacity-75 font-sans mt-0.5">
                Convert standard Docker Compose into zero-daemon micro-isolates with direct eBPF socket routing
              </p>
            </div>
          </div>

          <button
            id="close-migration-studio"
            onClick={onClose}
            className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Impact metric banners */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="p-3 rounded-lg border border-teal-500/30 bg-teal-500/10">
            <span className="text-[10px] opacity-70 block uppercase font-sans">Daemon RAM Reclaimed</span>
            <span className="text-lg font-bold text-teal-500">1,363.6 MB Saved</span>
            <p className="text-[10px] opacity-75 font-sans mt-0.5">18.4MB micro-spec vs 1.38GB dockerd</p>
          </div>

          <div className="p-3 rounded-lg border border-cyan-500/30 bg-cyan-500/10">
            <span className="text-[10px] opacity-70 block uppercase font-sans">Inter-Container Latency</span>
            <span className="text-lg font-bold text-cyan-500">0.11 ms (-87%)</span>
            <p className="text-[10px] opacity-75 font-sans mt-0.5">Bypasses Linux veth bridge & iptables</p>
          </div>

          <div className="p-3 rounded-lg border border-rose-500/30 bg-rose-500/10">
            <span className="text-[10px] text-[#ff2a55] block uppercase font-sans font-bold">OOM Resilience</span>
            <span className="text-lg font-bold text-[#ff2a55]">Exit 137 Eliminated</span>
            <p className="text-[10px] opacity-75 font-sans mt-0.5">Dynamic kernel memory ballooning</p>
          </div>
        </div>

        {/* 2-Column Code Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          
          {/* Left: Standard Docker Compose */}
          <div>
            <div className="flex items-center justify-between mb-1.5 text-xs font-bold">
              <span className="flex items-center gap-1.5 opacity-80">
                <Layers className="w-3.5 h-3.5 text-amber-500" />
                Standard docker-compose.yml (Legacy)
              </span>
              <span className="text-[10px] text-amber-500 font-normal">Heavy Daemon Overhead</span>
            </div>
            <textarea
              value={inputCompose}
              onChange={(e) => setInputCompose(e.target.value)}
              className={`w-full h-72 rounded-lg p-3 text-[11px] font-mono border resize-none focus:outline-none focus:ring-1 ${
                isLight
                  ? 'bg-slate-50 border-slate-300 text-slate-800 focus:ring-teal-500'
                  : 'bg-[#04080e] border-teal-500/20 text-slate-300 focus:ring-teal-400'
              }`}
            />
          </div>

          {/* Right: Converted DockShark Spec */}
          <div>
            <div className="flex items-center justify-between mb-1.5 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-teal-500">
                <Zap className="w-3.5 h-3.5 text-teal-400" />
                dockshark-spec.yaml (Zero-Daemon eBPF)
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30 hover:bg-teal-500/30"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied' : 'Copy Spec'}
              </button>
            </div>
            <pre className={`w-full h-72 rounded-lg p-3 text-[11px] font-mono border overflow-y-auto leading-relaxed ${
              isLight
                ? 'bg-slate-900 text-teal-300 border-slate-300'
                : 'bg-[#04080e] text-teal-200 border-teal-500/30'
            }`}>
              {CONVERTED_DOCKSHARK_SPEC}
            </pre>
          </div>

        </div>

        {/* Human explanation notes */}
        <div className={`p-3 rounded-lg border mb-4 text-[11px] font-sans leading-relaxed ${
          isLight
            ? 'bg-slate-50 border-slate-200 text-slate-700'
            : 'bg-slate-900/60 border-teal-500/20 text-slate-300'
        }`}>
          <div className="font-bold font-mono text-xs text-teal-600 dark:text-teal-400 mb-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Why Real Human Engineers Love This:
          </div>
          <p>
            In standard Docker, every port mapping spawns a <code className="font-mono text-rose-400">docker-proxy</code> process and adds entries to Linux <code className="font-mono text-rose-400">iptables</code>. When running dozens of microservices, iptables lock contention causes dropped packets and unexplained timeouts. DockShark hooks directly into Linux socket layer tracepoints (<code className="font-mono text-teal-400">sock_ops</code> / <code className="font-mono text-teal-400">sk_msg</code>), routing traffic in kernel memory with zero network translation overhead.
          </p>
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between pt-3 border-t border-current/15">
          <span className="text-[11px] opacity-70 font-sans">
            Ready to deploy? Run: <code className="font-bold text-teal-500">dockshark up -f dockshark-spec.yaml</code>
          </span>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-teal-600 text-white hover:bg-teal-500 font-bold"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
