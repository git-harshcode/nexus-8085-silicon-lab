import React, { useState, useEffect } from 'react';
import { soundFX } from '../utils/audioFX';
import {
  Activity,
  Command,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Zap,
  Sliders,
  Cpu,
  Server,
  Layers,
  Shield,
  Code2,
  Terminal,
  Award,
  Compass,
  Binary
} from 'lucide-react';

export interface TaskTab {
  id: string;
  code: string;
  label: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const INDUSTRIAL_TABS: TaskTab[] = [
  { id: 'overview', code: '00', label: 'SYSTEM BLUEPRINT', category: 'ARCHITECTURE', icon: Compass },
  { id: 'task1', code: '01', label: 'SYSTEM BUS', category: 'BUS MATRIX', icon: Server },
  { id: 'task23', code: '02-03', label: 'K-MAP & GATES', category: 'LOGIC GATES', icon: Binary },
  { id: 'task4', code: '04', label: 'ENCODER & DEMUX', category: 'MSI ROUTING', icon: Layers },
  { id: 'task56', code: '05-06', label: 'DATA & PARITY', category: 'INTEGRITY', icon: Shield },
  { id: 'task710', code: '07-10', label: 'RTL & 4-BIT ALSU', category: 'ALU ENGINE', icon: Sliders },
  { id: 'task11', code: '11', label: '8085 CPU TRACE', category: 'PROCESSOR', icon: Cpu },
  { id: 'assembly', code: 'IDE', label: '8085 ASSEMBLY', category: 'PROGRAMMING', icon: Code2 },
  { id: 'task12', code: '12', label: 'MINI COMPUTER VM', category: 'SYSTEM EXEC', icon: Terminal },
  { id: 'reflections', code: 'REP', label: 'LAB DOSSIER', category: 'ATTAINMENT', icon: Award }
];

interface IndustrialTopBarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommandPalette: () => void;
  onOpenScope: () => void;
  clockSpeed: string;
  onChangeClockSpeed: (speed: string) => void;
  onManualClockTick: () => void;
  globalCycleCount?: number;
  studentName?: string;
}

export const IndustrialTopBar: React.FC<IndustrialTopBarProps> = ({
  activeTab,
  onSelectTab,
  isDarkMode,
  onToggleTheme,
  isSoundEnabled,
  onToggleSound,
  onOpenCommandPalette,
  onOpenScope,
  clockSpeed,
  onChangeClockSpeed,
  onManualClockTick,
  globalCycleCount = 1280,
  studentName = 'HARSH'
}) => {
  const [voltage, setVoltage] = useState<number>(5.01);
  const [temp, setTemp] = useState<number>(37.8);
  const [isPressingClock, setIsPressingClock] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVoltage(5.0 + (Math.random() * 0.04 - 0.02));
      setTemp(37.5 + (Math.random() * 0.6 - 0.3));
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handlePulse = () => {
    setIsPressingClock(true);
    if (isSoundEnabled) soundFX.playClockPulse();
    onManualClockTick();
    setTimeout(() => setIsPressingClock(false), 120);
  };

  return (
    <header className={`sticky top-0 z-40 border-b-2 transition-colors select-none ${
      isDarkMode
        ? 'bg-[#101116] border-[#222430] text-[#e5e7eb]'
        : 'bg-[#faf9f5] border-[#dcd7c7] text-[#111317] shadow-sm'
    }`}>
      {/* ─────────────────────────────────────────────────────────────
          TIER 1: MASTER HARDWARE CONTROL SWITCHBOARD
      ───────────────────────────────────────────────────────────── */}
      <div className={`px-4 lg:px-6 py-2 border-b flex flex-wrap items-center justify-between gap-4 ${
        isDarkMode ? 'border-[#1c1e27] bg-[#0c0d12]' : 'border-[#e4dfce] bg-[#f2efe6]'
      }`}>
        {/* Brand & Student Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-tangerine-500 text-white font-display font-extrabold text-xs tracking-wider shadow-tactile">
            <span>NEXUS</span>
            <span className="opacity-80">//</span>
            <span>8085</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="hidden sm:inline-block text-slate-500 font-bold">STATION:</span>
            <span className={`px-2 py-0.5 rounded font-bold flex items-center gap-1.5 border ${
              isDarkMode
                ? 'bg-carbon-800 text-acid-500 border-carbon-700'
                : 'bg-paper-200 text-carbon-950 border-paper-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full animate-ping ${isDarkMode ? 'bg-acid-500' : 'bg-tangerine-500'}`} />
              <span>ENG: {studentName}</span>
            </span>
          </div>

          <div className={`hidden xl:flex items-center gap-2 text-[10px] font-mono ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            <span>VCC: <strong className={isDarkMode ? 'text-tangerine-400 font-bold' : 'text-tangerine-600 font-bold'}>{voltage.toFixed(2)}V</strong></span>
            <span>|</span>
            <span>TEMP: <strong className={isDarkMode ? 'text-acid-400 font-bold' : 'text-klein-600 font-bold'}>{temp.toFixed(1)}°C</strong></span>
            <span>|</span>
            <span>BUS: <strong className={isDarkMode ? 'text-klein-400 font-bold' : 'text-klein-600 font-bold'}>AD0-AD7</strong></span>
          </div>
        </div>

        {/* Center: Tactile Clock Generator & Strobe Button */}
        <div className="flex items-center gap-2">
          {/* Cycle Counter LCD */}
          <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded font-mono text-xs border ${
            isDarkMode
              ? 'bg-[#07080a] border-carbon-700 shadow-inner'
              : 'bg-paper-200 border-paper-400 shadow-sm'
          }`}>
            <span className="text-[10px] text-slate-500 font-bold">CYCLES:</span>
            <span className={`font-bold tracking-widest ${
              isDarkMode ? 'text-acid-400' : 'text-tangerine-600'
            }`}>
              #{String(globalCycleCount).padStart(6, '0')}
            </span>
          </div>

          {/* Clock Rate Selector Pills */}
          <div className={`flex items-center gap-1 p-0.5 rounded-lg font-mono text-[11px] border ${
            isDarkMode ? 'bg-carbon-900 border-carbon-800' : 'bg-paper-200 border-paper-400'
          }`}>
            {['HALT', '1 Hz', '5 Hz', '3.072 MHz'].map((speed) => (
              <button
                key={speed}
                onClick={() => {
                  onChangeClockSpeed(speed);
                  if (isSoundEnabled) soundFX.playClick(900);
                }}
                className={`px-2 py-1 rounded font-bold transition-all ${
                  clockSpeed === speed
                    ? 'bg-tangerine-500 text-white shadow-tactile'
                    : isDarkMode
                    ? 'text-slate-400 hover:text-white hover:bg-carbon-800'
                    : 'text-slate-700 hover:text-black hover:bg-paper-300'
                }`}
              >
                {speed}
              </button>
            ))}
          </div>

          {/* Tactile Red/Orange Momentary Strobe Switch */}
          <button
            onClick={handlePulse}
            className={`btn-tactile btn-tactile-orange px-3.5 py-1 text-xs flex items-center gap-1.5 transition-transform ${
              isPressingClock ? 'scale-95 translate-y-1' : ''
            }`}
            title="Manual Single Clock Strobe"
          >
            <Zap className={`w-3.5 h-3.5 ${isPressingClock ? 'animate-bounce' : ''}`} />
            <span>STROBE</span>
          </button>
        </div>

        {/* Right Tools: Scope, Sound, Theme, CMD */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenScope}
            className="btn-tactile btn-tactile-blue px-2.5 py-1 text-[11px] flex items-center gap-1.5"
            title="Logic Analyzer Scope (F4)"
          >
            <Activity className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">SCOPE</span>
          </button>

          <button
            onClick={onOpenCommandPalette}
            className={`p-1.5 rounded-lg border font-mono text-xs transition-colors flex items-center gap-1 ${
              isDarkMode
                ? 'bg-carbon-800 border-carbon-700 text-slate-300 hover:border-tangerine-500'
                : 'bg-white border-paper-400 text-slate-700 hover:border-tangerine-500'
            }`}
            title="Command Palette (Ctrl + K)"
          >
            <Command className="w-3.5 h-3.5 text-tangerine-400" />
            <span className="hidden md:inline text-[10px]">CTRL+K</span>
          </button>

          <button
            onClick={() => {
              onToggleSound();
              if (!isSoundEnabled) soundFX.playClick(1000);
            }}
            className={`p-1.5 rounded-lg border transition-colors ${
              isSoundEnabled
                ? 'bg-tangerine-500/15 border-tangerine-500/50 text-tangerine-400'
                : isDarkMode
                ? 'bg-carbon-800 border-carbon-700 text-slate-500'
                : 'bg-white border-paper-400 text-slate-400'
            }`}
            title="Toggle Synthesizer Sound"
          >
            {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={onToggleTheme}
            className={`p-1.5 rounded-lg border transition-colors ${
              isDarkMode
                ? 'bg-carbon-800 border-carbon-700 text-acid-400 hover:text-white'
                : 'bg-white border-paper-400 text-carbon-800 hover:text-black'
            }`}
            title="Toggle Dark Carbon / Warm Paper Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          TIER 2: HORIZONTAL TASK REEL & CATEGORY SELECTOR
      ───────────────────────────────────────────────────────────── */}
      <div className="px-3 lg:px-6 py-1.5 overflow-x-auto scrollbar-none flex items-center gap-1.5 min-w-max">
        {INDUSTRIAL_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => {
                if (isSoundEnabled) soundFX.playClick(750);
                onSelectTab(tab.id);
              }}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all relative ${
                isActive
                  ? 'bg-tangerine-500 text-white shadow-tactile border border-tangerine-600'
                  : isDarkMode
                  ? 'text-slate-400 hover:text-white hover:bg-carbon-800/80 border border-transparent'
                  : 'text-slate-700 hover:text-black hover:bg-paper-200 border border-paper-300/80'
              }`}
            >
              <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                isActive
                  ? 'bg-black/30 text-white'
                  : isDarkMode
                  ? 'bg-carbon-800 text-slate-400 group-hover:text-tangerine-400'
                  : 'bg-paper-300 text-slate-800 group-hover:text-tangerine-700 border border-paper-400'
              }`}>
                {tab.code}
              </span>

              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="font-display tracking-tight text-[11px] whitespace-nowrap">{tab.label}</span>

              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-acid-400 animate-pulse ml-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};
