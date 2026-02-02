import { Navigate, useLocation } from "react-router-dom"
import { useShallow } from "zustand/react/shallow"
import { useAuthStore } from "@/store/authStore"
import { validateAuth } from "@/utils/validateAuth"

/**
 * Componente HOC para rutas privadas
 * Valida la autenticación y redirige a /login si no está autenticado
 *
 * @param {Object} props - Props del componente
 * @param {React.ReactNode} props.children - Contenido a renderizar si está autenticado
 * @returns {React.ReactNode} Children o redirección a login
 */
export function PrivateRoute({ children }) {
  const location = useLocation()
  const authState = useAuthStore(
    useShallow((state) => ({
      isAuthenticated: state.isAuthenticated,
      token: state.token,
      user: state.user,
    }))
  )

  const isAuth = validateAuth(authState)

  if (!isAuth) {
    // Redirigir a login guardando la ubicación intentada
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}
