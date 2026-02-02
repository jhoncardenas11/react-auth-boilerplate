import { create } from "zustand"
import { persist } from "zustand/middleware"

/**
 * Store de autenticación con Zustand
 * Maneja el estado de login, registro y logout
 * Persiste el estado en localStorage
 */
export const useAuthStore = create(
  persist(
    (set) => ({
      // Estado inicial
      isAuthenticated: false,
      user: null,
      token: null,
      isLoading: false,
      error: null,

      /**
       * Simula login con delay de 2 segundos
       * @param {string} email - Email del usuario
       * @param {string} password - Contraseña
       * @returns {Promise<{success: boolean, error?: string}>}
       */
      login: async (email, password) => {
        set({ isLoading: true, error: null })

        return new Promise((resolve) => {
          setTimeout(() => {
            // Validación básica para la simulación
            if (!email || !password) {
              set({
                isLoading: false,
                error: "Email y contraseña son requeridos",
              })
              resolve({ success: false, error: "Email y contraseña son requeridos" })
              return
            }

            if (password.length < 6) {
              set({
                isLoading: false,
                error: "La contraseña debe tener al menos 6 caracteres",
              })
              resolve({
                success: false,
                error: "La contraseña debe tener al menos 6 caracteres",
              })
              return
            }

            // Simular login exitoso
            const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36).slice(2)}`
            const mockUser = {
              id: "1",
              email,
              name: email.split("@")[0],
            }

            set({
              isAuthenticated: true,
              user: mockUser,
              token: mockToken,
              isLoading: false,
              error: null,
            })

            resolve({ success: true })
          }, 2000)
        })
      },

      /**
       * Simula registro con delay de 2 segundos
       * @param {Object} userData - Datos del usuario (name, email, password)
       * @returns {Promise<{success: boolean, error?: string}>}
       */
      register: async (userData) => {
        set({ isLoading: true, error: null })

        return new Promise((resolve) => {
          setTimeout(() => {
            const { name, email, password } = userData || {}

            if (!name || !email || !password) {
              set({
                isLoading: false,
                error: "Todos los campos son requeridos",
              })
              resolve({ success: false, error: "Todos los campos son requeridos" })
              return
            }

            if (password.length < 6) {
              set({
                isLoading: false,
                error: "La contraseña debe tener al menos 6 caracteres",
              })
              resolve({
                success: false,
                error: "La contraseña debe tener al menos 6 caracteres",
              })
              return
            }

            // Simular registro exitoso - auto-login
            const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36).slice(2)}`
            const mockUser = {
              id: "1",
              email,
              name,
            }

            set({
              isAuthenticated: true,
              user: mockUser,
              token: mockToken,
              isLoading: false,
              error: null,
            })

            resolve({ success: true })
          }, 2000)
        })
      },

      /**
       * Cierra la sesión del usuario
       */
      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
          token: null,
          error: null,
        })
      },

      /**
       * Limpia el error del store
       */
      clearError: () => set({ error: null }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        token: state.token,
      }),
    }
  )
)
