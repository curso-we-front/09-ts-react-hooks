import { createContext, useContext, useState, ReactNode } from 'react'

export interface User {
  id: number
  email: string
  name: string
  role: 'admin' | 'editor' | 'author' | 'reader'
}

export interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

/**
 * Tarea 4: Context tipado.
 *
 * Inicializamos con null y hacemos el check en el hook useAuth.
 * Esto evita tener que dar un valor por defecto falso.
 */
const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)

  const login = async (email: string, password: string): Promise<void> => {
    // TODO: simula una llamada a la API y setUser con el resultado
    // Por ahora, acepta cualquier credencial y devuelve un usuario mock
  }

  const logout = (): void => {
    // TODO
  }

  const value: AuthContextValue = {
    user,
    login,
    logout,
    isAuthenticated: user !== null,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Hook que garantiza que el contexto no es null.
 * Si se usa fuera del AuthProvider, lanza un error claro.
 */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  }
  return ctx
  // Ahora el caller sabe que el retorno nunca es null — sin comprobaciones extra
}
