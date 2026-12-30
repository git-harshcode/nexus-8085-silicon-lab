import React, { useState, useEffect } from 'react';
import { soundFX } from '../utils/audioFX';
import { Cpu, Zap, ArrowRight, CheckCircle2, Activity } from 'lucide-react';

interface SiliconBootScreenProps {
  onComplete: () => void;
  isSoundEnabled?: boolean;
}

const POST_STAGES = [
  { id: '01', title: 'SILICON POWER RAILS CALIBRATION', desc: 'VCC 5.01V regulated | Low-ESR ceramic caps charged | Thermal stability verified', status: 'PASS' },
  { id: '02', title: 'INTERNAL REGISTER MATRIX FLUSH', desc: 'Registers [A, B, C, D, E, H, L, SP, PC, IR, DR, AC] cleared to 0x0000', status: 'READY' },
  { id: '03', title: 'TRI-STATE COMMON BUS SYNCHRONIZATION', desc: 'Address Bus (16-bit), Data Bus (8-bit) and /MEMR, /MEMW control lines verified', status: 'LOCKED' },
  { id: '04', title: 'CRYSTAL CLOCK GENERATOR INITIALIZATION', desc: 'Quartz crystal locked @ 3.072 MHz (50% duty cycle, 325.5ns clock period)', status: 'SYNCHRONIZED' },
  { id: '05', title: 'HARSH COA ARCHITECTURE SUITE ARMED', desc: 'All 12 Experimental Tasks & Mini Computer Virtual Machine Online', status: 'ACTIVE' }
];

export const SiliconBootScreen: React.FC<SiliconBootScreenProps> = ({
  onComplete,
  isSoundEnabled = true
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [clockMhz, setClockMhz] = useState<number>(0);
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);
  const [memoryBytes, setMemoryBytes] = useState<string[]>(['0x00: 0x3E', '0x01: 0x42', '0x02: 0x80', '0x03: 0x76']);

  const handleFinish = () => {
    if (isFadingOut) return;
    setIsFadingOut(true);
    if (isSoundEnabled) {
      soundFX.playBoot();
    }
    setTimeout(() => {
      onComplete();
    }, 550);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['Space', 'Enter', 'Escape'].includes(e.code) || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleFinish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFadingOut]);

  useEffect(() => {
    const duration = 2800;
    const intervalTime = 35;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + step, 100);
        setClockMhz(Number(((next / 100) * 3.072).toFixed(3)));

        const stageIndex = Math.min(Math.floor((next / 100) * POST_STAGES.length), POST_STAGES.length - 1);
        setActiveStage(stageIndex);

        if (Math.random() > 0.45) {
          const randHex = () => '0x' + Math.floor(Math.random() * 0xff).toString(16).toUpperCase().padStart(2, '0');
          setMemoryBytes([
            `0x00: ${randHex()}`,
            `0x01: ${randHex()}`,
            `0x02: ${randHex()}`,
            `0x03: 0x76`
          ]);
        }

        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            handleFinish();
          }, 350);
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#070a12] text-slate-100 p-4 transition-opacity duration-500 ${
        isFadingOut ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Silicon Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative w-full max-w-3xl studio-card rounded-2xl p-6 sm:p-10 border border-gold-500/30 shadow-2xl backdrop-blur-2xl">
        {/* Top Header Badge */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shadow-silicon-gold">
              <Cpu className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-semibold tracking-widest text-gold-400 uppercase">
                  SILICON POST INITIALIZATION
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  REV 2.4
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                NEXUS-8085 <span className="text-gold-400 font-mono text-sm font-normal">MICRO-ARCH LAB</span>
              </h1>
            </div>
          </div>

          <div className="text-right font-mono text-xs text-slate-400">
            <div>STUDENT LEAD: <strong className="text-white">HARSH</strong></div>
            <div className="text-gold-400/90">COURSE: 25ESCS04 (COA)</div>
          </div>
        </div>

        {/* Center Progress Visualization */}
        <div className="my-8">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="flex items-center gap-2 text-slate-300">
              <Zap className="w-3.5 h-3.5 text-gold-400 animate-bounce" />
              LOCKING CLOCK FREQUENCY: <strong className="text-gold-400">{clockMhz.toFixed(3)} MHz</strong>
            </span>
            <span className="text-gold-400 font-bold">{Math.round(progress)}%</span>
          </div>

          {/* Progress Bar with Gold Glow */}
          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300 rounded-full shadow-[0_0_12px_rgba(245,158,11,0.8)] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Hardware Stages List */}
        <div className="space-y-2.5 my-6">
          {POST_STAGES.map((stage, idx) => {
            const isCompleted = idx < activeStage || (idx === activeStage && progress >= 100);
            const isCurrent = idx === activeStage && progress < 100;
            return (
              <div
                key={stage.id}
                className={`flex items-start justify-between gap-4 p-3 rounded-lg border transition-all text-xs font-mono ${
                  isCurrent
                    ? 'bg-amber-500/10 border-gold-500/40 text-amber-200'
                    : isCompleted
                    ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                    : 'bg-slate-950/40 border-slate-900 text-slate-600'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold ${
                    isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : isCurrent ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {stage.id}
                  </span>
                  <div>
                    <div className="font-semibold text-white tracking-wide">{stage.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{stage.desc}</div>
                  </div>
                </div>

                <div className="shrink-0 font-bold">
                  {isCompleted ? (
                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{stage.status}</span>
                    </span>
                  ) : isCurrent ? (
                    <span className="flex items-center gap-1 text-gold-400 animate-pulse">
                      <Activity className="w-3.5 h-3.5" />
                      <span>BUSY</span>
                    </span>
                  ) : (
                    <span className="text-slate-600">STANDBY</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Hex Stream & Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-800/80">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="text-gold-400 font-bold">BOOT CODE:</span>
            {memoryBytes.map((b, i) => (
              <span key={i} className="text-slate-300">
                {b}{i < memoryBytes.length - 1 ? ' | ' : ''}
              </span>
            ))}
          </div>

          <button
            onClick={handleFinish}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold text-xs tracking-wider uppercase shadow-silicon-gold transition-all cursor-pointer hover:scale-102"
          >
            <span>ENTER WORKSTATION</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
