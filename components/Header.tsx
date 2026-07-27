'use client';

import React from 'react';
import { Cpu, Download, Upload, Trash2, PlayCircle } from 'lucide-react';

interface HeaderProps {
  onExport: () => void;
  onImport: () => void;
  onClear: () => void;
  onLoadPreset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onExport,
  onImport,
  onClear,
  onLoadPreset,
}) => {
  return (
    <header className="h-16 bg-slate-900/90 border-b border-slate-800 px-6 flex items-center justify-between backdrop-blur-md z-10">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20 text-slate-950 font-bold">
          <Cpu className="w-5 h-5 text-slate-950" />
        </div>
        <div>
          <h1 className="text-base font-bold text-slate-100 tracking-tight flex items-center gap-2">
            AI Agent Builder <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">Milestone 2</span>
          </h1>
          <p className="text-xs text-slate-400">Visual LangGraph Schema Runtime Editor</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onLoadPreset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
        >
          <PlayCircle className="w-4 h-4 text-emerald-400" />
          Load Test Graph
        </button>

        <button
          onClick={onImport}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
        >
          <Upload className="w-4 h-4 text-cyan-400" />
          Import JSON
        </button>

        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-md shadow-cyan-500/20 transition-all"
        >
          <Download className="w-4 h-4 text-slate-950" />
          Export GraphSpec
        </button>

        <div className="h-6 w-px bg-slate-800 my-auto mx-1" />

        <button
          onClick={onClear}
          title="Clear Canvas"
          className="p-2 rounded-lg bg-slate-800/60 hover:bg-rose-500/20 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 border border-slate-700 transition-all"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
