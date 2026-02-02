import { useNavigate, Link } from "react-router-dom"
import { toast } from "sonner"
import { useAuthStore } from "@/store/authStore"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LogOut, User } from "lucide-react"

/**
 * Página principal - Solo accesible tras autenticación
 * Muestra información del usuario y opción de logout
 */
export default function Home() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    toast.success("Has cerrado sesión correctamente")
    navigate("/login", { replace: true })
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      {/* Header con navegación */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">CFE App</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/home">Inicio</Link>
            </Button>
            <Button variant="destructive" size="sm" onClick={handleLogout}>
              <LogOut className="size-4" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="size-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">
                    ¡Hola, {user?.name || "Usuario"}!
                  </CardTitle>
                  <CardDescription>
                    Bienvenido a tu panel de inicio
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  Email registrado
                </p>
                <p className="font-mono text-sm">{user?.email}</p>
              </div>
              <p className="text-muted-foreground">
                Esta es una página protegida. Solo los usuarios autenticados
                pueden acceder a este contenido. Tu sesión se mantiene gracias a
                la persistencia en localStorage.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Información de la aplicación</CardTitle>
              <CardDescription>
                Stack tecnológico y características
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• React + Vite para desarrollo rápido</li>
                <li>• React Router para enrutamiento</li>
                <li>• Zustand para estado global con persistencia</li>
                <li>• Tailwind CSS para estilos</li>
                <li>• shadcn/ui para componentes</li>
                <li>• Sonner para notificaciones toast</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
