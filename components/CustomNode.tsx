'use client';

import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Sparkles, Split, Wrench, UserCheck, Flag, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { CustomNodeData, NodeType } from '@/types/schema';

const NODE_META: Record<NodeType, { label: string; icon: React.ElementType; gradient: string; border: string; badge: string }> = {
  llm: {
    label: 'LLM Node',
    icon: Sparkles,
    gradient: 'from-purple-900/40 via-indigo-900/30 to-purple-950/40',
    border: 'border-purple-500/50 shadow-purple-500/10',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  },
  condition: {
    label: 'Condition Node',
    icon: Split,
    gradient: 'from-emerald-900/40 via-teal-900/30 to-emerald-950/40',
    border: 'border-emerald-500/50 shadow-emerald-500/10',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  },
  tool: {
    label: 'Tool Node',
    icon: Wrench,
    gradient: 'from-amber-900/40 via-orange-900/30 to-amber-950/40',
    border: 'border-amber-500/50 shadow-amber-500/10',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  },
  human_input: {
    label: 'Human Input Node',
    icon: UserCheck,
    gradient: 'from-rose-900/40 via-pink-900/30 to-rose-950/40',
    border: 'border-rose-500/50 shadow-rose-500/10',
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  },
};

export const CustomNode = memo(({ id, data, selected }: NodeProps) => {
  const nodeData = data as unknown as CustomNodeData & { errorMessage?: string };
  const nodeType = (nodeData.nodeType || 'llm') as NodeType;
  const meta = NODE_META[nodeType] || NODE_META.llm;
  const Icon = meta.icon;

  const isExecuting = Boolean(nodeData.isExecuting);
  const isCompleted = Boolean(nodeData.isCompleted);
  const hasError = Boolean(nodeData.hasError);

  // Dynamic Ring & Border State Calculation
  let ringClasses = '';
  if (hasError) {
    ringClasses = 'ring-4 ring-rose-500 ring-offset-2 ring-offset-slate-950 border-rose-500 shadow-rose-500/40';
  } else if (isExecuting) {
    ringClasses = 'ring-4 ring-cyan-400 ring-offset-2 ring-offset-slate-950 border-cyan-400 animate-pulse shadow-cyan-500/40';
  } else if (isCompleted) {
    ringClasses = 'ring-2 ring-emerald-500/80 border-emerald-500/70 shadow-emerald-500/20';
  } else if (selected) {
    ringClasses = 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950 scale-[1.02]';
  }

  return (
    <div
      className={`relative min-w-[240px] max-w-[280px] rounded-xl border bg-gradient-to-br ${meta.gradient} p-4 shadow-xl backdrop-blur-md transition-all duration-300 ${
        meta.border
      } ${ringClasses}`}
    >
      {/* Target Handle (Input) */}
      <Handle
        type="target"
        position={Position.Top}
        className="!h-3 !w-3 !bg-slate-400 hover:!bg-cyan-400 !border-2 !border-slate-900 transition-all"
      />

      {/* Execution Status Badges */}
      {isExecuting && (
        <div className="absolute -top-3 right-3 flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/40 animate-bounce">
          <RefreshCw className="w-3 h-3 animate-spin" /> RUNNING
        </div>
      )}

      {hasError && (
        <div className="absolute -top-3 right-3 flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-500 text-white shadow-md shadow-rose-500/40">
          <AlertTriangle className="w-3 h-3" /> FAILED
        </div>
      )}

      {isCompleted && !isExecuting && !hasError && (
        <div className="absolute -top-3 right-3 flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 backdrop-blur-md">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> DONE
        </div>
      )}

      {/* Node Header */}
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg border ${meta.badge}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {meta.label}
            </div>
            <div className="text-sm font-bold text-slate-100 font-mono">
              {id}
            </div>
          </div>
        </div>

        {nodeData.isEntryPoint && (
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            <Flag className="w-3 h-3" /> ENTRY
          </span>
        )}
      </div>

      {/* Summary Preview */}
      <div className="mt-3 pt-2 border-t border-slate-700/50 text-xs text-slate-300 space-y-1 font-mono">
        {nodeType === 'llm' && (
          <>
            <div className="truncate text-slate-400">Model: <span className="text-slate-200">{String(nodeData.config?.model_name || 'gpt-4o-mini')}</span></div>
            <div className="truncate text-slate-400">Output: <span className="text-purple-300 font-semibold">{String(nodeData.config?.output_key || 'response')}</span></div>
          </>
        )}
        {nodeType === 'condition' && (
          <>
            <div className="truncate text-slate-400">Key: <span className="text-emerald-300 font-semibold">{String(nodeData.config?.state_key || 'category')}</span></div>
            <div className="truncate text-slate-400">Routes: <span className="text-slate-200">{Object.keys(nodeData.config?.mappings || {}).length} mapped</span></div>
          </>
        )}
        {nodeType === 'tool' && (
          <>
            <div className="truncate text-slate-400">Action: <span className="text-amber-300">{String(nodeData.config?.action || 'api_fetch')}</span></div>
            <div className="truncate text-slate-400">Output: <span className="text-slate-200">{String(nodeData.config?.output_key || 'tool_output')}</span></div>
          </>
        )}
        {nodeType === 'human_input' && (
          <div className="truncate text-slate-400">Prompt: <span className="text-rose-300">{String(nodeData.config?.prompt_message || 'Review')}</span></div>
        )}
      </div>

      {/* Node Error Banner on Card */}
      {hasError && nodeData.errorMessage && (
        <div className="mt-3 p-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-[11px] font-mono text-rose-300 break-words">
          <div className="font-bold text-rose-400 flex items-center gap-1 mb-0.5">
            <AlertTriangle className="w-3 h-3 shrink-0" /> Execution Failure:
          </div>
          {nodeData.errorMessage}
        </div>
      )}

      {/* Source Handle (Output) */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-3 !w-3 !bg-cyan-400 hover:!bg-cyan-300 !border-2 !border-slate-900 transition-all"
      />
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
