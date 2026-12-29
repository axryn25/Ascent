import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts } = useApp();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => {
        let Icon = CheckCircle2;
        let borderClass = 'border-emerald-500/30 bg-surface-900/95 text-emerald-300';
        if (toast.type === 'error') {
          Icon = AlertCircle;
          borderClass = 'border-rose-500/30 bg-surface-900/95 text-rose-300';
        } else if (toast.type === 'warning') {
          Icon = AlertTriangle;
          borderClass = 'border-amber-500/30 bg-surface-900/95 text-amber-300';
        } else if (toast.type === 'info') {
          Icon = Info;
          borderClass = 'border-cyan-500/30 bg-surface-900/95 text-cyan-300';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-3.5 rounded-lg border shadow-xl backdrop-blur-md animate-slide-up transition-all ${borderClass}`}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            <p className="text-xs font-medium text-slate-100 flex-1 leading-snug">{toast.message}</p>
          </div>
        );
      })}
    </div>
  );
};
