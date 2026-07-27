'use client';

import React from 'react';
import { Sparkles, Split, Wrench, UserCheck, Layers, HelpCircle } from 'lucide-react';
import { NodeType } from '@/types/schema';

const PALETTE_ITEMS: { type: NodeType; title: string; desc: string; icon: React.ElementType; color: string }[] = [
  {
    type: 'llm',
    title: 'LLM Node',
    desc: 'Prompt template & LLM call via OpenAI',
    icon: Sparkles,
    color: 'bg-purple-500/10 border-purple-500/30 text-purple-400 hover:border-purple-500 hover:bg-purple-500/20',
  },
  {
    type: 'condition',
    title: 'Condition Node',
    desc: 'Evaluates state & branches workflow',
    icon: Split,
    color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:border-emerald-500 hover:bg-emerald-500/20',
  },
  {
    type: 'tool',
    title: 'Tool Node',
    desc: 'Invokes action or external tool',
    icon: Wrench,
    color: 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:border-amber-500 hover:bg-amber-500/20',
  },
  {
    type: 'human_input',
    title: 'Human Input',
    desc: 'Human-in-the-loop validation step',
    icon: UserCheck,
    color: 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:border-rose-500 hover:bg-rose-500/20',
  },
];

export const Sidebar: React.FC = () => {
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-72 bg-slate-900/90 border-r border-slate-800 p-4 flex flex-col justify-between backdrop-blur-md">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Layers className="w-5 h-5 text-cyan-400" />
          <h2 className="font-bold text-slate-100 text-lg tracking-tight">Node Palette</h2>
        </div>

        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          Drag node types onto the canvas to construct your workflow graph.
        </p>

        <div className="space-y-3">
          {PALETTE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.type}
                draggable
                onDragStart={(e) => onDragStart(e, item.type)}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-grab active:cursor-grabbing transition-all duration-200 ${item.color} shadow-lg`}
              >
                <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-700/50 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-200">{item.title}</div>
                  <div className="text-[11px] text-slate-400 leading-normal">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-500 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 text-slate-400" />
        <span>Canvas auto-generates IDs & default config</span>
      </div>
    </aside>
  );
};
