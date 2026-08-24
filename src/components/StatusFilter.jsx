import { STATUS_OPTIONS } from '../data';

export default function StatusFilter({ activeFilter, onFilterChange, orders, t }) {
  const counts = {
    all: orders.length,
    Pending: orders.filter((o) => o.status === 'Pending').length,
    Processing: orders.filter((o) => o.status === 'Processing').length,
    Delivered: orders.filter((o) => o.status === 'Delivered').length,
    Cancelled: orders.filter((o) => o.status === 'Cancelled').length,
  };

  const filters = [
    { key: 'all', label: t.all },
    ...STATUS_OPTIONS.map((s) => ({ key: s, label: t[s] })),
  ];

  const activeColors = {
    all: 'bg-brand-600 text-white',
    Pending: 'bg-amber-500 text-white',
    Processing: 'bg-blue-500 text-white',
    Delivered: 'bg-emerald-500 text-white',
    Cancelled: 'bg-red-500 text-white',
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {filters.map((f) => {
        const isActive = activeFilter === f.key;
        const count = counts[f.key];
        return (
          <button
            key={f.key}
            onClick={() => onFilterChange(f.key)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              isActive
                ? `${activeColors[f.key]} shadow-sm`
                : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            {f.label}
            <span
              className={`min-w-[20px] h-5 flex items-center justify-center rounded-full text-[10px] font-bold ${
                isActive
                  ? 'bg-white/25 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
