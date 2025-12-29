
import React, { useRef, useEffect } from 'react';

interface CanvasAreaProps {
  content: string;
  onUpdate: (val: string) => void;
}

const CanvasArea: React.FC<CanvasAreaProps> = ({ content, onUpdate }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [content]);

  const highlightVariables = (text: string) => {
    // Basic regex for {{variable}} matching
    const parts = text.split(/(\{\{[^{}]+\}\})/g);
    return parts.map((part, i) => {
      if (part.startsWith('{{') && part.endsWith('}}')) {
        return <span key={i} className="text-cyan-400 font-bold bg-cyan-400/10 px-1 rounded">{part}</span>;
      }
      return part;
    });
  };

  return (
    <div className="flex-1 bg-slate-900/40 rounded-2xl border border-slate-800 relative group overflow-hidden glass">
      {/* Editor Surface */}
      <div className="absolute inset-0 p-8 font-mono text-lg leading-relaxed text-transparent pointer-events-none whitespace-pre-wrap select-none break-words">
        {highlightVariables(content)}
      </div>
      
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => onUpdate(e.target.value)}
        className="absolute inset-0 w-full h-full bg-transparent p-8 font-mono text-lg leading-relaxed text-slate-300 focus:outline-none resize-none break-words whitespace-pre-wrap custom-scrollbar z-10"
        placeholder="Start engineering your prompt here..."
      />

      {/* Status Bar */}
      <div className="absolute bottom-4 right-6 flex items-center gap-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest z-20">
        <span>{content.length} characters</span>
        <span>{content.split(/\s+/).filter(Boolean).length} words</span>
        <div className="flex items-center gap-1 text-cyan-500 font-bold">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></div>
          Live Sync
        </div>
      </div>
    </div>
  );
};

export default CanvasArea;
