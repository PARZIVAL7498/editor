'use client';

import React, { useState } from 'react';
import { Connection } from '@xyflow/react';
import { X, Split, Check } from 'lucide-react';

interface ConditionEdgeModalProps {
  connection: Connection | null;
  sourceNodeId: string;
  targetNodeId: string;
  onSave: (conditionValue: string, isDefault: boolean) => void;
  onCancel: () => void;
}

export const ConditionEdgeModal: React.FC<ConditionEdgeModalProps> = ({
  sourceNodeId,
  targetNodeId,
  onSave,
  onCancel,
}) => {
  const [conditionValue, setConditionValue] = useState<string>('');
  const [isDefault, setIsDefault] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!conditionValue.trim() && !isDefault) return;
    onSave(conditionValue.trim(), isDefault);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Split className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm">Configure Conditional Edge</h3>
              <p className="text-xs text-slate-400 font-mono">
                {sourceNodeId} → {targetNodeId}
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              State Trigger Value
            </label>
            <input
              type="text"
              disabled={isDefault}
              value={conditionValue}
              onChange={(e) => setConditionValue(e.target.value)}
              placeholder="e.g. technical, general, true, false"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500 disabled:opacity-40"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              When the state key matches this value, execution routes to target node <span className="font-mono text-emerald-400">{targetNodeId}</span>.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isDefault"
              checked={isDefault}
              onChange={(e) => {
                setIsDefault(e.target.checked);
                if (e.target.checked) setConditionValue('');
              }}
              className="rounded bg-slate-950 border-slate-800 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
            />
            <label htmlFor="isDefault" className="text-xs font-semibold text-slate-300 cursor-pointer">
              Set as Fallback Default Target
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!conditionValue.trim() && !isDefault}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 disabled:opacity-40"
            >
              <Check className="w-4 h-4" /> Save Edge Route
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
