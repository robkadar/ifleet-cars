import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { logoutUser } from './authSlice';

export default function LogoutButton() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(s => s.auth.loading);

  return (
    <button
      className="px-3 py-2 rounded bg-red-500 text-white border border-red-600 hover:bg-red-400 transition disabled:opacity-60"
      disabled={loading}
      onClick={() => dispatch(logoutUser())}
    >
      {loading ? 'Kilépés...' : 'Kijelentkezés'}
    </button>
  );
}
