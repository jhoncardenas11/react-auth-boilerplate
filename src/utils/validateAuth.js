/**
 * Valida si el usuario está autenticado correctamente.
 * Verifica la existencia del token y que no haya expirado.
 *
 * @param {Object} authState - Estado del store de autenticación
 * @param {string|null} authState.token - Token JWT o token de sesión
 * @param {boolean} authState.isAuthenticated - Estado de autenticación
 * @param {Object|null} authState.user - Datos del usuario
 * @returns {boolean} true si está autenticado y el token es válido, false en caso contrario
 */
export function validateAuth(authState) {
  // Verificar que exista el token
  if (!authState?.token || !authState.token.trim()) {
    return false
  }

  // Verificar estado de autenticación explícito
  if (!authState.isAuthenticated) {
    return false
  }

  // Verificar expiración del token (si tiene formato JWT con exp)
  try {
    const tokenParts = authState.token.split(".")
    if (tokenParts.length === 3) {
      // Es un JWT - decodificar payload
      const payload = JSON.parse(atob(tokenParts[1]))
      if (payload.exp && payload.exp * 1000 < Date.now()) {
        // Token expirado
        return false
      }
    }
  } catch {
    // Si no es JWT o hay error al decodificar, asumir válido
    // (nuestro token simulado no es JWT real)
  }

  return true
}
