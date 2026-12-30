import React, { useState, useEffect, useRef, useCallback } from 'react';
import { soundFX } from '../utils/audioFX';
import { Cpu, Zap, ArrowRight, CheckCircle2, Activity } from 'lucide-react';

interface IndustrialBootScreenProps {
  onComplete: () => void;
  isSoundEnabled?: boolean;
  isDarkMode?: boolean;
}

const HARDWARE_STAGES = [
  { code: 'PWR-01', title: 'POWER RAILS REGULATION', desc: 'VCC +5.01V regulated | Low-ESR capacitors loaded | Ripple voltage < 15mV', status: 'PASS' },
  { code: 'REG-02', title: 'INTERNAL REGISTER INITIALIZATION', desc: '8-bit General Registers [A, B, C, D, E, H, L] flushed to 0x00', status: 'READY' },
  { code: 'BUS-03', title: 'TRI-STATE COMMON BUS SYNCHRONIZATION', desc: 'High-Z buffer impedance calibrated | Address lines A0-A15 verified', status: 'LOCKED' },
  { code: 'CLK-04', title: 'QUARTZ CRYSTAL OSCILLATOR LOCK', desc: 'Clock frequency synthesized @ 3.072 MHz (50% duty cycle, 325.5ns period)', status: 'SYNCED' },
  { code: 'SYS-05', title: 'NEXUS-8085 CORE ENGINE ARMED', desc: '12 Lab Modules, ALSU, Assembler IDE & Mini Computer VM Online', status: 'ACTIVE' }
];

export const IndustrialBootScreen: React.FC<IndustrialBootScreenProps> = ({
  onComplete,
  isSoundEnabled = true,
  isDarkMode = false
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [clockMhz, setClockMhz] = useState<number>(0);
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);
  const finishingRef = useRef<boolean>(false);
  const completeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoFinishTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleFinish = useCallback(() => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    setIsFadingOut(true);
    if (isSoundEnabled) {
      soundFX.playBoot();
    }
    completeTimeoutRef.current = setTimeout(() => {
      onComplete();
    }, 450);
  }, [isSoundEnabled, onComplete]);

  useEffect(() => {
    return () => {
      if (completeTimeoutRef.current) clearTimeout(completeTimeoutRef.current);
      if (autoFinishTimeoutRef.current) clearTimeout(autoFinishTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['Space', 'Enter', 'Escape'].includes(e.code) || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleFinish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleFinish]);

  useEffect(() => {
    const duration = 2400;
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + step, 100);
        setClockMhz(Number(((next / 100) * 3.072).toFixed(3)));

        const stageIndex = Math.min(Math.floor((next / 100) * HARDWARE_STAGES.length), HARDWARE_STAGES.length - 1);
        setActiveStage(stageIndex);

        if (next >= 100) {
          clearInterval(timer);
          autoFinishTimeoutRef.current = setTimeout(() => {
            handleFinish();
          }, 300);
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [handleFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-400 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${isDarkMode ? 'bg-[#090a0d] text-slate-100' : 'bg-[#ece9df]/95 text-carbon-900 backdrop-blur-md'}`}
    >
      <div className={`w-full max-w-2xl console-panel p-6 sm:p-8 rounded-2xl shadow-2xl relative ${
        isDarkMode ? 'bg-[#12141a] border-[#2b2e3d]' : 'bg-white border-[#dcd7c7]'
      }`}>
        {/* Technical Top Header */}
        <div className={`flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 ${
          isDarkMode ? 'border-carbon-750' : 'border-paper-300'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-tangerine-500 flex items-center justify-center text-white shadow-tactile font-bold">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold tracking-widest text-tangerine-500 uppercase">
                  SYSTEM INITIALIZATION // POST
                </span>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-acid-500/20 text-acid-600 border border-acid-500/40 font-bold">
                  25ESCS04
                </span>
              </div>
              <h1 className={`text-xl sm:text-2xl font-display font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-carbon-950'}`}>
                NEXUS-8085 <span className="text-tangerine-500 font-mono font-normal text-sm">CONSOLE</span>
              </h1>
            </div>
          </div>

          <div className={`text-right font-mono text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <div>LEAD ENG: <strong className={isDarkMode ? 'text-white' : 'text-carbon-950'}>HARSH</strong></div>
            <div className="text-tangerine-500 font-semibold">USN: 25BTRBT018</div>
          </div>
        </div>

        {/* Center Progress Bar */}
        <div className="my-6">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className={`flex items-center gap-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <Zap className="w-3.5 h-3.5 text-tangerine-500 animate-bounce" />
              LOCKING CLOCK: <strong className={isDarkMode ? 'text-acid-400' : 'text-tangerine-600 font-bold'}>{clockMhz.toFixed(3)} MHz</strong>
            </span>
            <span className="text-tangerine-500 font-bold font-mono">{Math.round(progress)}%</span>
          </div>

          <div className={`w-full h-3 rounded-sm overflow-hidden border p-0.5 ${
            isDarkMode ? 'bg-carbon-900 border-carbon-700' : 'bg-paper-200 border-paper-400'
          }`}>
            <div
              className="h-full bg-gradient-to-r from-tangerine-600 to-tangerine-400 rounded-xs shadow-[0_0_10px_#ff5400] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Hardware Stages List */}
        <div className="space-y-2 my-5 font-mono text-xs">
          {HARDWARE_STAGES.map((stage, idx) => {
            const isCompleted = idx < activeStage || (idx === activeStage && progress >= 100);
            const isCurrent = idx === activeStage && progress < 100;

            return (
              <div
                key={stage.code}
                className={`flex items-start justify-between gap-3 p-2.5 rounded-lg border transition-all ${
                  isCurrent
                    ? 'bg-tangerine-500/10 border-tangerine-500/40 text-tangerine-600'
                    : isCompleted
                    ? (isDarkMode ? 'bg-carbon-900/60 border-carbon-800 text-slate-300' : 'bg-paper-100 border-paper-300 text-carbon-800')
                    : (isDarkMode ? 'bg-carbon-950/40 border-carbon-900 text-slate-600' : 'bg-paper-200/50 border-paper-300/50 text-slate-400')
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                    isCompleted
                      ? (isDarkMode ? 'bg-acid-500/20 text-acid-400 border border-acid-500/40' : 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/30')
                      : isCurrent
                      ? 'bg-tangerine-500/20 text-tangerine-500 border border-tangerine-500/40'
                      : 'bg-carbon-800 text-slate-600'
                  }`}>
                    {stage.code}
                  </span>
                  <div>
                    <div className={`font-bold text-[11px] font-display ${isDarkMode ? 'text-white' : 'text-carbon-950'}`}>{stage.title}</div>
                    <div className={`text-[10px] mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{stage.desc}</div>
                  </div>
                </div>

                <div className="shrink-0 font-bold text-[10px]">
                  {isCompleted ? (
                    <span className={`flex items-center gap-1 ${isDarkMode ? 'text-acid-400' : 'text-emerald-600'}`}>
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{stage.status}</span>
                    </span>
                  ) : isCurrent ? (
                    <span className="flex items-center gap-1 text-tangerine-500 animate-pulse">
                      <Activity className="w-3 h-3" />
                      <span>BUSY</span>
                    </span>
                  ) : (
                    <span className="text-slate-400">IDLE</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Enter Button */}
        <div className={`flex items-center justify-between pt-4 border-t-2 ${
          isDarkMode ? 'border-carbon-750' : 'border-paper-300'
        }`}>
          <span className={`font-mono text-[10px] ${isDarkMode ? 'text-slate-500' : 'text-slate-600'}`}>
            Press <strong>SPACE</strong> or Click to Skip
          </span>

          <button
            onClick={handleFinish}
            className="btn-tactile btn-tactile-orange px-5 py-2 text-xs flex items-center gap-2 cursor-pointer"
          >
            <span>LAUNCH CONSOLE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
