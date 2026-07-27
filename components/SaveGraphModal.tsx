'use client';

import React, { useState } from 'react';
import { X, Save, Check } from 'lucide-react';

interface SaveGraphModalProps {
  currentGraphId: string | null;
  currentGraphName: string;
  onSave: (name: string, saveAsNew: boolean) => void;
  onClose: () => void;
}

export const SaveGraphModal: React.FC<SaveGraphModalProps> = ({
  currentGraphId,
  currentGraphName,
  onSave,
  onClose,
}) => {
  const [graphName, setGraphName] = useState<string>(currentGraphName || 'Untitled Graph');

  const handleSubmit = (e: React.FormEvent, saveAsNew: boolean) => {
    e.preventDefault();
    if (!graphName.trim()) return;
    onSave(graphName.trim(), saveAsNew);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Save className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                {currentGraphId ? 'Save Workflow Graph' : 'Save New Graph'}
              </h3>
              <p className="text-xs text-slate-400">Persist canvas schema to PostgreSQL database</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Workflow Graph Name
            </label>
            <input
              type="text"
              value={graphName}
              onChange={(e) => setGraphName(e.target.value)}
              placeholder="e.g. Customer Support Classifier"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            >
              Cancel
            </button>

            {currentGraphId && (
              <button
                type="button"
                onClick={(e) => handleSubmit(e, true)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-cyan-500/30"
              >
                Save as Copy
              </button>
            )}

            <button
              type="submit"
              disabled={!graphName.trim()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 disabled:opacity-40"
            >
              <Check className="w-4 h-4" /> {currentGraphId ? 'Update Graph' : 'Save Graph'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
