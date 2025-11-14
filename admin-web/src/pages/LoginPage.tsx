import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, Navigate } from 'react-router-dom';
import styles from './LoginPage.module.css';
import { useAuthContext } from '../providers/AuthProvider';

interface LoginForm {
  username: string;
  password: string;
}

export function LoginPage() {
  const { accessToken, login } = useAuthContext();
  const location = useLocation();
  const from = (location.state as { from?: Location })?.from?.pathname ?? '/';
  const { register, handleSubmit, formState } = useForm<LoginForm>({
    defaultValues: { username: '', password: '' },
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setSubmitting] = useState(false);

  if (accessToken) {
    return <Navigate to={from} replace />;
  }

  const onSubmit = handleSubmit(async (data) => {
    try {
      setError(null);
      setSubmitting(true);
      await login(data);
    } catch (err) {
      console.error(err);
      setError('Unable to sign in. Please check your credentials.');
      setSubmitting(false);
    }
  });

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={onSubmit}>
        <h1>Delivery Admin</h1>
        <label>
          Username
          <input
            type="text"
            {...register('username', { required: true })}
            placeholder="Enter phone or email"
            autoComplete="username"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            {...register('password', { required: true })}
            placeholder="Enter password"
            autoComplete="current-password"
          />
        </label>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" disabled={isSubmitting || !formState.isValid}>
          {isSubmitting ? 'Signing Inâ€¦' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
