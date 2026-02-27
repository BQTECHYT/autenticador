"use client";

import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  const { checkSession, loading } = useAuth();

  useEffect(() => {
    checkSession();
  }, []);

  if (loading) return null;

  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginForm />
    </div>
  );
}
