import React, { useState, useEffect } from 'react';
import {
  Terminal,
  Search,
  Activity,
  Cpu,
  RotateCcw,
  X,
  Keyboard
} from 'lucide-react';
import { soundFX } from '../utils/audioFX';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tabId: string) => void;
  onToggleScope: () => void;
  onReset: () => void;
  onStepClock: () => void;
  onReplayBoot?: () => void;
  isDarkMode?: boolean;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onToggleScope,
  onReset,
  onStepClock,
  onReplayBoot,
  isDarkMode = false
}) => {
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands = [
    {
      id: 'step',
      title: 'Step Single CPU Clock Cycle (T-State)',
      category: 'Pipeline Control',
      shortcut: 'Space',
      icon: Cpu,
      action: () => {
        soundFX.playClockPulse();
        onStepClock();
        onClose();
      }
    },
    {
      id: 'scope',
      title: 'Open Logic Analyzer / Oscilloscope Waveforms',
      category: 'Diagnostics',
      shortcut: 'L',
      icon: Activity,
      action: () => {
        soundFX.playClick();
        onToggleScope();
        onClose();
      }
    },
    {
      id: 'boot',
      title: 'Replay Holographic Microprocessor Boot Intro Animation',
      category: 'Visuals',
      shortcut: 'B',
      icon: Cpu,
      action: () => {
        soundFX.playClick();
        onReplayBoot?.();
        onClose();
      }
    },
    {
      id: 'reset',
      title: 'Global Master Hardware Reset (Clear Registers)',
      category: 'Hardware',
      shortcut: 'R',
      icon: RotateCcw,
      action: () => {
        soundFX.playClick(400);
        onReset();
        onClose();
      }
    },
    // Tabs
    { id: 'overview', title: 'Go to Overview & Specifications', category: 'Navigation', icon: Terminal, action: () => { onSelectTab('overview'); onClose(); } },
    { id: 'task1', title: 'Task 1: System Tri-Bus Interconnection Architecture', category: 'Navigation', icon: Cpu, action: () => { onSelectTab('task1'); onClose(); } },
    { id: 'task23', title: 'Task 2 & 3: Karnaugh Map Minimization & Universal Gates', category: 'Navigation', icon: Terminal, action: () => { onSelectTab('task23'); onClose(); } },
    { id: 'task4', title: 'Task 4: Priority Encoder & 1-to-4 Demultiplexer', category: 'Navigation', icon: Terminal, action: () => { onSelectTab('task4'); onClose(); } },
    { id: 'task56', title: 'Task 5 & 6: Fixed-Point Data & Parity Error System', category: 'Navigation', icon: Terminal, action: () => { onSelectTab('task56'); onClose(); } },
    { id: 'task710', title: 'Task 7-10: RTL Common Bus & 4-Bit ALSU Architecture', category: 'Navigation', icon: Terminal, action: () => { onSelectTab('task710'); onClose(); } },
    { id: 'task11', title: 'Task 11: 8085 Microprocessor Architecture Trace', category: 'Navigation', icon: Cpu, action: () => { onSelectTab('task11'); onClose(); } },
    { id: 'assembly', title: '8085 In-Browser Assembly IDE Playground & Stepper', category: 'Navigation', icon: Terminal, action: () => { onSelectTab('assembly'); onClose(); } },
    { id: 'task12', title: 'Task 12: Integrated 4-Bit Mini Computer System Execution', category: 'Navigation', icon: Cpu, action: () => { onSelectTab('task12'); onClose(); } },
    { id: 'reflections', title: 'Project Reflections & Team Deliverables', category: 'Navigation', icon: Terminal, action: () => { onSelectTab('reflections'); onClose(); } }
  ];

  const filtered = commands.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={`fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 backdrop-blur-md animate-in fade-in duration-200 ${
      isDarkMode ? 'bg-black/75' : 'bg-slate-900/40'
    }`}>
      <div className={`w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border ${
        isDarkMode
          ? 'bg-slate-950 border-cyan-500/40 shadow-[0_0_60px_rgba(6,182,212,0.25)] text-slate-100'
          : 'bg-white border-[#dfdac9] shadow-[0_10px_40px_rgba(0,0,0,0.12)] text-carbon-950'
      }`}>
        {/* Search Input Bar */}
        <div className={`flex items-center gap-3 px-4 py-3.5 border-b ${
          isDarkMode ? 'border-slate-800 bg-slate-900/90' : 'border-paper-300 bg-paper-100'
        }`}>
          <Search className="w-5 h-5 text-tangerine-500 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or jump to task (e.g., 'bus', 'alu', 'scope', 'step')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`w-full bg-transparent text-sm outline-none font-mono ${
              isDarkMode ? 'text-slate-100 placeholder-slate-500' : 'text-carbon-950 placeholder-slate-400'
            }`}
          />
          <button
            type="button"
            onClick={onClose}
            className={`p-1 rounded-lg transition-colors ${
              isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-black hover:bg-paper-300'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1 font-mono text-xs">
          {filtered.length === 0 ? (
            <div className={`p-8 text-center text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              No matching hardware commands found.
            </div>
          ) : (
            filtered.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={cmd.action}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border border-transparent text-left transition-all group ${
                    isDarkMode
                      ? 'hover:bg-amber-500/15 hover:border-gold-500/30'
                      : 'hover:bg-tangerine-50 hover:border-tangerine-300/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'bg-slate-900 text-amber-400 group-hover:bg-amber-500 group-hover:text-black'
                        : 'bg-paper-200 text-tangerine-600 group-hover:bg-tangerine-500 group-hover:text-white'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className={`font-semibold text-xs transition-colors ${
                        isDarkMode
                          ? 'text-slate-200 group-hover:text-white'
                          : 'text-carbon-900 group-hover:text-black'
                      }`}>
                        {cmd.title}
                      </div>
                      <div className={`text-[10px] ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                        {cmd.category}
                      </div>
                    </div>
                  </div>

                  {cmd.shortcut && (
                    <span className={`px-2 py-0.5 rounded text-[10px] border ${
                      isDarkMode
                        ? 'bg-slate-900 border-slate-800 text-slate-400'
                        : 'bg-paper-200 border-paper-400 text-slate-700'
                    }`}>
                      {cmd.shortcut}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Modal Footer info */}
        <div className={`px-4 py-2 border-t flex items-center justify-between text-[11px] font-mono ${
          isDarkMode
            ? 'bg-slate-900/60 border-slate-800 text-slate-400'
            : 'bg-paper-100 border-paper-300 text-slate-600'
        }`}>
          <span className="flex items-center gap-1.5">
            <Keyboard className="w-3.5 h-3.5 text-tangerine-500" />
            <span>Use <strong>Ctrl + K</strong> anytime</span>
          </span>
          <span>Press <strong>ESC</strong> to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPaletteModal;
