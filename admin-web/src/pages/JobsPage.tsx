import { useState } from 'react';
import { JobTable } from '../components/JobTable';
import { useJobs, useUpdateJobStatus } from '../hooks/useJobs';
import styles from './JobsPage.module.css';

const STATUS_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Completed', value: 'completed' },
];

export function JobsPage() {
  const [status, setStatus] = useState<string>('all');
  const { data: jobs = [], isLoading } = useJobs({ status: status === 'all' ? undefined : [status] });
  const { mutateAsync, isPending } = useUpdateJobStatus();

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Jobs</h1>
          <p>Monitor delivery and collection assignments across Nairobi routes.</p>
        </div>
        <div className={styles.filters}>
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter.value}
              className={filter.value === status ? styles.active : styles.filter}
              type="button"
              onClick={() => setStatus(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>
      {isLoading ? (
        <div className={styles.loading}>Loading jobs...</div>
      ) : (
        <JobTable
          jobs={jobs}
          isUpdating={isPending}
          onStatusChange={(jobId, nextStatus) => mutateAsync({ jobId, status: nextStatus })}
        />
      )}
    </section>
  );
}
