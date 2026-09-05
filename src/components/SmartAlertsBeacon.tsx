import React from 'react';
import { SmartAlert, ThemeMode, LayoutDensity } from '../types';
import { ShieldAlert, Zap, CheckCircle2, AlertTriangle, Info, Sparkles } from 'lucide-react';

interface SmartAlertsBeaconProps {
  alerts: SmartAlert[];
  onResolveAlert: (id: string) => void;
  onAutoResolveAll: () => void;
  theme?: ThemeMode;
  density?: LayoutDensity;
}

export const SmartAlertsBeacon: React.FC<SmartAlertsBeaconProps> = ({
  alerts,
  onResolveAlert,
  onAutoResolveAll,
  density = 'spacious',
}) => {
  const unresolved = alerts.filter((a) => !a.isResolved);
  const criticalCount = unresolved.filter((a) => a.severity === 'critical').length;
  const isCompact = density === 'compact';

  return (
    <div className={`flex flex-col rounded-2xl border border-[#e7d8c9]/18 bg-[#0a111c]/80 backdrop-blur-2xl transition-all font-['Syne','Plus_Jakarta_Sans',sans-serif] text-[#f5efe6] shadow-[0_8px_32px_rgba(0,0,0,0.55)] ${
      isCompact ? 'p-3' : 'p-4'
    }`}>
      
      {/* Header bar with predator red highlight badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-[#e7d8c9]/15">
        <div className="flex items-center gap-2.5">
          <div className="relative p-1.5 rounded-xl border border-[#ff2a55]/40 bg-[#ff2a55]/15 text-[#ff2a55] shadow-sm">
            <ShieldAlert className="w-4 h-4 text-[#ff2a55] animate-predator" />
            {criticalCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#ff2a55] animate-ping" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-['Syne',sans-serif] font-bold tracking-wide text-white">
                PREDATOR SENTINEL ALERTS
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#ff2a55]/20 text-[#ff2a55] border border-[#ff2a55]/40 animate-pulse">
                {unresolved.length} ACTIVE THREATS
              </span>
            </div>
            <p className="text-[11px] text-[#c4b5a2] font-sans">
              Autonomous eBPF telemetry tripwires with instant zero-downtime remediation
            </p>
          </div>
        </div>

        {/* Quick auto-resolve all action */}
        {unresolved.length > 0 && (
          <button
            id="resolve-all-alerts-btn"
            onClick={onAutoResolveAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-['Syne',sans-serif] font-bold transition-all border border-sky-400/40 bg-gradient-to-r from-sky-400/20 via-teal-400/20 to-[#eddcc8]/20 text-white hover:border-white/50 hover:bg-sky-400/30 shadow-[0_0_16px_rgba(56,189,248,0.25)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-300 animate-pulse" />
            Autonomous Auto-Heal All
          </button>
        )}
      </div>

      {/* Alert Cards Stack */}
      <div className={isCompact ? 'space-y-2' : 'space-y-2.5'}>
        {alerts.map((alert) => {
          const isCrit = alert.severity === 'critical';
          const isWarn = alert.severity === 'warning';

          return (
            <div
              key={alert.id}
              id={`alert-card-${alert.id}`}
              className={`relative overflow-hidden rounded-xl p-3 border backdrop-blur-xl transition-all duration-200 ${
                alert.isResolved
                  ? 'bg-[#0a101a]/40 border-[#e7d8c9]/10 opacity-50'
                  : isCrit
                  ? 'bg-[#220d16]/85 border-[#ff2a55] shadow-[0_0_20px_rgba(255,42,85,0.25)]'
                  : isWarn
                  ? 'bg-[#1e1710]/80 border-[#fed7aa]/40'
                  : 'bg-[#0d1522]/75 border-[#e7d8c9]/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                
                {/* Left side info */}
                <div className="flex items-start gap-2.5">
                  <div className={`p-1.5 rounded-lg border mt-0.5 ${
                    alert.isResolved
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : isCrit
                      ? 'bg-[#ff2a55]/20 border-[#ff2a55]/50 text-[#ff2a55]'
                      : 'bg-[#fed7aa]/15 border-[#fed7aa]/30 text-[#fed7aa]'
                  }`}>
                    {alert.isResolved ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isCrit ? (
                      <ShieldAlert className="w-4 h-4 text-[#ff2a55] animate-bounce" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-[#fed7aa]" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-['Syne',sans-serif] font-bold text-xs text-white">
                        {alert.title}
                      </span>
                      <span className="px-1.5 py-0.2 rounded-full text-[9px] font-mono border border-[#e7d8c9]/20 bg-[#e7d8c9]/10 text-[#eddcc8]">
                        {alert.targetContainer}
                      </span>
                      <span className="text-[10px] text-[#c4b5a2] font-mono">
                        {alert.timestamp}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#c4b5a2] mt-0.5 font-sans">
                      {alert.message}
                    </p>

                    {/* Auto-remediation recommendation preview */}
                    <div className="mt-1.5 flex items-center gap-1 text-[10px] font-mono text-[#eddcc8]">
                      <span className="text-sky-300 font-bold">Tripwire:</span>
                      <span>{alert.metricTrigger}</span>
                      <span className="text-[#c4b5a2]">•</span>
                      <span className="text-emerald-300">Prescription: {alert.autoRemediation}</span>
                    </div>
                  </div>
                </div>

                {/* Right side: Resolve Action */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  {alert.isResolved ? (
                    <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Remediated
                    </span>
                  ) : (
                    <button
                      id={`resolve-alert-${alert.id}`}
                      onClick={() => onResolveAlert(alert.id)}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-['Syne',sans-serif] font-bold transition-all ${
                        isCrit
                          ? 'bg-[#ff2a55]/25 hover:bg-[#ff2a55]/40 text-[#ff2a55] border border-[#ff2a55] shadow-[0_0_10px_rgba(255,42,85,0.3)]'
                          : 'bg-[#e7d8c9]/15 hover:bg-[#e7d8c9]/25 text-[#eddcc8] border border-[#e7d8c9]/30'
                      }`}
                    >
                      <Zap className="w-3 h-3 text-sky-300 animate-pulse" />
                      Auto-Remediate
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
