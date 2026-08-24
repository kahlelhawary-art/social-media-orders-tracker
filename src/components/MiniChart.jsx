export default function MiniChart({ orders }) {
  // Get last 7 days of order counts
  const today = new Date();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const count = orders.filter((o) => o.date === dateStr).length;
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2);
    days.push({ date: dateStr, count, label: dayLabel });
  }

  const maxCount = Math.max(...days.map((d) => d.count), 1);
  const width = 200;
  const height = 60;
  const padding = 4;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const stepX = chartWidth / (days.length - 1);

  // Build SVG path
  const points = days.map((d, i) => ({
    x: padding + i * stepX,
    y: padding + chartHeight - (d.count / maxCount) * chartHeight,
  }));

  // Smooth curve using quadratic bezier
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpX = (prev.x + curr.x) / 2;
    pathD += ` Q ${cpX} ${prev.y}, ${(prev.x + curr.x) / 2} ${(prev.y + curr.y) / 2}`;
  }
  // Close to last point
  const last = points[points.length - 1];
  pathD += ` L ${last.x} ${last.y}`;

  // Fill area path
  const areaD = `${pathD} L ${last.x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <div className="mt-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-12" preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(99, 102, 241)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#chartGradient)" />
        <path d={pathD} fill="none" stroke="rgb(99, 102, 241)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="white" stroke="rgb(99, 102, 241)" strokeWidth="2" />
        ))}
      </svg>
      <div className="flex justify-between mt-1 px-0.5">
        {days.map((d, i) => (
          <span key={i} className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
