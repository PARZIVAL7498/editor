'use client';

import React, { useEffect, useState } from 'react';
import { X, Clock, CheckCircle2, AlertCircle, RefreshCw, Terminal, Layers } from 'lucide-react';

interface RunSummary {
  id: string;
  graph_id: string | null;
  status: string;
  step_count: number;
  error: string | null;
  started_at: string;
  completed_at: string | null;
}

interface RunDetail {
  id: string;
  status: string;
  initial_state: Record<string, any>;
  final_state: Record<string, any>;
  node_logs: Array<{
    node_id: string;
    state_update: Record<string, any>;
    accumulated_state: Record<string, any>;
    timestamp: string;
  }>;
  error: string | null;
  started_at: string;
  completed_at: string | null;
}

interface RunHistoryDrawerProps {
  graphId: string | null;
  graphName: string;
  onClose: () => void;
}

export const RunHistoryDrawer: React.FC<RunHistoryDrawerProps> = ({
  graphId,
  graphName,
  onClose,
}) => {
  const [runs, setRuns] = useState<RunSummary[]>([]);
  const [selectedRun, setSelectedRun] = useState<RunDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingDetail, setLoadingDetail] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRuns = async () => {
    if (!graphId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://127.0.0.1:8000/graphs/${graphId}/runs`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      setRuns(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load run history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRuns();
  }, [graphId]);

  const handleSelectRun = async (runId: string) => {
    setLoadingDetail(true);
    try {
      const res = await fetch(`http://127.0.0.1:8000/runs/${runId}`);
      if (!res.ok) throw new Error('Failed to fetch run details');
      const data = await res.json();
      setSelectedRun(data);
    } catch (err: any) {
      alert(`Error loading run details: ${err.message}`);
    } finally {
      setLoadingDetail(false);
    }
  };

  return (
    <div className="w-[450px] bg-slate-900/95 border-l border-slate-800 p-5 flex flex-col justify-between backdrop-blur-xl shadow-2xl z-30 overflow-hidden font-sans">
      <div className="flex flex-col h-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm">Run History</h3>
              <p className="text-xs text-slate-400 font-mono">{graphName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Detail Inspector View */}
        {selectedRun ? (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            <button
              onClick={() => setSelectedRun(null)}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 mb-2"
            >
              ← Back to Runs List
            </button>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 font-mono">Run: {selectedRun.id.slice(0, 8)}...</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    selectedRun.status === 'completed'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                  }`}
                >
                  {selectedRun.status.toUpperCase()}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                Started: {new Date(selectedRun.started_at).toLocaleString()}
              </div>
            </div>

            {/* Error banner if failed */}
            {selectedRun.error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono">
                <div className="font-bold flex items-center gap-1 mb-1">
                  <AlertCircle className="w-4 h-4 text-rose-400" /> Error:
                </div>
                {selectedRun.error}
              </div>
            )}

            {/* Initial & Final State */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-300">Initial State Payload:</div>
              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300 overflow-x-auto">
                {JSON.stringify(selectedRun.initial_state, null, 2)}
              </pre>

              {selectedRun.final_state && (
                <>
                  <div className="text-xs font-semibold text-slate-300 mt-3">Final Accumulated State:</div>
                  <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                    {JSON.stringify(selectedRun.final_state, null, 2)}
                  </pre>
                </>
              )}
            </div>

            {/* Step Timeline */}
            <div>
              <div className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-slate-400" /> Recorded Step Timeline ({selectedRun.node_logs.length})
              </div>
              <div className="space-y-2.5">
                {selectedRun.node_logs.map((log, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-900 font-mono">
                      <span className="font-bold text-cyan-400 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" /> Step {idx + 1}: '{log.node_id}'
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      <span className="text-purple-300">Update:</span> {JSON.stringify(log.state_update)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Runs Summary List View */
          <div className="flex-1 overflow-y-auto pr-1">
            {!graphId ? (
              <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl text-xs text-slate-500 font-mono">
                Save or load a graph to view persistent run history.
              </div>
            ) : loading || loadingDetail ? (
              <div className="flex flex-col items-center justify-center p-12 text-slate-400">
                <RefreshCw className="w-6 h-6 animate-spin text-cyan-400 mb-2" />
                <span className="text-xs font-mono">Fetching run history...</span>
              </div>
            ) : error ? (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {error}
              </div>
            ) : runs.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl text-xs text-slate-500 font-mono">
                No past runs recorded for this graph yet.
              </div>
            ) : (
              <div className="space-y-3">
                {runs.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => handleSelectRun(r.id)}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            r.status === 'completed' ? 'bg-emerald-400' : 'bg-rose-400'
                          }`}
                        />
                        <span className="text-xs font-bold text-slate-200 font-mono group-hover:text-cyan-400">
                          Run {r.id.slice(0, 8)}...
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {r.step_count} steps • {new Date(r.started_at).toLocaleString()}
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        r.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
