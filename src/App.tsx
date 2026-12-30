import React, { useState, useEffect } from 'react';
import { IndustrialBootScreen } from './components/IndustrialBootScreen';
import { IndustrialGridBackground } from './components/IndustrialGridBackground';
import { IndustrialTopBar, INDUSTRIAL_TABS } from './components/IndustrialTopBar';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { LogicAnalyzerScope } from './components/LogicAnalyzerScope';
import { AnimatedProjectAim } from './components/AnimatedProjectAim';
import { AnimatedProjectArtifacts } from './components/AnimatedProjectArtifacts';
import { AnimatedReflectionsAttainment } from './components/AnimatedReflectionsAttainment';
import { SystemBusWorkbench } from './components/SystemBusWorkbench';
import { InteractiveArchitectureDiagram } from './components/InteractiveArchitectureDiagram';
import { InteractiveKMapDiagram } from './components/InteractiveKMapDiagram';
import { CanonicalTruthTable } from './components/CanonicalTruthTable';
import { InteractiveGatesDiagram } from './components/InteractiveGatesDiagram';
import { InteractiveEncoderDemuxDiagram } from './components/InteractiveEncoderDemuxDiagram';
import { BinaryDataWorkbench } from './components/BinaryDataWorkbench';
import { InteractiveParityDiagram } from './components/InteractiveParityDiagram';
import { RTLAndALSUWorkbench } from './components/RTLAndALSUWorkbench';
import { InteractiveRTLBusDiagram } from './components/InteractiveRTLBusDiagram';
import { InteractiveALSUDiagram } from './components/InteractiveALSUDiagram';
import { Microprocessor8085Workbench } from './components/Microprocessor8085Workbench';
import { Interactive8085TraceDiagram } from './components/Interactive8085TraceDiagram';
import { AssemblyPlayground8085 } from './components/AssemblyPlayground8085';
import { IntegratedMiniComputerWorkbench } from './components/IntegratedMiniComputerWorkbench';
import { InteractiveMiniComputerDiagram } from './components/InteractiveMiniComputerDiagram';
import { soundFX } from './utils/audioFX';
import {
  Terminal,
  Award,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function App(): React.JSX.Element {
  const [isBooting, setIsBooting] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isScopeOpen, setIsScopeOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [diagramViewMode, setDiagramViewMode] = useState<'interactive' | 'static'>('interactive');
  const [clockSpeed, setClockSpeed] = useState<string>('3.072 MHz');
  const [globalCycleCount, setGlobalCycleCount] = useState<number>(1280);
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(true);

  // Canonical Truth Table state for Task 2
  const [activeA, setActiveA] = useState<number>(0);
  const [activeB, setActiveB] = useState<number>(0);
  const [activeC, setActiveC] = useState<number>(1);

  // Theme Management (Light Industrial Paper default vs Dark Carbon)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('nexus_industrial_theme');
      return saved !== null ? saved === 'dark' : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      try {
        localStorage.setItem('nexus_industrial_theme', 'dark');
      } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      try {
        localStorage.setItem('nexus_industrial_theme', 'light');
      } catch {}
    }
  }, [isDarkMode]);

  // Sync soundFX
  useEffect(() => {
    soundFX.enabled = isSoundEnabled;
  }, [isSoundEnabled]);

  const handleManualClockTick = () => {
    setGlobalCycleCount((c) => c + 1);
  };

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }
      if (isBooting) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'l' || e.key === 'F4') {
        e.preventDefault();
        if (isSoundEnabled) soundFX.playClick();
        setIsScopeOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        if (isSoundEnabled) soundFX.playClick();
        setIsBooting(true);
      } else if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        if (isSoundEnabled) soundFX.playClick(400);
        setGlobalCycleCount(0);
      } else if (e.key === ' ') {
        e.preventDefault();
        if (isSoundEnabled) soundFX.playClockPulse();
        handleManualClockTick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSoundEnabled, isBooting]);

  const currentTabObj = INDUSTRIAL_TABS.find((t) => t.id === activeTab) || INDUSTRIAL_TABS[0];

  return (
    <div className={`min-h-screen relative flex flex-col font-sans transition-colors ${
      isDarkMode ? 'dark bg-[#0c0d10] text-[#e5e7eb]' : 'light bg-[#f5f3ec] text-[#111317]'
    }`}>
      {/* ─────────────────────────────────────────────────────────────
          1. INDUSTRIAL TECHNICAL DRAFTING GRID BACKGROUND
      ───────────────────────────────────────────────────────────── */}
      <IndustrialGridBackground opacity={isDarkMode ? 0.35 : 0.22} isDarkMode={isDarkMode} />

      {/* ─────────────────────────────────────────────────────────────
          2. HARDWARE INITIALIZATION POST OVERLAY
      ───────────────────────────────────────────────────────────── */}
      {isBooting && (
        <IndustrialBootScreen
          onComplete={() => setIsBooting(false)}
          isSoundEnabled={isSoundEnabled}
          isDarkMode={isDarkMode}
        />
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. MASTER INDUSTRIAL TOP BAR (INSTRUMENT CONSOLE + REEL)
      ───────────────────────────────────────────────────────────── */}
      <IndustrialTopBar
        activeTab={activeTab}
        onSelectTab={(tabId) => setActiveTab(tabId)}
        isDarkMode={isDarkMode}
        onToggleTheme={() => {
          if (isSoundEnabled) soundFX.playClick(900);
          setIsDarkMode(!isDarkMode);
        }}
        isSoundEnabled={isSoundEnabled}
        onToggleSound={() => setIsSoundEnabled(!isSoundEnabled)}
        onOpenCommandPalette={() => {
          if (isSoundEnabled) soundFX.playClick(800);
          setIsCommandPaletteOpen(true);
        }}
        onOpenScope={() => {
          if (isSoundEnabled) soundFX.playClick(750);
          setIsScopeOpen(true);
        }}
        clockSpeed={clockSpeed}
        onChangeClockSpeed={(speed) => setClockSpeed(speed)}
        onManualClockTick={handleManualClockTick}
        globalCycleCount={globalCycleCount}
        studentName="HARSH"
      />

      {/* ─────────────────────────────────────────────────────────────
          4. MAIN EXPANSIVE WORKSPACE (NO SIDEBAR - FULL HORIZONTAL)
      ───────────────────────────────────────────────────────────── */}
      <main className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 relative z-10">
        {/* Module Status Header & Context Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-paper-400 dark:border-carbon-800">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-tangerine-500 text-white font-mono font-bold text-xs shadow-tactile">
              [{currentTabObj.code}]
            </span>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                <span>STAGE CONSOLE</span>
                <ChevronRight className="w-3 h-3 text-tangerine-500" />
                <span className="text-tangerine-600 dark:text-tangerine-400">{currentTabObj.category}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-display font-extrabold text-carbon-950 dark:text-white tracking-tight">
                {currentTabObj.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {['task1', 'task11', 'task12'].includes(activeTab) && (
              <div className="flex items-center p-0.5 rounded-lg bg-paper-200 dark:bg-carbon-900 border border-paper-400 dark:border-carbon-750 font-mono text-xs">
                <button
                  onClick={() => {
                    if (isSoundEnabled) soundFX.playClick(850);
                    setDiagramViewMode('interactive');
                  }}
                  className={`px-3 py-1 rounded font-bold transition-all ${
                    diagramViewMode === 'interactive'
                      ? 'bg-tangerine-500 text-white shadow-tactile'
                      : 'text-slate-600 hover:text-black dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  Interactive
                </button>
                <button
                  onClick={() => {
                    if (isSoundEnabled) soundFX.playClick(750);
                    setDiagramViewMode('static');
                  }}
                  className={`px-3 py-1 rounded font-bold transition-all ${
                    diagramViewMode === 'static'
                      ? 'bg-carbon-750 text-white shadow-tactile'
                      : 'text-slate-600 hover:text-black dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  Schematic
                </button>
              </div>
            )}

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-paper-200 dark:bg-carbon-850 border border-paper-300 dark:border-carbon-700 font-mono text-xs text-tangerine-700 dark:text-acid-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>12/12 HARDWARE VERIFIED</span>
            </div>
          </div>
        </div>

        {/* Viewport Dynamic Content */}
        <div className="animate-in fade-in duration-200">
          {/* ─────────────────────────────────────────────────────────
              TAB: OVERVIEW
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Industrial Hero Banner */}
              <div className="console-panel p-6 sm:p-8 relative overflow-hidden">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
                  <div className="space-y-3 max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-tangerine-500/15 border border-tangerine-500/40 text-tangerine-600 dark:text-tangerine-400 font-mono text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>COURSE 25ESCS04 &bull; COMPUTER ORGANIZATION & ARCHITECTURE</span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-carbon-950 dark:text-white">
                      Mini Computer System <span className="text-tangerine-500">Hardware Console</span>
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                      A complete, tactile engineering suite designed for experiential learning:
                      spanning functional units, 3-bus tri-state isolation, 4-variable K-Map minimization,
                      universal NAND/NOR logic gating, priority encoders, 2's complement fixed-point binary codes,
                      parity error checking, common bus register transfers, a 16-function 4-bit ALSU, 8085 machine cycles,
                      and an operational stored-program mini computer virtual machine.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
                      <span className="text-slate-500 dark:text-slate-400">STUDENT LEAD:</span>
                      <strong className="px-2.5 py-1 rounded bg-paper-200 dark:bg-carbon-800 text-carbon-950 dark:text-acid-400 border border-paper-400 dark:border-carbon-700 font-bold">
                        HARSH (USN: 25BTRBT018)
                      </strong>
                      <span className="text-slate-400 dark:text-slate-500">|</span>
                      <span className="text-slate-500 dark:text-slate-400">STATUS:</span>
                      <span className="text-tangerine-600 dark:text-tangerine-400 font-bold">ACTIVE SIMULATION</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
                    <button
                      onClick={() => {
                        if (isSoundEnabled) soundFX.playClick(900);
                        setActiveTab('task12');
                      }}
                      className="btn-tactile btn-tactile-orange px-6 py-3 text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Terminal className="w-4 h-4" />
                      <span>LAUNCH MINI COMPUTER</span>
                    </button>

                    <button
                      onClick={() => {
                        if (isSoundEnabled) soundFX.playClick(750);
                        setActiveTab('reflections');
                      }}
                      className="btn-tactile px-6 py-3 text-xs bg-paper-200 dark:bg-carbon-800 text-carbon-900 dark:text-slate-200 border-paper-400 dark:border-carbon-700 hover:text-black dark:hover:text-white flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-tangerine-500" />
                      <span>ATTAINMENT & REPORT</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Aim & Syllabus Mapping */}
              <AnimatedProjectAim />

              {/* Project Deliverables & Artifacts */}
              <AnimatedProjectArtifacts />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: TASK 1 (SYSTEM BUS)
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'task1' && (
            <div className="space-y-6">
              <div className="console-panel p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-paper-300 dark:border-carbon-750">
                  <h3 className="font-display font-bold text-carbon-950 dark:text-white text-base">
                    Three-Bus Interconnection Architecture (Address, Data, Control)
                  </h3>
                </div>

                {diagramViewMode === 'interactive' ? (
                  <InteractiveArchitectureDiagram />
                ) : (
                  <img
                    src="./figures/fig1_computer_functional_units.png"
                    alt="Functional Units"
                    className="rounded-xl border border-carbon-750 w-full"
                  />
                )}
              </div>

              <SystemBusWorkbench onOpenScope={() => setIsScopeOpen(true)} />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: TASKS 2 & 3 (K-MAP & UNIVERSAL GATES)
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'task23' && (
            <div className="space-y-6">
              <InteractiveKMapDiagram isDarkMode={isDarkMode} />
              <CanonicalTruthTable
                activeA={activeA}
                activeB={activeB}
                activeC={activeC}
                onSelectRow={(a, b, c) => {
                  setActiveA(a);
                  setActiveB(b);
                  setActiveC(c);
                }}
              />
              <InteractiveGatesDiagram
                propA={activeA}
                propB={activeB}
                propC={activeC}
                onToggleA={() => setActiveA((v) => (v === 1 ? 0 : 1))}
                onToggleB={() => setActiveB((v) => (v === 1 ? 0 : 1))}
                onToggleC={() => setActiveC((v) => (v === 1 ? 0 : 1))}
              />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: TASK 4 (ENCODER & DEMUX)
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'task4' && (
            <div className="space-y-6">
              <InteractiveEncoderDemuxDiagram />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: TASKS 5 & 6 (DATA & PARITY)
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'task56' && (
            <div className="space-y-6">
              <BinaryDataWorkbench />
              <InteractiveParityDiagram />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: TASKS 7-10 (RTL, MICRO-OPS & 4-BIT ALSU)
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'task710' && (
            <div className="space-y-6">
              <InteractiveRTLBusDiagram />
              <InteractiveALSUDiagram />
              <RTLAndALSUWorkbench />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: TASK 11 (8085 CPU & TIMING)
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'task11' && (
            <div className="space-y-6">
              {diagramViewMode === 'interactive' ? (
                <Interactive8085TraceDiagram />
              ) : (
                <img
                  src="./figures/fig8_8085_architecture_trace.png"
                  alt="8085 Architecture Trace"
                  className="rounded-xl border border-carbon-750 w-full"
                />
              )}
              <Microprocessor8085Workbench />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: 8085 ASSEMBLY STUDIO IDE
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'assembly' && (
            <div className="space-y-6">
              <AssemblyPlayground8085 />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: TASK 12 (MINI COMPUTER VM)
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'task12' && (
            <div className="space-y-6">
              {diagramViewMode === 'interactive' ? (
                <InteractiveMiniComputerDiagram />
              ) : (
                <img
                  src="./figures/fig9_integrated_mini_computer.png"
                  alt="Integrated Mini Computer Architecture"
                  className="rounded-xl border border-carbon-750 w-full"
                />
              )}
              <IntegratedMiniComputerWorkbench />
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────
              TAB: REFLECTIONS & LAB ATTAINMENT
          ───────────────────────────────────────────────────────── */}
          {activeTab === 'reflections' && (
            <div className="space-y-6">
              <AnimatedReflectionsAttainment
                onNavigateTab={(tabId) => {
                  if (isSoundEnabled) soundFX.playClick(750);
                  setActiveTab(tabId);
                }}
              />
            </div>
          )}
        </div>
      </main>

      {/* ─────────────────────────────────────────────────────────────
          5. MODALS & POPUP OVERLAYS
      ───────────────────────────────────────────────────────────── */}
      {/* Logic Analyzer Oscilloscope Modal */}
      <LogicAnalyzerScope
        isOpen={isScopeOpen}
        onClose={() => setIsScopeOpen(false)}
        isDarkMode={isDarkMode}
      />

      {/* Command Palette Modal (Ctrl+K) */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={(tabId) => setActiveTab(tabId)}
        onToggleScope={() => setIsScopeOpen((prev) => !prev)}
        onReset={() => {
          setGlobalCycleCount(0);
          soundFX.playClick(400);
        }}
        onStepClock={handleManualClockTick}
        onReplayBoot={() => setIsBooting(true)}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}
