import { STATUS_STYLES } from '../data';

export default function StatusBadge({ status, t }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending;
  const label = t ? t[status] : status;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${style.dot} ${
          status === 'Pending' || status === 'Processing' ? 'animate-pulse-dot' : ''
        }`}
      />
      {label}
    </span>
  );
}
