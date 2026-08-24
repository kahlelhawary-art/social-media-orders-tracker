import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Trash2, RefreshCw, X } from 'lucide-react';

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  delete: Trash2,
  update: RefreshCw,
};

const COLORS = {
  success: 'bg-emerald-500',
  error: 'bg-red-500',
  delete: 'bg-red-500',
  update: 'bg-brand-500',
};

export default function ToastContainer({ toasts, onRemove }) {
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function Toast({ toast, onRemove }) {
  const [exiting, setExiting] = useState(false);
  const Icon = ICONS[toast.type] || ICONS.success;
  const color = COLORS[toast.type] || COLORS.success;

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 250);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div
      className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg ${
        exiting ? 'animate-toast-out' : 'animate-toast-in'
      }`}
    >
      <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${color} flex-shrink-0`}>
        <Icon className="w-4 h-4 text-white" strokeWidth={2.5} />
      </div>
      <p className="text-sm font-medium text-slate-700 dark:text-slate-200 flex-1">
        {toast.message}
      </p>
      <button
        onClick={() => {
          setExiting(true);
          setTimeout(() => onRemove(toast.id), 250);
        }}
        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex-shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
