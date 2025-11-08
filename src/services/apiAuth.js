// Safe base URL + join helper (evita //)
const RAW = import.meta.env.VITE_API_BASE || ""
const BASE = RAW.replace(/\/+$/, "") // quita slashes al final
const join = (path) => `${BASE}/${String(path).replace(/^\/+/, "")}` // quita slashes al inicio

// 📝 Registrar nuevo usuario
export const registerApi = async (email, password) => {
  const res = await fetch(join("auth/register"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error("Error en el registro")
  return await res.text() // el backend devuelve un string ("Usuario registrado...")
}

// 🔑 Login de usuario
export const loginApi = async (email, password) => {
  const res = await fetch(join("auth/login"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error("Credenciales inválidas")
  return await res.json() // backend devuelve { token }
}
