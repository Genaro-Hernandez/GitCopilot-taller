import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

const KEYS = {
  ACCESS_TOKEN: 'jwt_access_token',
  REFRESH_TOKEN: 'jwt_refresh_token',
  USERNAME: 'jwt_username',
}

export function AuthProvider({ children }) {
  // Initialize from sessionStorage so a page refresh preserves the session
  const [user, setUser] = useState(() => sessionStorage.getItem(KEYS.USERNAME))

  const signIn = useCallback((username, accessToken, refreshTk) => {
    sessionStorage.setItem(KEYS.ACCESS_TOKEN, accessToken)
    sessionStorage.setItem(KEYS.REFRESH_TOKEN, refreshTk)
    sessionStorage.setItem(KEYS.USERNAME, username)
    setUser(username)
  }, [])

  const signOut = useCallback(() => {
    Object.values(KEYS).forEach((k) => sessionStorage.removeItem(k))
    setUser(null)
  }, [])

  const getAccessToken = useCallback(
    () => sessionStorage.getItem(KEYS.ACCESS_TOKEN),
    [],
  )

  const getRefreshToken = useCallback(
    () => sessionStorage.getItem(KEYS.REFRESH_TOKEN),
    [],
  )

  const updateTokens = useCallback((accessToken, refreshTk) => {
    sessionStorage.setItem(KEYS.ACCESS_TOKEN, accessToken)
    sessionStorage.setItem(KEYS.REFRESH_TOKEN, refreshTk)
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, signIn, signOut, getAccessToken, getRefreshToken, updateTokens }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
