'use client';

import React from 'react';
import { Cpu, Download, Upload, Trash2, Play, Save, FolderOpen, Clock, PlayCircle } from 'lucide-react';

interface HeaderProps {
  currentGraphId: string | null;
  currentGraphName: string;
  onRunWorkflow: () => void;
  onSaveGraph: () => void;
  onLoadGraphDrawer: () => void;
  onRunHistoryDrawer: () => void;
  onExport: () => void;
  onImport: () => void;
  onClear: () => void;
  onLoadPreset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentGraphId,
  currentGraphName,
  onRunWorkflow,
  onSaveGraph,
  onLoadGraphDrawer,
  onRunHistoryDrawer,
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
            {currentGraphName}
            {currentGraphId ? (
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                SAVED ({currentGraphId.slice(0, 8)}...)
              </span>
            ) : (
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                UNSAVED DRAFT
              </span>
            )}
          </h1>
          <p className="text-xs text-slate-400">PostgreSQL Persistence & Execution Engine</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          onClick={onRunWorkflow}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-extrabold bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 shadow-md shadow-emerald-500/20 transition-all scale-105"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          Run Workflow
        </button>

        <div className="h-6 w-px bg-slate-800 my-auto mx-1" />

        <button
          onClick={onSaveGraph}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all"
        >
          <Save className="w-4 h-4" />
          Save Graph
        </button>

        <button
          onClick={onLoadGraphDrawer}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
        >
          <FolderOpen className="w-4 h-4 text-cyan-400" />
          Workflows
        </button>

        <button
          onClick={onRunHistoryDrawer}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
        >
          <Clock className="w-4 h-4 text-purple-400" />
          History
        </button>

        <div className="h-6 w-px bg-slate-800 my-auto mx-1" />

        <button
          onClick={onLoadPreset}
          title="Load Preset Graph"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 transition-all"
        >
          <PlayCircle className="w-3.5 h-3.5 text-emerald-400" />
          Preset
        </button>

        <button
          onClick={onImport}
          title="Import JSON"
          className="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 transition-all"
        >
          <Upload className="w-4 h-4" />
        </button>

        <button
          onClick={onExport}
          title="Export JSON Spec"
          className="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 transition-all"
        >
          <Download className="w-4 h-4" />
        </button>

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
