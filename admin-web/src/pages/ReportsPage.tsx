import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Job } from '@delivery/shared';
import { useDailyReport, useWeeklyReport } from '../hooks/useReports';
import styles from './ReportsPage.module.css';

function calculateSummary(jobs: Job[]) {
  const total = jobs.length;
  const byStatus = jobs.reduce<Record<string, number>>((acc, job) => {
    acc[job.status] = (acc[job.status] ?? 0) + 1;
    return acc;
  }, {});

  const totalDuration = jobs.reduce((acc, job) => {
    if (job.timeCollected && job.timeDelivered) {
      const collected = dayjs(job.timeCollected);
      const delivered = dayjs(job.timeDelivered);
      return acc + delivered.diff(collected, 'minute');
    }
    return acc;
  }, 0);

  const averageDuration = total ? Math.round(totalDuration / total) : 0;

  return { total, byStatus, averageDuration };
}

export function ReportsPage() {
  const [selectedDate, setSelectedDate] = useState(() => dayjs().format('YYYY-MM-DD'));
  const isoDate = useMemo(() => dayjs(selectedDate).toISOString(), [selectedDate]);
  const { data: daily = [], isLoading: loadingDaily } = useDailyReport(isoDate);
  const { data: weekly = [], isLoading: loadingWeekly } = useWeeklyReport(isoDate);

  const dailySummary = useMemo(() => calculateSummary(daily), [daily]);
  const weeklySummary = useMemo(() => calculateSummary(weekly), [weekly]);

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Reports</h1>
          <p>Review delivery performance metrics and job throughput.</p>
        </div>
        <label className={styles.datePicker}>
          Reference Date
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
        </label>
      </header>

      <div className={styles.grid}>
        <ReportCard title="Daily Summary" loading={loadingDaily} summary={dailySummary} jobs={daily} />
        <ReportCard title="Weekly Summary" loading={loadingWeekly} summary={weeklySummary} jobs={weekly} />
      </div>
    </section>
  );
}

interface ReportCardProps {
  title: string;
  loading: boolean;
  summary: ReturnType<typeof calculateSummary>;
  jobs: Job[];
}

function ReportCard({ title, loading, summary, jobs }: ReportCardProps) {
  return (
    <div className={styles.card}>
      <h2>{title}</h2>
      {loading ? (
        <p className={styles.loading}>Loadingâ€¦</p>
      ) : (
        <>
          <div className={styles.metrics}>
            <div>
              <span className={styles.metricLabel}>Total Jobs</span>
              <span className={styles.metricValue}>{summary.total}</span>
            </div>
            <div>
              <span className={styles.metricLabel}>Completed</span>
              <span className={styles.metricValue}>{summary.byStatus.completed ?? 0}</span>
            </div>
            <div>
              <span className={styles.metricLabel}>Average Time (mins)</span>
              <span className={styles.metricValue}>{summary.averageDuration}</span>
            </div>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Job</th>
                <th>Rider</th>
                <th>Status</th>
                <th>Pickup</th>
                <th>Delivery</th>
              </tr>
            </thead>
            <tbody>
              {jobs.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.empty}>No records for selected period.</td>
                </tr>
              ) : (
                jobs.slice(0, 10).map((job) => (
                  <tr key={job.id}>
                    <td>{job.place?.name ?? 'â€”'}</td>
                    <td>{job.assignedTo?.name ?? 'â€”'}</td>
                    <td className={styles.capitalize}>{job.status}</td>
                    <td>{job.timeCollected ? dayjs(job.timeCollected).format('HH:mm') : 'â€”'}</td>
                    <td>{job.timeDelivered ? dayjs(job.timeDelivered).format('HH:mm') : 'â€”'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
