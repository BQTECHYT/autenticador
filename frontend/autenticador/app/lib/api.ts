const API_URL = "https://localhost:9005";

export async function apiFetch<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  // Usamos objeto plano, no HeadersInit
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string> | undefined),
  };

  // Solo agregamos JSON si hay body
  if (options.body) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers,
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
}