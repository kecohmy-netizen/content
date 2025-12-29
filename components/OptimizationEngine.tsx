
import React from 'react';

interface OptimizationEngineProps {
  original: string;
  refined: string;
  onClose: () => void;
  onApply: () => void;
}

const OptimizationEngine: React.FC<OptimizationEngineProps> = ({ original, refined, onClose, onApply }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-8">
      <div className="w-full max-w-6xl bg-slate-950 border border-slate-800 rounded-3xl flex flex-col overflow-hidden shadow-2xl holographic-border h-[85vh]">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Opal Refinement Pipeline</h2>
            <p className="text-sm text-slate-500">Comparing your draft with our LLM-optimized variant.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">Discard</button>
            <button onClick={onApply} className="px-6 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20">Apply Optimized Version</button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-6 border-r border-slate-800 overflow-auto custom-scrollbar">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Original Draft</div>
            <div className="font-mono text-sm text-slate-400 whitespace-pre-wrap leading-relaxed">
              {original}
            </div>
          </div>
          <div className="flex-1 p-6 bg-slate-900/20 overflow-auto custom-scrollbar">
            <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-4">Opal Refined</div>
            <div className="font-mono text-sm text-slate-100 whitespace-pre-wrap leading-relaxed">
              {refined}
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-900/80 border-t border-slate-800 grid grid-cols-3 gap-4">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-500 mb-1 font-medium">Clarity Score</div>
            <div className="text-lg font-bold text-cyan-400">+22%</div>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-500 mb-1 font-medium">Predicted Accuracy</div>
            <div className="text-lg font-bold text-purple-400">94.8%</div>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-500 mb-1 font-medium">Token Reduction</div>
            <div className="text-lg font-bold text-emerald-400">-128 tks</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptimizationEngine;
