import { TrendingUp, ShoppingBag, CheckCircle2, CalendarDays } from 'lucide-react';
import MiniChart from './MiniChart';

export default function SummaryCards({ orders, t }) {
  const totalRevenue = orders.reduce((sum, o) => sum + o.price, 0);
  const activeOrders = orders.filter(
    (o) => o.status === 'Pending' || o.status === 'Processing'
  ).length;
  const completedOrders = orders.filter((o) => o.status === 'Delivered').length;
  const todayStr = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter((o) => o.date === todayStr).length;

  const cards = [
    {
      key: 'revenue',
      label: t.totalRevenue,
      value: t.formatPrice(totalRevenue),
      icon: TrendingUp,
      iconBg: 'bg-brand-50 dark:bg-brand-950/40',
      iconColor: 'text-brand-600 dark:text-brand-400',
    },
    {
      key: 'active',
      label: t.activeOrders,
      value: activeOrders,
      icon: ShoppingBag,
      iconBg: 'bg-amber-50 dark:bg-amber-950/40',
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      key: 'completed',
      label: t.completedOrders,
      value: completedOrders,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/40',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      key: 'today',
      label: t.todayOrders,
      value: todayOrders,
      icon: CalendarDays,
      iconBg: 'bg-violet-50 dark:bg-violet-950/40',
      iconColor: 'text-violet-600 dark:text-violet-400',
      hasChart: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={card.key}
            className="group bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700/50 p-5 shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'backwards' }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="mt-2 text-2xl font-extrabold text-slate-800 dark:text-white tabular-nums">
                  {card.value}
                </p>
              </div>
              <div
                className={`flex items-center justify-center w-11 h-11 rounded-xl ${card.iconBg} group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon className={`w-5 h-5 ${card.iconColor}`} strokeWidth={2} />
              </div>
            </div>
            {card.hasChart && <MiniChart orders={orders} />}
          </div>
        );
      })}
    </div>
  );
}
