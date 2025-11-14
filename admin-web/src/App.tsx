import { Suspense } from 'react';
import { AppRoutes } from './routes/AppRoutes';
import { AuthProvider } from './providers/AuthProvider';

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<div>Loading...</div>}>
        <AppRoutes />
      </Suspense>
    </AuthProvider>
  );
}

export default App;
