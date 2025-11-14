import clsx from 'clsx';
import styles from './StatusBadge.module.css';

export interface StatusBadgeProps {
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
}

const STATUS_LABELS: Record<StatusBadgeProps['status'], string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={clsx(styles.badge, styles[status])}>{STATUS_LABELS[status]}</span>;
}
