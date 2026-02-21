import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth'

const AuthContext = createContext(null)

const STORAGE_KEY = 'blog_access_token'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY) || '')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const setAndPersistToken = useCallback((nextToken) => {
    setToken(nextToken)
    if (nextToken) localStorage.setItem(STORAGE_KEY, nextToken)
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setAndPersistToken('')
  }, [setAndPersistToken])

  const refreshMe = useCallback(async () => {
    if (!token) {
      setUser(null)
      return
    }
    try {
      const me = await authApi.me({ token })
      setUser(me)
    } catch {
      logout()
    }
  }, [token, logout])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      try {
        await refreshMe()
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [refreshMe])

  const login = useCallback(
    async ({ email, password }) => {
      const res = await authApi.login({ email, password })
      setAndPersistToken(res.access_token)
      await authApi.me({ token: res.access_token }).then(setUser)
      return res
    },
    [setAndPersistToken]
  )

  const register = useCallback(
    async ({ email, password }) => {
      const res = await authApi.register({ email, password })
      setAndPersistToken(res.access_token)
      await authApi.me({ token: res.access_token }).then(setUser)
      return res
    },
    [setAndPersistToken]
  )

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      login,
      register,
      logout,
      refreshMe,
      isAuthenticated: Boolean(token),
    }),
    [token, user, loading, login, register, logout, refreshMe]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}

