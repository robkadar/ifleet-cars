import { useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import LoginForm from '../features/auth/LoginForm';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { initAuth } from '../features/auth/authSlice';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const { user, initialized } = useAppSelector(s => s.auth);

  useEffect(() => {
    if (!initialized) dispatch(initAuth());
  }, [dispatch, initialized]);

  if (initialized && user) return <Navigate to="/" replace />;
  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Bejelentkezés</h1>
      <LoginForm />
      <p className="mt-4text-sm text-slate-400">
        Nincs még fiókod?{' '}
        <Link to="/register" className="text-green-400 hover:underline">Regisztrálj itt</Link>
      </p>
    </div>
  );
}
