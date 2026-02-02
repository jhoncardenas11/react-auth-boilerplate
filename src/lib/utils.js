import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combina clases de Tailwind CSS de forma inteligente.
 * Útil para componentes que aceptan className como prop.
 * @param  {...import("clsx").ClassValue} inputs - Clases a combinar
 * @returns {string} Clases combinadas
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
