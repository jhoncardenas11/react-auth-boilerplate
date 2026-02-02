import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"
import { PrivateRoute } from "@/routes/PrivateRoute"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import Home from "@/pages/Home"

/**
 * Componente principal de la aplicación
 * Configura las rutas públicas y privadas
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Ruta privada - protegida con PrivateRoute */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />

        {/* Redirección por defecto a login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      {/* Componente para mostrar notificaciones toast */}
      <Toaster />
    </BrowserRouter>
  )
}

export default App
