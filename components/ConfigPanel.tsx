'use client';

import React from 'react';
import { Node } from '@xyflow/react';
import { X, Sparkles, Split, Wrench, UserCheck, Flag, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { CustomNodeData, NodeType } from '@/types/schema';

interface ConfigPanelProps {
  node: Node | null;
  entryPoint: string;
  onClose: () => void;
  onUpdateConfig: (nodeId: string, newConfig: Record<string, any>) => void;
  onSetEntryPoint: (nodeId: string) => void;
  onDeleteNode: (nodeId: string) => void;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({
  node,
  entryPoint,
  onClose,
  onUpdateConfig,
  onSetEntryPoint,
  onDeleteNode,
}) => {
  if (!node) return null;

  const data = node.data as unknown as CustomNodeData;
  const nodeType = (data.nodeType || 'llm') as NodeType;
  const config = data.config || {};
  const isEntry = entryPoint === node.id;

  const handleChange = (field: string, value: any) => {
    const updated = { ...config, [field]: value };
    onUpdateConfig(node.id, updated);
  };

  const handleRuleChange = (index: number, key: string, value: string) => {
    const rules = [...(config.rules || [])];
    rules[index] = { ...rules[index], [key]: value };
    handleChange('rules', rules);
  };

  const handleAddRule = () => {
    const rules = [...(config.rules || []), { contains: '', target: '' }];
    handleChange('rules', rules);
  };

  const handleRemoveRule = (index: number) => {
    const rules = [...(config.rules || [])];
    rules.splice(index, 1);
    handleChange('rules', rules);
  };

  return (
    <div className="w-96 bg-slate-900/95 border-l border-slate-800 p-5 flex flex-col justify-between backdrop-blur-xl shadow-2xl z-20 overflow-y-auto">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 font-mono text-cyan-400 font-bold text-sm">
              {node.id}
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {nodeType} config
              </div>
              <div className="text-sm font-bold text-slate-100">{data.label}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Entry Point Toggle */}
        <div className="mb-6 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flag className={`w-4 h-4 ${isEntry ? 'text-emerald-400' : 'text-slate-500'}`} />
            <div>
              <div className="text-xs font-semibold text-slate-200">Start Entry Point</div>
              <div className="text-[11px] text-slate-400">First node executed in workflow</div>
            </div>
          </div>
          <button
            onClick={() => onSetEntryPoint(node.id)}
            disabled={isEntry}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              isEntry
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                : 'bg-slate-700 hover:bg-emerald-600 text-slate-200 hover:text-white'
            }`}
          >
            {isEntry ? 'ACTIVE ENTRY' : 'SET AS ENTRY'}
          </button>
        </div>

        {/* Dynamic Form per Node Type */}
        <div className="space-y-4">
          {/* LLM Node Form */}
          {nodeType === 'llm' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Model Name
                </label>
                <select
                  value={config.model_name || 'gpt-4o-mini'}
                  onChange={(e) => handleChange('model_name', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="gpt-4o-mini">gpt-4o-mini</option>
                  <option value="gpt-4o">gpt-4o</option>
                  <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>
                  <option value="claude-3-5-sonnet">claude-3-5-sonnet</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Prompt Template <span className="text-slate-500 font-normal">(use &#123;state_key&#125;)</span>
                </label>
                <textarea
                  rows={4}
                  value={config.prompt_template || ''}
                  onChange={(e) => handleChange('prompt_template', e.target.value)}
                  placeholder="e.g. Answer query: {user_input}"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Output State Key
                </label>
                <input
                  type="text"
                  value={config.output_key || ''}
                  onChange={(e) => handleChange('output_key', e.target.value)}
                  placeholder="e.g. response"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Temperature: <span className="text-cyan-400">{config.temperature ?? 0.0}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={config.temperature ?? 0.0}
                  onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Mock Response <span className="text-slate-500 font-normal">(for keyless offline tests)</span>
                </label>
                <input
                  type="text"
                  value={config.mock_response || ''}
                  onChange={(e) => handleChange('mock_response', e.target.value)}
                  placeholder="e.g. Test output response..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </>
          )}

          {/* Condition Node Form */}
          {nodeType === 'condition' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  State Key to Inspect
                </label>
                <input
                  type="text"
                  value={config.state_key || ''}
                  onChange={(e) => handleChange('state_key', e.target.value)}
                  placeholder="e.g. user_input or category"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Output Category State Key
                </label>
                <input
                  type="text"
                  value={config.output_key || ''}
                  onChange={(e) => handleChange('output_key', e.target.value)}
                  placeholder="e.g. category"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Default Value
                </label>
                <input
                  type="text"
                  value={config.default_val || ''}
                  onChange={(e) => handleChange('default_val', e.target.value)}
                  placeholder="e.g. general"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Matching Rules */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-300">
                    Matching Rules
                  </label>
                  <button
                    onClick={handleAddRule}
                    className="flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Rule
                  </button>
                </div>

                <div className="space-y-2">
                  {(config.rules || []).map((rule: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800">
                      <input
                        type="text"
                        placeholder="Contains term..."
                        value={rule.contains || ''}
                        onChange={(e) => handleRuleChange(idx, 'contains', e.target.value)}
                        className="flex-1 bg-transparent text-xs font-mono text-slate-200 focus:outline-none"
                      />
                      <span className="text-xs text-slate-500">→</span>
                      <input
                        type="text"
                        placeholder="Target category..."
                        value={rule.target || ''}
                        onChange={(e) => handleRuleChange(idx, 'target', e.target.value)}
                        className="w-24 bg-transparent text-xs font-mono text-emerald-400 focus:outline-none"
                      />
                      <button
                        onClick={() => handleRemoveRule(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Tool Node Form */}
          {nodeType === 'tool' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Tool Action Name
                </label>
                <input
                  type="text"
                  value={config.action || ''}
                  onChange={(e) => handleChange('action', e.target.value)}
                  placeholder="e.g. api_fetch, web_search, database_query"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Output State Key
                </label>
                <input
                  type="text"
                  value={config.output_key || ''}
                  onChange={(e) => handleChange('output_key', e.target.value)}
                  placeholder="e.g. tool_output"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </>
          )}

          {/* Human Input Node Form */}
          {nodeType === 'human_input' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Prompt Message for Human
                </label>
                <textarea
                  rows={3}
                  value={config.prompt_message || ''}
                  onChange={(e) => handleChange('prompt_message', e.target.value)}
                  placeholder="e.g. Please approve the calculated plan before continuing."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Output State Key
                </label>
                <input
                  type="text"
                  value={config.output_key || ''}
                  onChange={(e) => handleChange('output_key', e.target.value)}
                  placeholder="e.g. human_feedback"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Delete Node Footer */}
      <div className="pt-4 mt-6 border-t border-slate-800">
        <button
          onClick={() => onDeleteNode(node.id)}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold transition-all"
        >
          <Trash2 className="w-4 h-4" /> Delete Node
        </button>
      </div>
    </div>
  );
};
