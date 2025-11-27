'use client'

import { AuthProvider as FirebaseAuthProvider } from '@/context/AuthContext'

interface AuthProviderProps {
  children: React.ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
  return <FirebaseAuthProvider>{children}</FirebaseAuthProvider>
}
