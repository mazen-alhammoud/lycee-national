import { createContext, useContext } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import type { AppRole } from '../types/database'

interface AuthContextValue {
  user: User | null
  session: Session | null
  loading: boolean
  role: AppRole | null
  fullName: string | null
  signOut: () => Promise<{ error: Error | null }>
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  session: null,
  loading: true,
  role: null,
  fullName: null,
  signOut: async () => ({ error: null }),
})

export function useAuth() {
  return useContext(AuthContext)
}
