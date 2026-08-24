import { Phone, ChevronDown, Pencil, Trash2, MessageCircle } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import StatusBadge from './StatusBadge';
import { STATUS_OPTIONS } from '../data';

export default function OrdersTable({ orders, onStatusChange, onEdit, onDelete, onWhatsApp, t }) {
  if (orders.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-card text-center py-16 animate-fade-in">
        <div className="text-4xl mb-3">📦</div>
        <p className="text-slate-400 dark:text-slate-500 text-sm">{t.noOrders}</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-card overflow-hidden animate-fade-in">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700">
              {[t.orderId, t.customer, t.product, t.price, t.date, t.source, t.status, t.actions].map((h) => (
                <th key={h} className="px-5 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
            {orders.map((order) => (
              <tr key={order.id} className="group hover:bg-slate-50/60 dark:hover:bg-slate-700/30 transition-colors duration-150">
                <td className="px-5 py-3.5">
                  <span className="text-sm font-mono font-semibold text-brand-600 dark:text-brand-400">
                    {order.id}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                    {order.customerName}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1 mt-0.5" dir="ltr">
                    <Phone className="w-3 h-3" />
                    {order.phone}
                  </p>
                </td>
                <td className="px-5 py-3.5">
                  <p className="text-sm text-slate-600 dark:text-slate-300">{order.product}</p>
                  {order.notes && (
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">
                      📝 {order.notes}
                    </p>
                  )}
                </td>
                <td className="px-5 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 tabular-nums" dir="ltr">
                  {t.formatPrice(order.price)}
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-500 dark:text-slate-400">
                  {formatDate(order.date)}
                </td>
                <td className="px-5 py-3.5">
                  <SourceBadge source={order.source} />
                </td>
                <td className="px-5 py-3.5">
                  <StatusDropdown
                    currentStatus={order.status}
                    onChange={(s) => onStatusChange(order.id, s)}
                    t={t}
                  />
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => onWhatsApp(order)}
                      title={t.sendWhatsApp}
                      className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(order)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(order)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="lg:hidden divide-y divide-slate-100 dark:divide-slate-700/50">
        {orders.map((order) => (
          <div key={order.id} className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono font-semibold text-brand-600 dark:text-brand-400">
                  {order.id}
                </span>
                <SourceBadge source={order.source} />
              </div>
              <StatusDropdown
                currentStatus={order.status}
                onChange={(s) => onStatusChange(order.id, s)}
                t={t}
              />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                {order.customerName}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1 mt-0.5" dir="ltr">
                <Phone className="w-3 h-3" />
                {order.phone}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-300">{order.product}</span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 tabular-nums" dir="ltr">
                {t.formatPrice(order.price)}
              </span>
            </div>
            {order.notes && (
              <p className="text-xs text-slate-400 dark:text-slate-500">📝 {order.notes}</p>
            )}
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-400 dark:text-slate-500">{formatDate(order.date)}</p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onWhatsApp(order)}
                  className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onEdit(order)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(order)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Source Badge ---- */
function SourceBadge({ source }) {
  if (!source) return null;
  const isWA = source === 'WhatsApp';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${
        isWA
          ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
          : 'bg-fuchsia-50 dark:bg-fuchsia-950/30 text-fuchsia-600 dark:text-fuchsia-400'
      }`}
    >
      {isWA ? '💬' : '📸'} {source}
    </span>
  );
}

/* ---- Status Dropdown ---- */
function StatusDropdown({ currentStatus, onChange, t }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1"
      >
        <StatusBadge status={currentStatus} t={t} />
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 dark:text-slate-500 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="absolute end-0 top-full mt-1 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-1 min-w-[140px] animate-scale-in">
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                onChange(s);
                setOpen(false);
              }}
              className={`w-full text-start px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                s === currentStatus
                  ? 'font-semibold text-brand-600 dark:text-brand-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t[s]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---- Helpers ---- */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
