'use client';

import React, { useEffect, useState } from 'react';
import { X, FolderOpen, Layers, Trash2, ArrowRight, RefreshCw } from 'lucide-react';
import { GraphSpec } from '@/types/schema';

interface SavedGraphItem {
  id: string;
  name: string;
  node_count: number;
  created_at: string;
  updated_at: string;
}

interface SavedGraphsDrawerProps {
  onLoadGraph: (graphId: string, name: string, spec: GraphSpec) => void;
  onClose: () => void;
}

export const SavedGraphsDrawer: React.FC<SavedGraphsDrawerProps> = ({
  onLoadGraph,
  onClose,
}) => {
  const [graphs, setGraphs] = useState<SavedGraphItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGraphs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://127.0.0.1:8000/graphs');
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      setGraphs(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load saved graphs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraphs();
  }, []);

  const handleSelectGraph = async (id: string) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/graphs/${id}`);
      if (!res.ok) throw new Error('Failed to fetch graph detail');
      const data = await res.json();
      onLoadGraph(data.id, data.name, data.spec);
      onClose();
    } catch (err: any) {
      alert(`Error loading graph: ${err.message}`);
    }
  };

  const handleDeleteGraph = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete '${name}'?`)) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/graphs/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete graph');
      setGraphs((prev) => prev.filter((g) => g.id !== id));
    } catch (err: any) {
      alert(`Error deleting graph: ${err.message}`);
    }
  };

  return (
    <div className="w-96 bg-slate-900/95 border-l border-slate-800 p-5 flex flex-col justify-between backdrop-blur-xl shadow-2xl z-30 overflow-y-auto">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">Saved Workflows</h3>
              <p className="text-xs text-slate-400">Load graph schema from database</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400">
            <RefreshCw className="w-6 h-6 animate-spin text-cyan-400 mb-2" />
            <span className="text-xs font-mono">Fetching saved graphs...</span>
          </div>
        ) : error ? (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        ) : graphs.length === 0 ? (
          <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl text-xs text-slate-500 font-mono">
            No saved graphs found in database.
          </div>
        ) : (
          <div className="space-y-3">
            {graphs.map((g) => (
              <div
                key={g.id}
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between group"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                    {g.name}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3 h-3 text-cyan-500" /> {g.node_count} nodes
                    </span>
                    <span>•</span>
                    <span>{new Date(g.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleSelectGraph(g.id)}
                    className="p-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all"
                    title="Load Graph onto Canvas"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDeleteGraph(g.id, g.name)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-500 hover:text-rose-400 border border-slate-700 transition-all"
                    title="Delete Graph"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
