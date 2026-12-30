import React, { useState, useEffect } from 'react';
import { soundFX } from '../utils/audioFX';
import {
  Cpu,
  Zap,
  Activity,
  Command,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';

interface HeaderTopBarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommandPalette: () => void;
  onOpenScope: () => void;
  clockSpeed: string;
  onChangeClockSpeed: (speed: string) => void;
  onManualClockTick: () => void;
  studentName?: string;
  globalCycleCount?: number;
}

export const HeaderTopBar: React.FC<HeaderTopBarProps> = ({
  isSidebarOpen,
  onToggleSidebar,
  isDarkMode,
  onToggleTheme,
  isSoundEnabled,
  onToggleSound,
  onOpenCommandPalette,
  onOpenScope,
  clockSpeed,
  onChangeClockSpeed,
  onManualClockTick,
  studentName = 'Harsh',
  globalCycleCount
}) => {
  const [voltage, setVoltage] = useState<number>(5.01);
  const [temp, setTemp] = useState<number>(37.8);
  const [pulseLed, setPulseLed] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVoltage(5.0 + (Math.random() * 0.04 - 0.02));
      setTemp(37.5 + (Math.random() * 0.6 - 0.3));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleClockPulse = () => {
    setPulseLed(true);
    if (isSoundEnabled) soundFX.playClockPulse();
    onManualClockTick();
    setTimeout(() => setPulseLed(false), 120);
  };

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
      isDarkMode ? 'bg-[#070a12]/92 border-slate-800/80 text-slate-200' : 'bg-white/95 border-slate-200 text-slate-800 shadow-sm'
    }`}>
      {/* Precision Top Telemetry Bar */}
      <div className={`px-4 py-1 text-[11px] font-mono border-b flex items-center justify-between gap-4 overflow-x-auto scrollbar-none ${
        isDarkMode ? 'bg-slate-950/60 border-slate-900 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-600'
      }`}>
        <div className="flex items-center gap-4 min-w-max">
          <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>CORE STATUS: SYNCHRONIZED</span>
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">VCC: <strong className="text-amber-400">{voltage.toFixed(2)}V</strong></span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline">DIE TEMP: <strong className="text-amber-400">{temp.toFixed(1)}°C</strong></span>
          <span className="hidden lg:inline">|</span>
          <span className="hidden lg:inline">BUS: <strong className="text-blue-400">MULTIPLEXED (AD0-AD7)</strong></span>
          {globalCycleCount !== undefined && (
            <>
              <span className="hidden xl:inline">|</span>
              <span className="hidden xl:inline">CYCLES: <strong className="text-amber-400">#{globalCycleCount}</strong></span>
            </>
          )}
          <span className="hidden xl:inline">|</span>
          <span className="hidden xl:inline">LEAD: <strong className="text-gold-400">{studentName.toUpperCase()}</strong></span>
        </div>

        <div className="flex items-center gap-2 min-w-max">
          <button
            onClick={onOpenCommandPalette}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] border transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-gold-500/50' : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            <Command className="w-3 h-3 text-gold-400" />
            <span>Search or Jump (<strong>Ctrl+K</strong>)</span>
          </button>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Sidebar Toggle & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            title={isSidebarOpen ? "Collapse Navigation Sidebar" : "Expand Navigation Sidebar"}
            className={`p-2 rounded-xl border transition-all ${
              isDarkMode ? 'bg-slate-900/90 border-slate-800 hover:border-gold-500/50 text-slate-300' : 'bg-slate-100 border-slate-200 hover:border-slate-300 text-slate-700'
            }`}
          >
            {isSidebarOpen ? <PanelLeftClose className="w-4 h-4 text-gold-400" /> : <PanelLeftOpen className="w-4 h-4 text-gold-400" />}
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-blue-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shadow-silicon-gold">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm sm:text-base tracking-tight text-white dark:text-white light:text-slate-900">
                  NEXUS<span className="text-gold-400">-8085</span>
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[9px] font-mono uppercase bg-gold-500/10 text-gold-400 border border-gold-500/30">
                  STUDIO
                </span>
              </div>
              <div className="text-[10px] font-mono text-slate-400 leading-none">
                MICRO ARCHITECTURE WORKSTATION
              </div>
            </div>
          </div>
        </div>

        {/* Center: Live Clock Generator Controls */}
        <div className="hidden lg:flex items-center gap-3 bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-800">
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <span className={`w-2.5 h-2.5 rounded-full transition-all ${pulseLed ? 'bg-amber-400 shadow-[0_0_10px_#f59e0b]' : 'bg-slate-700'}`} />
            <span className="text-slate-400">CLK:</span>
          </div>

          <div className="flex items-center gap-1">
            {['STEP', '1 Hz', '5 Hz', '3.072 MHz'].map((speed) => (
              <button
                key={speed}
                onClick={() => {
                  onChangeClockSpeed(speed);
                  if (isSoundEnabled) soundFX.playClick(900);
                }}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold transition-all ${
                  clockSpeed === speed
                    ? 'bg-gold-500 text-slate-950 shadow-silicon-gold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {speed}
              </button>
            ))}
          </div>

          <button
            onClick={handleClockPulse}
            title="Manual Clock Pulse Trigger"
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-gold-500/40 text-gold-300 text-[10px] font-mono font-bold transition-all cursor-pointer"
          >
            <Zap className="w-3 h-3 text-gold-400" />
            <span>PULSE</span>
          </button>
        </div>

        {/* Right: Controls (Scope, Audio, Theme, Profile) */}
        <div className="flex items-center gap-2">
          {/* Logic Scope Launcher */}
          <button
            onClick={onOpenScope}
            title="Open Digital Logic Analyzer Scope"
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border transition-all ${
              isDarkMode
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-300 hover:bg-blue-500/20'
                : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>LOGIC SCOPE</span>
          </button>

          {/* Audio FX Toggle */}
          <button
            onClick={() => {
              onToggleSound();
              if (!isSoundEnabled) soundFX.playClick(1000);
            }}
            title={isSoundEnabled ? "Mute Hardware Sound Effects" : "Enable Hardware Sound Effects"}
            className={`p-2 rounded-xl border transition-colors ${
              isSoundEnabled
                ? 'bg-amber-500/15 border-gold-500/40 text-gold-400'
                : isDarkMode
                ? 'bg-slate-900 border-slate-800 text-slate-500'
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
          >
            {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Theme Switcher */}
          <button
            onClick={onToggleTheme}
            title={isDarkMode ? "Switch to Studio Light Mode" : "Switch to Titanium Dark Mode"}
            className={`p-2 rounded-xl border transition-colors ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800 text-gold-400 hover:text-gold-300'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
            }`}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
        </div>
      </div>
    </header>
  );
};
