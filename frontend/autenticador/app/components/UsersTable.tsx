"use client";

import { useState } from "react";
import { useUsers } from "../hooks/useUsers";
import UserModal from "./UserModal";
import { User } from "../types/User";

export default function UsersTable() {
  const { users } = useUsers();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
    <div className="overflow-x-auto shadow rounded">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3">Usuario</th>
            <th className="px-6 py-3">Email</th>
            <th className="px-6 py-3">Nombre</th>
            <th className="px-6 py-3">Acción</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.idusuario} className="border-b">
              <td className="px-6 py-4">{u.usuario}</td>
              <td className="px-6 py-4">{u.email}</td>
              <td className="px-6 py-4">{u.nombre_usuario}</td>
              <td className="px-6 py-4">
                <button
                  onClick={() => setSelectedUser(u)}
                  className="text-blue-600 hover:underline"
                >
                  Ver
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedUser && (
        <UserModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}
