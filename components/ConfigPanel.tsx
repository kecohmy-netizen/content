
import React from 'react';
import { PromptConfig, ModelType } from '../types';

interface ConfigPanelProps {
  config: PromptConfig;
  setConfig: (c: PromptConfig) => void;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, setConfig }) => {
  return (
    <div className="w-80 border-l border-slate-800 bg-slate-950/50 p-6 flex flex-col gap-8 custom-scrollbar overflow-y-auto">
      <div>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Model Intelligence</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-500 mb-2 block">Engine Selection</label>
            <select 
              value={config.model}
              onChange={(e) => setConfig({...config, model: e.target.value as ModelType})}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none transition-colors"
            >
              <option value={ModelType.GEMINI_3_PRO}>Gemini 3 Pro (Complex Reasoning)</option>
              <option value={ModelType.GEMINI_3_FLASH}>Gemini 3 Flash (High Speed)</option>
              <option value={ModelType.GEMINI_2_5_FLASH}>Gemini 2.5 Flash (Legacy)</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Hyperparameters</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-500">Temperature</label>
              <span className="text-cyan-400 font-mono font-bold">{config.temperature}</span>
            </div>
            <input 
              type="range" min="0" max="1" step="0.01" 
              value={config.temperature}
              onChange={(e) => setConfig({...config, temperature: parseFloat(e.target.value)})}
              className="w-full accent-cyan-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" 
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-500">Top P</label>
              <span className="text-cyan-400 font-mono font-bold">{config.topP}</span>
            </div>
            <input 
              type="range" min="0" max="1" step="0.01" 
              value={config.topP}
              onChange={(e) => setConfig({...config, topP: parseFloat(e.target.value)})}
              className="w-full accent-cyan-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" 
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-500">Max Tokens</label>
              <span className="text-cyan-400 font-mono font-bold">{config.maxOutputTokens}</span>
            </div>
            <input 
              type="range" min="1" max="4096" step="128" 
              value={config.maxOutputTokens}
              onChange={(e) => setConfig({...config, maxOutputTokens: parseInt(e.target.value)})}
              className="w-full accent-cyan-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" 
            />
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800">
          <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-1">Estimated Cost</div>
          <div className="text-lg font-mono font-bold text-slate-100">$0.0004 <span className="text-xs text-slate-500 font-normal">/ run</span></div>
        </div>
      </div>
    </div>
  );
};

export default ConfigPanel;
