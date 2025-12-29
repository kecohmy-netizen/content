
import React from 'react';

interface AICompanionsProps {
  currentText: string;
}

const AICompanions: React.FC<AICompanionsProps> = ({ currentText }) => {
  const suggestions = [
    { label: "Role Definition", text: "Explicitly state the AI's role for better alignment." },
    { label: "Token Efficiency", text: "Remove conversational filler to save up to 15% tokens." },
    { label: "Variable Validation", text: "Consider adding default values for {{user_query}}." }
  ];

  return (
    <div className="absolute right-12 bottom-12 w-72 space-y-3 z-20 pointer-events-none">
      {suggestions.map((s, i) => (
        <div 
          key={i} 
          className="pointer-events-auto group p-4 bg-slate-900/90 border border-slate-800 rounded-xl shadow-2xl glass transform transition-all hover:-translate-y-1 cursor-help"
          style={{ animationDelay: `${i * 150}ms` }}
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">{s.label}</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors">
            {s.text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AICompanions;
