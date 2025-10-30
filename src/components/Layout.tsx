import { Link } from "react-router-dom";
import LogoutButton from "../features/auth/LogoutButton";
import { useAppSelector } from "../app/hooks";

export default function Layout({ children }: { children: React.ReactNode }) {
  const user = useAppSelector((s) => s.auth.user);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex justify-between items-center px-6 py-4 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-bold text-green-400">
            iFleet Cars
          </Link>
          <nav className="flex gap-4 text-slate-200">
            <Link to="/" className="hover:text-green-400">
              Autók
            </Link>
          </nav>
        </div>
        <div>
          {user ? (
            <div className="flex items-center space-x-10">
              <span className="flex justify-center items-center space-x-4"><p className="text-slate-50">User:</p><p className="text-slate-50">{user.email}</p></span>
              <LogoutButton />
            </div>
          ) : null}
        </div>
      </header>
      <main className="container mx-auto p-6 flex-1">{children}</main>
    </div>
  );
}
