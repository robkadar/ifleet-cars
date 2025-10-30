import { useAppSelector } from '../app/hooks';
import { Navigate } from 'react-router-dom';
import RegisterForm from '../features/auth/RegisterForm';

export default function RegisterPage() {
  const { user } = useAppSelector(s => s.auth);

  // If already logged in, redirect away
  if (user) return <Navigate to="/" replace />;

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Regisztráció</h1>
      <RegisterForm />
    </div>
  );
}

