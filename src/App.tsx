/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { OceanBackground } from './components/OceanBackground';
import { HeaderHUD } from './components/HeaderHUD';
import { VisualMeshTopology } from './components/VisualMeshTopology';
import { LiveTelemetryStream } from './components/LiveTelemetryStream';
import { ContainerSwarmGrid } from './components/ContainerSwarmGrid';
import { SmartAlertsBeacon } from './components/SmartAlertsBeacon';
import { TerminalAgentShell } from './components/TerminalAgentShell';
import { LiveStreamControlBar, StreamFeedChannel } from './components/LiveStreamControlBar';
import { ChaosSimulatorModal } from './components/ChaosSimulatorModal';
import { DockerComparisonModal } from './components/DockerComparisonModal';
import { ContainerInspectModal } from './components/ContainerInspectModal';
import { DesignCustomizerModal } from './components/DesignCustomizerModal';
import { DockerMigrationStudio } from './components/DockerMigrationStudio';
import { HumanIncidentDoctor } from './components/HumanIncidentDoctor';
import { INITIAL_CONTAINERS, INITIAL_ALERTS, MESH_NODES, MESH_LINKS } from './mockData';
import { ContainerItem, SmartAlert, SimulationScenario, NetworkMeshNode, DesignConfig, ThemeMode } from './types';
import { Radio, Zap, Shield, Cpu, Activity, Compass, Anchor, Terminal, Palette, FileCode, Stethoscope } from 'lucide-react';

const DEFAULT_DESIGN_CONFIG: DesignConfig = {
  theme: 'deep-marine', // Dark blur design with white and sand accents, pastel gradients, and red highlights
  density: 'spacious',
  sharkMotion: 'hydro-living',
  background: 'particles',
  accentColor: 'teal',
  showScanlines: false,
  reducedMotion: false,
};

export default function App() {
  const [containers, setContainers] = useState<ContainerItem[]>(INITIAL_CONTAINERS);
  const [alerts, setAlerts] = useState<SmartAlert[]>(INITIAL_ALERTS);
  const [nodes, setNodes] = useState<NetworkMeshNode[]>(MESH_NODES);
  
  // Design Configuration & System Overhaul
  const [designConfig, setDesignConfig] = useState<DesignConfig>(() => {
    const saved = localStorage.getItem('dockshark_design_cfg');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return DEFAULT_DESIGN_CONFIG;
  });

  const [isDesignModalOpen, setIsDesignModalOpen] = useState(false);
  const [isMigrationOpen, setIsMigrationOpen] = useState(false);
  const [isDoctorOpen, setIsDoctorOpen] = useState(false);

  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [inspectedContainer, setInspectedContainer] = useState<ContainerItem | null>(null);

  const [isSimulating, setIsSimulating] = useState(false);
  const [activeSimulationName, setActiveSimulationName] = useState('');
  const [activeScenarioId, setActiveScenarioId] = useState<string | undefined>(undefined);
  const [activeChannel, setActiveChannel] = useState<StreamFeedChannel>('master');

  // Sync design changes to localStorage and HTML dataset
  const handleUpdateDesignConfig = (newCfg: DesignConfig) => {
    setDesignConfig(newCfg);
    localStorage.setItem('dockshark_design_cfg', JSON.stringify(newCfg));
    document.documentElement.setAttribute('data-theme', newCfg.theme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', designConfig.theme);
  }, [designConfig.theme]);

  // Quick 1-click theme toggler between Human Craft (light) and Deep Marine (oceanic dark)
  const handleToggleTheme = () => {
    const nextTheme: ThemeMode = designConfig.theme === 'human-craft' ? 'deep-marine' : 'human-craft';
    handleUpdateDesignConfig({
      ...designConfig,
      theme: nextTheme,
    });
  };

  // Alive with continuous motion: subtle live fluctuation of telemetry metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setContainers((prev) =>
        prev.map((c) => {
          if (c.status === 'stopped') return c;
          const cpuDelta = (Math.random() * 3 - 1.5);
          const newCpu = Math.min(98, Math.max(4, Math.round((c.cpu + cpuDelta) * 10) / 10));
          return {
            ...c,
            cpu: newCpu,
          };
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Handler: Scale replicas
  const handleScale = (id: string, delta: number) => {
    setContainers((prev) =>
      prev.map((c) => {
        if (c.id === id || c.name === id) {
          const newReplicas = Math.max(1, c.replicas + delta);
          return {
            ...c,
            replicas: newReplicas,
            memoryMb: Math.round(c.memoryMb * (1 + delta * 0.15)),
            dockerOverheadDeltaMb: c.dockerOverheadDeltaMb + delta * 60,
          };
        }
        return c;
      })
    );
  };

  // Handler: Heal degraded micro-isolate (Predator auto-heal)
  const handleHeal = (idOrName: string) => {
    setContainers((prev) =>
      prev.map((c) => {
        if (c.id === idOrName || c.name === idOrName) {
          return {
            ...c,
            status: 'running',
            cpu: 24.5,
            memoryMb: Math.max(18, Math.round(c.memoryMb * 0.65)), // reclaim memory
            healthScore: 99,
            logs: [
              ...c.logs,
              `[PREDATOR-HEAL] Dynamic memory ballooning deployed; cold pages reclaimed`,
              `[STATUS] Micro-isolate health restored to 99%`
            ],
          };
        }
        return c;
      })
    );

    // Update node status in mesh
    setNodes((prev) =>
      prev.map((n) => (n.id === idOrName || n.label.includes(idOrName) ? { ...n, status: 'healthy', latencyMs: 0.12 } : n))
    );

    // Resolve any corresponding alerts
    setAlerts((prev) =>
      prev.map((a) => (a.service === idOrName || idOrName.includes(a.service) ? { ...a, isResolved: true } : a))
    );
  };

  // Handler: Resolve a single alert
  const handleResolveAlert = (alertId: string) => {
    const targetAlert = alerts.find((a) => a.id === alertId);
    if (targetAlert) {
      handleHeal(targetAlert.service);
    }
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, isResolved: true } : a))
    );
  };

  // Handler: Auto-resolve all alerts
  const handleAutoResolveAll = () => {
    containers.forEach((c) => {
      if (c.status === 'degraded') {
        handleHeal(c.name);
      }
    });
    setAlerts((prev) => prev.map((a) => ({ ...a, isResolved: true })));
  };

  // Handler: Toggle container status
  const handleToggleStatus = (id: string) => {
    setContainers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: c.status === 'stopped' ? 'running' : 'stopped' } : c))
    );
  };

  // Handler: Trigger Chaos Simulation
  const handleTriggerSimulation = (scenario: SimulationScenario) => {
    setIsSimulating(true);
    setActiveSimulationName(scenario.name);
    setActiveScenarioId(scenario.id);
    setIsSimulatorOpen(false);

    // Degrade targeted services based on scenario
    if (scenario.type === 'ddos') {
      setNodes((prev) =>
        prev.map((n) => (n.role === 'ingress' ? { ...n, status: 'stressed', latencyMs: 0.85 } : n))
      );
      setContainers((prev) =>
        prev.map((c) => (c.name === 'dockshark-ingress' ? { ...c, cpu: 88.4, status: 'hunting' } : c))
      );
    } else if (scenario.type === 'memory-leak') {
      setContainers((prev) =>
        prev.map((c) => (c.name === 'redis-coral' ? { ...c, status: 'degraded', memoryMb: 124 } : c))
      );
      setNodes((prev) =>
        prev.map((n) => (n.id === 'redis-coral' ? { ...n, status: 'stressed' } : n))
      );
    } else if (scenario.type === 'node-sever') {
      setContainers((prev) =>
        prev.map((c) => (c.name === 'inference-mako' ? { ...c, status: 'degraded', healthScore: 45 } : c))
      );
      setNodes((prev) =>
        prev.map((n) => (n.id === 'inference-mako' ? { ...n, status: 'stressed' } : n))
      );
    }

    // Auto-heal after duration
    setTimeout(() => {
      handleAutoResolveAll();
      setIsSimulating(false);
      setActiveScenarioId(undefined);
      setActiveSimulationName('');
    }, scenario.impactDurationSec * 1000);
  };

  const activeAlertCount = alerts.filter((a) => !a.isResolved).length;
  const isLight = designConfig.theme === 'human-craft';

  return (
    <div 
      data-theme={designConfig.theme}
      className={`relative min-h-screen flex flex-col justify-between selection:bg-[#ff2a55] selection:text-white transition-colors duration-300 font-['Syne','Plus_Jakarta_Sans',sans-serif] ${
        isLight ? 'bg-[#f8fafc] text-slate-900' : 'bg-[#070d16] text-[#f5efe6]'
      }`}
    >
      
      {/* Oceanic / Blueprint Canvas */}
      <OceanBackground 
        theme={designConfig.theme}
        backgroundStyle={designConfig.background}
        accentColor={designConfig.accentColor}
      />

      {/* Main Container HUD */}
      <div className="flex flex-col flex-1">
        
        {/* Sticky Header with Shark Live Motion Logo & Live Gauges */}
        <HeaderHUD
          onOpenSimulator={() => setIsSimulatorOpen(true)}
          onOpenComparison={() => setIsComparisonOpen(true)}
          onOpenDesign={() => setIsDesignModalOpen(true)}
          onOpenMigration={() => setIsMigrationOpen(true)}
          onOpenDoctor={() => setIsDoctorOpen(true)}
          onToggleTheme={handleToggleTheme}
          activeAlertCount={activeAlertCount}
          isSimulating={isSimulating}
          activeSimulationName={activeSimulationName}
          designConfig={designConfig}
        />

        {/* Dashboard Main Content Area - Live Stream Studio */}
        <main className={`max-w-7xl w-full mx-auto px-4 ${designConfig.density === 'compact' ? 'py-2.5 space-y-3' : 'py-3.5 space-y-4'}`}>
          
          {/* Live Stream Broadcast Bar with Multi-Channel Switcher & Real-time Ticker */}
          <LiveStreamControlBar
            activeChannel={activeChannel}
            onSelectChannel={(ch) => setActiveChannel(ch)}
            isSimulating={isSimulating}
            onTriggerSurge={() => setIsSimulatorOpen(true)}
            onAutoHealAll={handleAutoResolveAll}
            activeAlertCount={activeAlertCount}
            totalContainers={containers.length}
            designConfig={designConfig}
          />

          {/* Master Studio Channel: Unified, Clean 2-Column Live Stream (Unwanted bloated columns eliminated) */}
          {activeChannel === 'master' && (
            <div className="space-y-4">
              {/* Primary Broadcast Stage: Visual Mesh & Telemetry (Left 7) + Live Fleet & Threat Sentinel (Right 5) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                
                {/* Left Stream Cam (7 cols): Live Visual Mesh Topology + Continuous Wave Telemetry Stream */}
                <div className="lg:col-span-7 space-y-4">
                  <VisualMeshTopology
                    nodes={nodes}
                    links={MESH_LINKS}
                    containers={containers}
                    isSimulating={isSimulating}
                    onSelectContainer={(name) => {
                      const match = containers.find((c) => c.name === name || c.id === name);
                      if (match) setInspectedContainer(match);
                    }}
                    onHealNode={handleHeal}
                    theme={designConfig.theme}
                    density={designConfig.density}
                  />

                  <LiveTelemetryStream 
                    isSimulating={isSimulating} 
                    theme={designConfig.theme}
                    density={designConfig.density}
                  />
                </div>

                {/* Right Stream Cam (5 cols): Streamlined Live Fleet Matrix + Sentinel Smart Alerts */}
                <div className="lg:col-span-5 space-y-4">
                  <ContainerSwarmGrid
                    containers={containers}
                    onScale={handleScale}
                    onHeal={handleHeal}
                    onInspect={(c) => setInspectedContainer(c)}
                    onToggleStatus={handleToggleStatus}
                    theme={designConfig.theme}
                    density={designConfig.density}
                    isCompactMode={true}
                  />

                  <SmartAlertsBeacon
                    alerts={alerts}
                    onResolveAlert={handleResolveAlert}
                    onAutoResolveAll={handleAutoResolveAll}
                    theme={designConfig.theme}
                    density={designConfig.density}
                  />
                </div>

              </div>

              {/* Bottom Dock: Live Terminal Agent Shell */}
              <div>
                <TerminalAgentShell
                  containers={containers}
                  onTriggerSimulation={() => setIsSimulatorOpen(true)}
                  onScaleContainer={(name, count) => {
                    const target = containers.find((c) => c.name.includes(name));
                    if (target) handleScale(target.id, count - target.replicas);
                  }}
                  onHealContainer={handleHeal}
                  theme={designConfig.theme}
                  density={designConfig.density}
                />
              </div>
            </div>
          )}

          {/* Channel: Topology Radar Cam Focus */}
          {activeChannel === 'topology' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8">
                <VisualMeshTopology
                  nodes={nodes}
                  links={MESH_LINKS}
                  containers={containers}
                  isSimulating={isSimulating}
                  onSelectContainer={(name) => {
                    const match = containers.find((c) => c.name === name || c.id === name);
                    if (match) setInspectedContainer(match);
                  }}
                  onHealNode={handleHeal}
                  theme={designConfig.theme}
                  density={designConfig.density}
                />
              </div>
              <div className="lg:col-span-4">
                <LiveTelemetryStream 
                  isSimulating={isSimulating} 
                  theme={designConfig.theme}
                  density={designConfig.density}
                />
              </div>
            </div>
          )}

          {/* Channel: Fleet Console Cam Focus */}
          {activeChannel === 'fleet' && (
            <div>
              <ContainerSwarmGrid
                containers={containers}
                onScale={handleScale}
                onHeal={handleHeal}
                onInspect={(c) => setInspectedContainer(c)}
                onToggleStatus={handleToggleStatus}
                theme={designConfig.theme}
                density={designConfig.density}
              />
            </div>
          )}

          {/* Channel: Sentinel Alerts Cam Focus */}
          {activeChannel === 'alerts' && (
            <div className="max-w-4xl mx-auto">
              <SmartAlertsBeacon
                alerts={alerts}
                onResolveAlert={handleResolveAlert}
                onAutoResolveAll={handleAutoResolveAll}
                theme={designConfig.theme}
                density={designConfig.density}
              />
            </div>
          )}

          {/* Channel: Live Kernel Terminal Focus */}
          {activeChannel === 'terminal' && (
            <div>
              <TerminalAgentShell
                containers={containers}
                onTriggerSimulation={() => setIsSimulatorOpen(true)}
                onScaleContainer={(name, count) => {
                  const target = containers.find((c) => c.name.includes(name));
                  if (target) handleScale(target.id, count - target.replicas);
                }}
                onHealContainer={handleHeal}
                theme={designConfig.theme}
                density={designConfig.density}
              />
            </div>
          )}

        </main>

      </div>

      {/* Human Engineering Footer with Dark Blur & Sand Accents */}
      <footer className={`w-full border-t backdrop-blur-2xl px-4 py-3 text-xs font-mono mt-4 transition-colors ${
        isLight
          ? 'bg-white/95 border-slate-300 text-slate-700 shadow-sm'
          : 'bg-[#090f18]/85 border-[#e7d8c9]/18 text-[#c4b5a2]'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          
          <div className="flex items-center gap-2 font-['Syne',sans-serif]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-white tracking-wide">DOCKSHARK v2.8.4</span>
            <span className="opacity-40 text-[#eddcc8]">|</span>
            <span className="text-[#eddcc8]">Zero-Daemon Spec</span>
            <span className="opacity-40 text-[#eddcc8]">|</span>
            <span className="text-[#ff2a55] font-semibold">18.4MB RAM (-89% vs Docker)</span>
          </div>

          <div className="flex items-center gap-3 text-[11px] flex-wrap justify-center font-['Syne',sans-serif]">
            <button
              onClick={() => setIsDesignModalOpen(true)}
              className="text-[#eddcc8] hover:text-white flex items-center gap-1 font-bold transition-colors"
            >
              <Palette className="w-3 h-3 text-sky-400" />
              Design Options
            </button>
            <span className="opacity-40 text-[#eddcc8]">•</span>
            <button
              onClick={() => setIsMigrationOpen(true)}
              className="text-[#eddcc8] hover:text-white flex items-center gap-1 transition-colors"
            >
              <FileCode className="w-3 h-3 text-sky-400" />
              Compose Migration
            </button>
            <span className="opacity-40 text-[#eddcc8]">•</span>
            <button
              onClick={() => setIsDoctorOpen(true)}
              className="text-[#ff2a55] hover:underline flex items-center gap-1 font-bold transition-colors"
            >
              <Stethoscope className="w-3 h-3 text-[#ff2a55] animate-pulse" />
              Incident Doctor
            </button>
            <span className="opacity-40 text-[#eddcc8]">•</span>
            <button
              onClick={() => setIsComparisonOpen(true)}
              className="text-[#eddcc8] hover:text-white transition-colors"
            >
              Docker vs DockShark
            </button>
            <span className="opacity-40 text-[#eddcc8]">•</span>
            <button
              onClick={() => setIsSimulatorOpen(true)}
              className="text-[#ff2a55] hover:underline flex items-center gap-1 font-bold transition-colors"
            >
              <Zap className="w-3 h-3 text-[#ff2a55] animate-bounce" />
              Simulation Lab
            </button>
          </div>

        </div>
      </footer>

      {/* Design Customizer Modal */}
      <DesignCustomizerModal
        isOpen={isDesignModalOpen}
        onClose={() => setIsDesignModalOpen(false)}
        config={designConfig}
        onChange={handleUpdateDesignConfig}
      />

      {/* Docker Compose to DockShark Migration Studio */}
      <DockerMigrationStudio
        isOpen={isMigrationOpen}
        onClose={() => setIsMigrationOpen(false)}
        theme={designConfig.theme}
      />

      {/* Human Incident Doctor */}
      <HumanIncidentDoctor
        isOpen={isDoctorOpen}
        onClose={() => setIsDoctorOpen(false)}
        theme={designConfig.theme}
        onAutoFix={(service) => {
          handleHeal(service);
        }}
      />

      {/* Chaos Simulator Modal */}
      <ChaosSimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        onTriggerScenario={handleTriggerSimulation}
        activeScenarioId={activeScenarioId}
        isSimulating={isSimulating}
      />

      {/* Docker Architecture Comparison Modal */}
      <DockerComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
      />

      {/* Container Inspect Modal */}
      <ContainerInspectModal
        container={inspectedContainer}
        onClose={() => setInspectedContainer(null)}
        theme={designConfig.theme}
        onHeal={(id) => {
          handleHeal(id);
          if (inspectedContainer) {
            setInspectedContainer({ ...inspectedContainer, status: 'running', memoryMb: 42 });
          }
        }}
        onRestart={(id) => {
          handleHeal(id);
          if (inspectedContainer) {
            setInspectedContainer({ ...inspectedContainer, status: 'running' });
          }
        }}
      />

    </div>
  );
}
