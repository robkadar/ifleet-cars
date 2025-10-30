import { useState } from "react";
import type { FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loginUser } from "./authSlice";

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <form className="space-y-4" onSubmit={submit}>
      <div>
        <label className="block text-sm font-medium mb-1">E-mail</label>
        <input
          className="input w-full border p-2"
          placeholder="E-mail"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Jelszó</label>
        <input
          type="password"
          placeholder="Jelszó"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input w-full border p-2"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="btn bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
      >
        {loading ? "Bejelentkezés..." : "Bejelentkezés"}
      </button>
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </form>
  );
}
