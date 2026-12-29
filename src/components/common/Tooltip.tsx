import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

interface TooltipProps {
  term: string;
  explanation: string;
  children?: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({ term, explanation, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <span 
      className="relative inline-flex items-center gap-1 cursor-help group"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children || <span className="underline decoration-dotted decoration-text-muted text-text-primary">{term}</span>}
      <HelpCircle className="w-3.5 h-3.5 text-text-muted hover:text-accent-muted transition-colors inline" />

      {visible && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2.5 rounded-lg bg-bg-elevated border border-white/10 text-xs text-text-secondary leading-relaxed shadow-soft z-50 pointer-events-none animate-fade-in font-normal">
          <strong className="block text-text-primary font-semibold mb-0.5">{term}</strong>
          {explanation}
        </span>
      )}
    </span>
  );
};
