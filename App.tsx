
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import PromptEditor from './components/PromptEditor';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import { Prompt, ModelType } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'editor' | 'analytics'>('editor');
  const [currentPrompt, setCurrentPrompt] = useState<Prompt>({
    id: '1',
    title: 'New Customer Support Agent',
    description: 'A professional and empathetic support persona.',
    content: 'You are an elite customer support representative for Opal AI. Your tone is helpful, sophisticated, and concise. \n\nContext: {{user_query}}\n\nRespond to the user with elegance.',
    tags: ['Customer Service', 'Gemini Optimized'],
    lastEdited: new Date().toISOString(),
    config: {
      temperature: 0.7,
      topP: 0.9,
      maxOutputTokens: 1024,
      model: ModelType.GEMINI_3_PRO
    }
  });

  return (
    <div className="flex h-screen w-full bg-void text-slate-100 overflow-hidden">
      {/* Global Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Viewport */}
      <main className="flex-1 relative flex flex-col h-full overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-slate-800 bg-slate-900/40 glass z-20">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-opal-start bg-clip-text text-transparent">
              {activeTab === 'editor' ? 'Prompt Canvas' : 'Workspace Insights'}
            </h1>
            <div className="h-4 w-px bg-slate-700 mx-2" />
            <span className="text-slate-400 text-sm font-medium">{currentPrompt.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-1.5 rounded-lg border border-slate-700 text-sm font-medium hover:bg-slate-800 transition-colors">
              Share
            </button>
            <button className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-sm font-bold shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 transition-all">
              Save Changes
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto custom-scrollbar">
          {activeTab === 'editor' ? (
            <PromptEditor prompt={currentPrompt} setPrompt={setCurrentPrompt} />
          ) : (
            <AnalyticsDashboard />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
