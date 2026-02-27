import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";
import { User } from "../types/User";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    apiFetch("/auth/users")
      .then(setUsers)
      .catch(() => {
        window.location.href = "/login";
      });
  }, []);

  return { users };
}
