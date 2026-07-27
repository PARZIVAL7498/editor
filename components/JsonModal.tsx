'use client';

import React, { useState } from 'react';
import { X, Copy, Download, Upload, Check, AlertCircle } from 'lucide-react';
import { GraphSpec } from '@/types/schema';

interface JsonModalProps {
  mode: 'export' | 'import';
  exportData?: GraphSpec;
  onImport?: (spec: GraphSpec) => void;
  onClose: () => void;
}

export const JsonModal: React.FC<JsonModalProps> = ({
  mode,
  exportData,
  onImport,
  onClose,
}) => {
  const [jsonText, setJsonText] = useState<string>(
    mode === 'export' && exportData ? JSON.stringify(exportData, null, 2) : ''
  );
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `graph_spec_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setJsonText(content);
      setError(null);
    };
    reader.readAsText(file);
  };

  const handleImportSubmit = () => {
    setError(null);
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed.nodes || !Array.isArray(parsed.nodes)) {
        throw new Error("Invalid GraphSpec: missing required 'nodes' array.");
      }
      if (!parsed.entry_point) {
        throw new Error("Invalid GraphSpec: missing required 'entry_point' field.");
      }
      if (onImport) {
        onImport(parsed as GraphSpec);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || 'Invalid JSON syntax');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg border ${mode === 'export' ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'}`}>
              {mode === 'export' ? <Download className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                {mode === 'export' ? 'Export GraphSpec JSON' : 'Import GraphSpec JSON'}
              </h3>
              <p className="text-xs text-slate-400">
                {mode === 'export' ? 'JSON schema format matching Python backend' : 'Load GraphSpec JSON file onto canvas'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Import File Upload */}
        {mode === 'import' && (
          <div className="mb-3 flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">
              Paste JSON or upload file:
            </label>
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="text-xs text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700 cursor-pointer"
            />
          </div>
        )}

        {/* Text Area */}
        <textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          readOnly={mode === 'export'}
          rows={16}
          placeholder="Paste GraphSpec JSON here..."
          className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-400 focus:outline-none focus:border-cyan-500 resize-none"
        />

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-800">
          <div className="text-xs text-slate-500 font-mono">
            {mode === 'export' && exportData ? `${exportData.nodes.length} Nodes | ${exportData.edges.length} Edges` : ''}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            >
              Close
            </button>

            {mode === 'export' ? (
              <>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
                  {copied ? 'Copied!' : 'Copy JSON'}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950"
                >
                  <Download className="w-4 h-4" /> Download .json
                </button>
              </>
            ) : (
              <button
                onClick={handleImportSubmit}
                disabled={!jsonText.trim()}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 disabled:opacity-40"
              >
                <Upload className="w-4 h-4" /> Import Schema onto Canvas
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
