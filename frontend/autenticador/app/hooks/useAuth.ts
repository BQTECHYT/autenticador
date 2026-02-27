import { useState } from "react";
import { apiFetch } from "../lib/api";
import { useRouter } from "next/navigation";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function checkSession(): Promise<void> {
    try {
      await apiFetch("/auth/me");
      router.replace("/dashboard");
    } catch {
      // no sesión
    }
  }

  async function login(usuario: string, password: string): Promise<void> {
    setLoading(true);
    try {
      await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ usuario, password }),
      });
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  }

  async function logout(): Promise<void> {
    await apiFetch("/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return { login, logout, checkSession, loading };
}
