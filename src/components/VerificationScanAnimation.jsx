import React, { useEffect, useState } from 'react';
import { ScanLine, Search, ShieldCheck, CheckCircle2, FileSearch, Sparkles } from 'lucide-react';

const SCAN_STAGES = [
  {
    id: 'scan',
    title: 'Scanning Document & Extracting Signals',
    detail: 'Parsing structure, metadata headers, and claim boundaries...',
    icon: ScanLine,
  },
  {
    id: 'search',
    title: 'Searching Primary Registries',
    detail: 'Querying official fact-check archives & verified sources...',
    icon: Search,
  },
  {
    id: 'verify',
    title: 'Verifying Details & Provenance',
    detail: 'Cross-referencing citations, timestamps, and media integrity...',
    icon: FileSearch,
  },
  {
    id: 'score',
    title: 'Computing Authenticity Score',
    detail: 'Aggregating multi-detector consensus & confidence signals...',
    icon: ShieldCheck,
  },
];

export const VerificationScanAnimation = ({ mode = 'text', compact = false }) => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    setActiveStage(0);
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev < SCAN_STAGES.length - 1 ? prev + 1 : prev));
    }, 1100);
    return () => clearInterval(interval);
  }, [mode]);

  const CurrentIcon = SCAN_STAGES[activeStage].icon;

  return (
    <div
      className={`rounded-2xl border border-[#007AFF]/25 bg-gradient-to-br from-[#007AFF]/[0.06] via-transparent to-emerald-500/[0.05] dark:from-[#007AFF]/15 dark:to-emerald-500/10 ${
        compact ? 'p-4 sm:p-5 space-y-4' : 'p-5 sm:p-6 space-y-5'
      } relative overflow-hidden`}
    >
      {/* Subtle sweeping background shimmer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#007AFF]/10 to-transparent animate-shimmer-slide" />
      </div>

      {/* Top Radar & Status Header */}
      <div className="relative flex items-center gap-4">
        <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
          {/* Expanding pulse rings */}
          <span className="absolute inset-0 rounded-full border-2 border-[#007AFF]/40 animate-pulse-ring" />
          <span
            className="absolute inset-0 rounded-full border-2 border-[#007AFF]/30 animate-pulse-ring"
            style={{ animationDelay: '0.7s' }}
          />
          {/* Rotating dashed scanner ring */}
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#007AFF]/60 animate-spin flex items-center justify-center" style={{ animationDuration: '6s' }} />
          {/* Center icon */}
          <div className="absolute w-9 h-9 rounded-full bg-[#007AFF] text-white flex items-center justify-center shadow-md shadow-blue-500/30">
            <CurrentIcon className="w-4 h-4 animate-pulse" />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#007AFF]/15 text-[#007AFF] dark:text-[#69A9FF] font-typewriter">
              <Sparkles className="w-3 h-3 animate-pulse" />
              Live {mode.toUpperCase()} Scan
            </span>
            <span className="text-[11px] font-typewriter text-[#8E8E93]">
              Step {activeStage + 1}/{SCAN_STAGES.length}
            </span>
          </div>
          <h4 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mt-1 truncate">
            {SCAN_STAGES[activeStage].title}
          </h4>
          <p className="text-xs text-[#6E6E73] dark:text-[#A5A5AD] truncate">
            {SCAN_STAGES[activeStage].detail}
          </p>
        </div>
      </div>

      {/* Multi-Stage Pipeline Steps */}
      <div className={`relative grid ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'} gap-2`}>
        {SCAN_STAGES.map((stage, idx) => {
          const StageIcon = stage.icon;
          const isDone = idx < activeStage;
          const isActive = idx === activeStage;

          return (
            <div
              key={stage.id}
              className={`relative overflow-hidden flex items-center gap-3 px-3 py-2.5 rounded-xl border text-xs transition-all duration-300 ${
                isDone
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300'
                  : isActive
                  ? 'bg-white dark:bg-[#1C1F26] border-[#007AFF]/40 text-[#1D1D1F] dark:text-[#F5F5F7] shadow-sm'
                  : 'bg-black/[0.03] dark:bg-white/[0.03] border-transparent text-[#8E8E93] opacity-60'
              }`}
            >
              {isActive && (
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-0.5 bg-[#007AFF]/20 overflow-hidden">
                  <div className="w-1/2 h-full bg-[#007AFF] animate-shimmer-slide" />
                </div>
              )}

              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : isActive ? (
                  <StageIcon className="w-4 h-4 text-[#007AFF] animate-pulse" />
                ) : (
                  <StageIcon className="w-4 h-4 opacity-50" />
                )}
              </div>

              <span className="font-semibold truncate flex-1">{stage.title}</span>

              <span className="text-[10px] font-typewriter uppercase shrink-0">
                {isDone ? 'Done' : isActive ? 'Active' : 'Queued'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

