import { useJobs } from '../hooks/useJobs';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  const { data: jobs = [], isLoading } = useJobs();

  const metrics = {
    total: jobs.length,
    pending: jobs.filter((job) => job.status === 'pending').length,
    inProgress: jobs.filter((job) => job.status === 'in_progress').length,
    completed: jobs.filter((job) => job.status === 'completed').length,
  };

  return (
    <section className={styles.container}>
      <header>
        <h1>Dashboard Overview</h1>
        <p>High-level snapshot of the Nairobi delivery network.</p>
      </header>
      <div className={styles.metrics}>
        <MetricCard title="Total Jobs" value={metrics.total} loading={isLoading} />
        <MetricCard title="Pending" value={metrics.pending} loading={isLoading} />
        <MetricCard title="In Progress" value={metrics.inProgress} loading={isLoading} />
        <MetricCard title="Completed" value={metrics.completed} loading={isLoading} />
      </div>
    </section>
  );
}

interface MetricCardProps {
  title: string;
  value: number;
  loading: boolean;
}

function MetricCard({ title, value, loading }: MetricCardProps) {
  return (
    <div className={styles.metricCard}>
      <span className={styles.metricLabel}>{title}</span>
      <span className={styles.metricValue}>{loading ? 'â€”' : value}</span>
    </div>
  );
}
