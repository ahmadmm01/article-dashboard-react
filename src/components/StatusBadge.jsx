import { getStatusColor, getPriorityColor } from '../utils/formatters';

export default function StatusBadge({ status, type = 'status' }) {
  const colorClass = type === 'priority' 
    ? getPriorityColor(status)
    : getStatusColor(status);

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${colorClass}`}>
      {status}
    </span>
  );
}
