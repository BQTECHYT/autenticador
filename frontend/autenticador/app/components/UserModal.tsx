"use client";

import { User } from "../types/User";

interface Props {
  user: User;
  onClose: () => void;
}

export default function UserModal({ user, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow w-full max-w-md p-6">
        <h3 className="text-lg font-semibold mb-4">Detalle de usuario</h3>

        <ul className="space-y-2 text-sm">
          <li><strong>ID:</strong> {user.idusuario}</li>
          <li><strong>Usuario:</strong> {user.usuario}</li>
          <li><strong>Email:</strong> {user.email}</li>
          <li><strong>Nombre:</strong> {user.nombre_usuario}</li>
        </ul>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
