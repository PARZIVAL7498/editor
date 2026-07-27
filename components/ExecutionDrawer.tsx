'use client';

import React, { useState } from 'react';
import { X, Play, RefreshCw, CheckCircle2, AlertCircle, Terminal, Layers } from 'lucide-react';
import { GraphSpec } from '@/types/schema';

export interface ExecutionLogStep {
  nodeId: string;
  stateUpdate: Record<string, any>;
  accumulatedState: Record<string, any>;
  timestamp: string;
}

interface ExecutionDrawerProps {
  graphSpec: GraphSpec;
  isExecuting: boolean;
  activeNodeId: string | null;
  logs: ExecutionLogStep[];
  finalState: Record<string, any> | null;
  error: string | null;
  onExecute: (initialState: Record<string, any>) => void;
  onClose: () => void;
}

export const ExecutionDrawer: React.FC<ExecutionDrawerProps> = ({
  graphSpec,
  isExecuting,
  activeNodeId,
  logs,
  finalState,
  error,
  onExecute,
  onClose,
}) => {
  const [initialStateJson, setInitialStateJson] = useState<string>(
    JSON.stringify(
      {
        user_input: "My password is not working and I need help logging in.",
      },
      null,
      2
    )
  );

  const [inputError, setInputError] = useState<string | null>(null);

  const handleStartExecution = () => {
    setInputError(null);
    try {
      const parsed = JSON.parse(initialStateJson);
      onExecute(parsed);
    } catch (err: any) {
      setInputError("Invalid JSON syntax in Initial State input.");
    }
  };

  return (
    <div className="w-[450px] bg-slate-900/95 border-l border-slate-800 p-5 flex flex-col justify-between backdrop-blur-xl shadow-2xl z-30 overflow-hidden font-sans">
      <div className="flex flex-col h-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Play className="w-4 h-4 fill-cyan-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm">Run Workflow Graph</h3>
              <p className="text-xs text-slate-400">Live LangGraph Engine Streaming Execution</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto space-y-5 pr-1">
          {/* Initial State Input Form */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center justify-between">
              <span>Initial State Payload (JSON)</span>
              <span className="text-[11px] text-slate-500 font-mono">http://127.0.0.1:8000</span>
            </label>

            <textarea
              rows={4}
              value={initialStateJson}
              onChange={(e) => setInitialStateJson(e.target.value)}
              disabled={isExecuting}
              placeholder='{ "user_input": "..." }'
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 disabled:opacity-50 resize-none"
            />

            {inputError && (
              <p className="text-[11px] text-rose-400 mt-1 font-mono">{inputError}</p>
            )}

            <button
              onClick={handleStartExecution}
              disabled={isExecuting}
              className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all"
            >
              {isExecuting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> Executing Graph...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-slate-950" /> Start Real-Time Execution
                </>
              )}
            </button>
          </div>

          {/* Active Node Progress */}
          {isExecuting && activeNodeId && (
            <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center gap-3 animate-pulse">
              <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin shrink-0" />
              <div>
                <div className="text-xs font-bold text-cyan-300">Currently Executing Node</div>
                <div className="text-xs font-mono text-slate-200">{activeNodeId}</div>
              </div>
            </div>
          )}

          {/* Error Card */}
          {error && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-400">
                <AlertCircle className="w-4 h-4" /> Execution Error
              </div>
              <p className="text-xs font-mono break-words leading-relaxed">{error}</p>
            </div>
          )}

          {/* Final State Output */}
          {finalState && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> Execution Completed Successfully
              </div>
              <div className="text-xs font-semibold text-slate-300">Final Accumulated State:</div>
              <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                {JSON.stringify(finalState, null, 2)}
              </pre>
            </div>
          )}

          {/* Live Event Trace Log */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-slate-400" /> Streamed Step Logs ({logs.length})
              </span>
            </div>

            {logs.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-slate-800 rounded-xl text-xs text-slate-500 font-mono">
                Click 'Start Real-Time Execution' to stream step events.
              </div>
            ) : (
              <div className="space-y-3">
                {logs.map((log, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs pb-1.5 border-b border-slate-900">
                      <span className="font-bold text-cyan-400 font-mono flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" /> Step {idx + 1}: '{log.nodeId}'
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">{log.timestamp}</span>
                    </div>

                    <div className="text-[11px] text-slate-400 font-mono">
                      <span className="text-purple-400">State Update:</span>{' '}
                      {JSON.stringify(log.stateUpdate)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
