"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import { apiFetch } from "../lib/api";
import { useRouter } from "next/navigation";

type AuthContextType = {
  loading: boolean;
  login: (usuario: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function checkSession() {
    try {
      await apiFetch("/auth/me");
      router.replace("/dashboard");
    } catch {
      // no sesión
    } finally {
      setLoading(false);
    }
  }

  async function login(usuario: string, password: string) {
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

  async function logout() {
    await apiFetch("/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <AuthContext.Provider
      value={{ login, logout, checkSession, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }

  return context;
}
