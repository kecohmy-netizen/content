
import React, { useState } from 'react';
import CanvasArea from './CanvasArea';
import ConfigPanel from './ConfigPanel';
import AICompanions from './AICompanions';
import OptimizationEngine from './OptimizationEngine';
import { Prompt } from '../types';

interface PromptEditorProps {
  prompt: Prompt;
  setPrompt: (p: Prompt) => void;
}

const PromptEditor: React.FC<PromptEditorProps> = ({ prompt, setPrompt }) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedVersion, setOptimizedVersion] = useState<string | null>(null);

  const handleOptimization = (newContent: string) => {
    setOptimizedVersion(newContent);
    setIsOptimizing(true);
  };

  const handleApplyOptimization = () => {
    if (optimizedVersion) {
      setPrompt({ ...prompt, content: optimizedVersion });
      setIsOptimizing(false);
      setOptimizedVersion(null);
    }
  };

  return (
    <div className="flex h-full w-full relative">
      {/* Left Canvas Area */}
      <div className="flex-1 flex flex-col p-8 gap-6 relative">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-2xl font-bold">Canvas</h2>
            <p className="text-slate-500 text-sm">Draft, test, and inject variables into your prompt flow.</p>
          </div>
          <button 
            onClick={() => handleOptimization("Refined content: You are a professional AI consultant specialized in the Opal framework...")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-sm font-bold transition-all shadow-lg shadow-purple-500/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Auto-Refine
          </button>
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <CanvasArea 
            content={prompt.content} 
            onUpdate={(val) => setPrompt({...prompt, content: val})} 
          />
        </div>

        {/* Floating AI Companions */}
        <AICompanions currentText={prompt.content} />
      </div>

      {/* Right Config Panel */}
      <ConfigPanel config={prompt.config} setConfig={(cfg) => setPrompt({...prompt, config: cfg})} />

      {/* Optimization Overlay */}
      {isOptimizing && optimizedVersion && (
        <OptimizationEngine 
          original={prompt.content} 
          refined={optimizedVersion} 
          onClose={() => setIsOptimizing(false)}
          onApply={handleApplyOptimization}
        />
      )}
    </div>
  );
};

export default PromptEditor;
