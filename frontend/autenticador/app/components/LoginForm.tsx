"use client";

import { FormEvent, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginForm() {
  const { login, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const usuario = (form.elements.namedItem("usuario") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      await login(usuario, password);
    } catch (err: any) {
      setError(err?.message || "Error al iniciar sesión");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm w-full bg-white p-6 rounded-lg shadow-md"
    >
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <input
        name="usuario"
        placeholder="Usuario"
        className="w-full mb-4 px-3 py-2 border rounded"
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Contraseña"
        className="w-full mb-4 px-3 py-2 border rounded"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
      >
        {loading ? "Ingresando..." : "Login"}
      </button>
    </form>
  );
}
