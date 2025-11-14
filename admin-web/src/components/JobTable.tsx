import dayjs from 'dayjs';
import { Job } from '@delivery/shared';
import { StatusBadge } from './ui/StatusBadge';
import styles from './JobTable.module.css';

interface JobTableProps {
  jobs: Job[];
  onStatusChange?: (jobId: string, status: Job['status']) => void;
  isUpdating?: boolean;
}

export function JobTable({ jobs, onStatusChange, isUpdating }: JobTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Job ID</th>
            <th>Type</th>
            <th>Place</th>
            <th>Rider</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.length === 0 ? (
            <tr>
              <td colSpan={7} className={styles.empty}>No jobs found.</td>
            </tr>
          ) : (
            jobs.map((job) => (
              <tr key={job.id}>
                <td>{job.id.slice(0, 8)}</td>
                <td className={styles.capitalize}>{job.type}</td>
                <td>{job.place?.name ?? 'â€”'}</td>
                <td>{job.assignedTo?.name ?? 'Unassigned'}</td>
                <td><StatusBadge status={job.status} /></td>
                <td>{dayjs(job.timeCreated).format('DD MMM, HH:mm')}</td>
                <td>
                  <div className={styles.actions}>
                    {job.status !== 'completed' && (
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => onStatusChange?.(job.id, 'completed')}
                      >
                        Mark Done
                      </button>
                    )}
                    {job.status === 'pending' && (
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => onStatusChange?.(job.id, 'in_progress')}
                      >
                        Start
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
