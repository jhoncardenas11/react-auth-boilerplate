import { Toaster as Sonner } from "sonner"
import { cn } from "@/lib/utils"

/**
 * Componente Toaster - wrapper de Sonner para shadcn/ui
 * Muestra notificaciones toast en la aplicación
 * @param {Object} props - Props del componente
 * @param {string} [props.position='top-right'] - Posición de los toasts
 * @param {string} [props.className] - Clases adicionales
 */
function Toaster({ position = "top-right", className, ...props }) {
  return (
    <Sonner
      position={position}
      className={cn("toaster group", className)}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          success: "group-[.toast]:text-green-600",
          error: "group-[.toast]:text-destructive",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
