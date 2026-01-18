import { useEffect, useState } from 'react'
import { blink } from '../lib/blink'

export type User = {
  id: string
  email: string
  displayName?: string
  avatarUrl?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      if (state.user) {
        setUser({
          id: state.user.id,
          email: state.user.email || '',
          displayName: state.user.displayName,
          avatarUrl: state.user.avatarUrl,
        })
      } else {
        setUser(null)
      }
      setLoading(state.isLoading)
    })

    return unsubscribe
  }, [])

  return {
    user,
    loading,
    isAuthenticated: !!user,
    signIn: () => blink.auth.login(window.location.href),
    signOut: () => blink.auth.signOut(),
  }
}
