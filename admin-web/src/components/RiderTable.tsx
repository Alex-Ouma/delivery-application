import { User } from '@delivery/shared';
import styles from './RiderTable.module.css';

interface RiderTableProps {
  riders: User[];
  onDeactivate?: (user: User) => void;
  isProcessing?: boolean;
}

export function RiderTable({ riders, onDeactivate, isProcessing }: RiderTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {riders.length === 0 ? (
            <tr>
              <td colSpan={5} className={styles.empty}>No riders registered yet.</td>
            </tr>
          ) : (
            riders.map((rider) => (
              <tr key={rider.id}>
                <td>{rider.name}</td>
                <td>{rider.phone}</td>
                <td>{rider.email ?? 'â€”'}</td>
                <td className={styles.capitalize}>{rider.status}</td>
                <td>
                  <button
                    type="button"
                    className={styles.danger}
                    disabled={isProcessing || rider.status !== 'active'}
                    onClick={() => onDeactivate?.(rider)}
                  >
                    Deactivate
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
