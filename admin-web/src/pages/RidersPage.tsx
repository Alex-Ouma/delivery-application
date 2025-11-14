import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { RiderTable } from '../components/RiderTable';
import { useUsers, useRegisterRider, useDeactivateUser } from '../hooks/useUsers';
import styles from './RidersPage.module.css';

interface RiderForm {
  name: string;
  phone: string;
  email?: string;
  password: string;
}

export function RidersPage() {
  const { data: riders = [], isLoading } = useUsers();
  const { mutateAsync: registerRider, isPending: isRegistering } = useRegisterRider();
  const { mutateAsync: deactivateUser, isPending: isDeactivating } = useDeactivateUser();
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, reset } = useForm<RiderForm>({
    defaultValues: { name: '', phone: '', email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      setError(null);
      await registerRider({
        name: values.name,
        phone: values.phone,
        email: values.email?.trim() || undefined,
        password: values.password,
      });
      reset();
    } catch (err) {
      console.error(err);
      setError('Unable to register rider. Please try again.');
    }
  });

  return (
    <section className={styles.container}>
      <header>
        <h1>Riders</h1>
        <p>Register and manage rider accounts operating across Nairobi routes.</p>
      </header>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={onSubmit}>
          <h2>Register Rider</h2>
          <label>
            Full Name
            <input type="text" {...register('name', { required: true })} placeholder="Jane Doe" />
          </label>
          <label>
            Phone Number
            <input type="tel" {...register('phone', { required: true })} placeholder="0712 345678" />
          </label>
          <label>
            Email (optional)
            <input type="email" {...register('email')} placeholder="jane@example.com" />
          </label>
          <label>
            Password
            <input type="password" {...register('password', { required: true })} placeholder="Temporary password" />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" disabled={isRegistering}>
            {isRegistering ? 'Registeringâ€¦' : 'Register Rider'}
          </button>
        </form>

        <div className={styles.tableArea}>
          {isLoading ? (
            <div className={styles.loading}>Loading ridersâ€¦</div>
          ) : (
            <RiderTable
              riders={riders.filter((user) => user.role === 'rider')}
              isProcessing={isDeactivating}
              onDeactivate={(user) => deactivateUser(user.id)}
            />
          )}
        </div>
      </div>
    </section>
  );
}
