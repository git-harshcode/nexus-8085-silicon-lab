import React from 'react';
import { soundFX } from '../utils/audioFX';
import {
  Server,
  Layers,
  Shield,
  Sliders,
  Code2,
  Terminal,
  Award,
  Binary,
  Cpu,
  Compass
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  tasks?: string;
}

export const NAV_SECTIONS: { category: string; items: NavItem[] }[] = [
  {
    category: 'ARCHITECTURE & BUS',
    items: [
      { id: 'overview', label: 'System Blueprint & Syllabus', shortLabel: 'Overview', badge: 'COA', icon: Compass, category: 'ARCHITECTURE & BUS', tasks: 'Units 1 & 2' },
      { id: 'task1', label: 'Functional Units & System Bus', shortLabel: 'System Bus', badge: 'Task 1', icon: Server, category: 'ARCHITECTURE & BUS', tasks: 'Task 1' }
    ]
  },
  {
    category: 'COMBINATIONAL SYNTHESIS',
    items: [
      { id: 'task23', label: 'K-Map & Universal Gates', shortLabel: 'K-Map/Gates', badge: 'Tasks 2-3', icon: Binary, category: 'COMBINATIONAL SYNTHESIS', tasks: 'Tasks 2 & 3' },
      { id: 'task4', label: 'Priority Encoder & DEMUX', shortLabel: 'Encoder/Demux', badge: 'Task 4', icon: Layers, category: 'COMBINATIONAL SYNTHESIS', tasks: 'Task 4' }
    ]
  },
  {
    category: 'DATA & ERROR CODING',
    items: [
      { id: 'task56', label: 'Binary Data & Parity Checker', shortLabel: 'Data & Parity', badge: 'Tasks 5-6', icon: Shield, category: 'DATA & ERROR CODING', tasks: 'Tasks 5 & 6' }
    ]
  },
  {
    category: 'REGISTERS & ALSU CORE',
    items: [
      { id: 'task710', label: 'RTL Common Bus & 4-Bit ALSU', shortLabel: 'RTL & ALSU', badge: 'Tasks 7-10', icon: Sliders, category: 'REGISTERS & ALSU CORE', tasks: 'Tasks 7 to 10' }
    ]
  },
  {
    category: '8085 MICROPROCESSOR',
    items: [
      { id: 'task11', label: '8085 Architecture & Timing', shortLabel: '8085 Study', badge: 'Task 11', icon: Cpu, category: '8085 MICROPROCESSOR', tasks: 'Task 11' },
      { id: 'assembly', label: '8085 Assembly Studio IDE', shortLabel: 'Assembly IDE', badge: 'IDE', icon: Code2, category: '8085 MICROPROCESSOR', tasks: 'Simulator' }
    ]
  },
  {
    category: 'INTEGRATED COMPUTING',
    items: [
      { id: 'task12', label: 'Integrated Mini Computer VM', shortLabel: 'Mini Computer', badge: 'Task 12', icon: Terminal, category: 'INTEGRATED COMPUTING', tasks: 'Task 12' }
    ]
  },
  {
    category: 'LAB REPORT & CREDENTIALS',
    items: [
      { id: 'reflections', label: 'Attainment & Team Matrix', shortLabel: 'Reflections', badge: 'REPORT', icon: Award, category: 'LAB REPORT & CREDENTIALS', tasks: 'Lab Manual' }
    ]
  }
];

interface SidebarNavProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  isOpen: boolean;
  isDarkMode: boolean;
  isSoundEnabled?: boolean;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeTab,
  onSelectTab,
  isOpen,
  isDarkMode,
  isSoundEnabled = true
}) => {
  const handleSelect = (id: string) => {
    if (isSoundEnabled) {
      soundFX.playClick(750);
    }
    onSelectTab(id);
  };

  return (
    <aside
      className={`shrink-0 border-r transition-all duration-300 z-30 select-none ${
        isOpen ? 'w-64' : 'w-16'
      } ${
        isDarkMode
          ? 'bg-[#080c16]/95 border-slate-800/80 text-slate-300'
          : 'bg-white/95 border-slate-200 text-slate-700 shadow-sm'
      }`}
    >
      <div className="h-[calc(100vh-68px)] overflow-y-auto overflow-x-hidden p-3 flex flex-col justify-between scrollbar-none">
        <div className="space-y-6">
          {NAV_SECTIONS.map((section) => (
            <div key={section.category}>
              {isOpen && (
                <div className="px-3 mb-2 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase flex items-center justify-between">
                  <span>{section.category}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50" />
                </div>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      title={!isOpen ? `${item.badge}: ${item.label}` : undefined}
                      className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                        isActive
                          ? isDarkMode
                            ? 'bg-amber-500/15 text-amber-300 border border-gold-500/40 shadow-silicon-gold'
                            : 'bg-amber-50 text-amber-900 border border-gold-400/50 shadow-sm'
                          : isDarkMode
                          ? 'hover:bg-slate-900/80 hover:text-slate-100 text-slate-400 border border-transparent'
                          : 'hover:bg-slate-100 hover:text-slate-900 text-slate-600 border border-transparent'
                      } ${!isOpen ? 'justify-center px-0' : ''}`}
                    >
                      {/* Active Indicator Bar */}
                      {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                      )}

                      <div className={`shrink-0 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-200'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>

                      {isOpen && (
                        <div className="flex-1 text-left truncate">
                          <div className="truncate font-semibold">{item.label}</div>
                          <div className="text-[10px] font-mono text-slate-400 truncate">
                            {item.tasks}
                          </div>
                        </div>
                      )}

                      {isOpen && (
                        <span className={`shrink-0 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                          isActive
                            ? 'bg-amber-400/20 text-amber-300 border border-gold-500/30'
                            : isDarkMode
                            ? 'bg-slate-900 text-slate-400'
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Attainment Quick Status */}
        {isOpen ? (
          <div className="pt-4 mt-6 border-t border-slate-800/80">
            <div className={`p-3 rounded-xl border text-xs font-mono ${
              isDarkMode ? 'bg-slate-950/70 border-slate-800/90' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="text-slate-400 font-semibold">LAB SYLLABUS</span>
                <span className="text-emerald-400 font-bold">12/12 TASKS</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div className="w-full h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full" />
              </div>
              <div className="text-[10px] text-slate-400 flex items-center justify-between">
                <span>LEAD: HARSH</span>
                <span className="text-gold-400">100% READY</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="pt-2 text-center text-[10px] font-mono text-emerald-400 font-bold">
            12/12
          </div>
        )}
      </div>
    </aside>
  );
};
