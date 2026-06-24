import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { refreshToken as refreshTokenApi } from '../api/auth'
import './WelcomePage.css'

/** Decodes the payload of a JWT without verifying the signature. */
function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(window.atob(base64))
  } catch {
    return null
  }
}

function getSecondsRemaining(exp) {
  return Math.max(0, exp - Math.floor(Date.now() / 1000))
}

function formatTime(secs) {
  if (secs === null) return '—'
  if (secs === 0) return 'Expirado'
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return m > 0 ? `${m}m ${s.toString().padStart(2, '0')}s` : `${s}s`
}

export default function WelcomePage() {
  const { user, signOut, getAccessToken, getRefreshToken, updateTokens } = useAuth()
  const navigate = useNavigate()

  const [secondsLeft, setSecondsLeft] = useState(null)
  const [refreshStatus, setRefreshStatus] = useState(null) // 'success' | 'error' | null
  const [refreshing, setRefreshing] = useState(false)

  const syncCountdown = useCallback(() => {
    const token = getAccessToken()
    if (!token) return
    const payload = decodeJwtPayload(token)
    if (payload?.exp) setSecondsLeft(getSecondsRemaining(payload.exp))
  }, [getAccessToken])

  useEffect(() => {
    syncCountdown()
    const id = setInterval(syncCountdown, 1000)
    return () => clearInterval(id)
  }, [syncCountdown])

  const handleSignOut = () => {
    signOut()
    navigate('/login', { replace: true })
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    setRefreshStatus(null)
    try {
      const data = await refreshTokenApi(getRefreshToken())
      updateTokens(data.access_token, data.refresh_token)
      syncCountdown()
      setRefreshStatus('success')
    } catch {
      setRefreshStatus('error')
    } finally {
      setRefreshing(false)
    }
  }

  const accessToken = getAccessToken()
  const tokenExpired = secondsLeft === 0
  const tokenWarning = !tokenExpired && secondsLeft !== null && secondsLeft < 60

  const badgeClass = tokenExpired
    ? 'token-badge--expired'
    : tokenWarning
      ? 'token-badge--warning'
      : 'token-badge--active'

  return (
    <div className="welcome-layout">
      {/* ── Header ─────────────────────────────────────────── */}
      <header className="header">
        <div className="header__inner">
          <div className="header__brand">
            <div className="header__logo" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="header__app-name">JWT Auth App</span>
          </div>

          <div className="header__user">
            <div className="header__avatar" aria-hidden="true">
              {user?.charAt(0).toUpperCase()}
            </div>
            <span className="header__username">{user}</span>
            <button onClick={handleSignOut} className="btn btn--ghost btn--sm">
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────────── */}
      <main className="welcome-main">
        {/* Hero */}
        <div className="welcome-hero">
          <h1 className="welcome-heading">¡Bienvenido, {user}!</h1>
          <p className="welcome-description">
            Has iniciado sesión correctamente. Tu sesión está activa y protegida con JWT.
          </p>
        </div>

        {/* Cards grid */}
        <div className="welcome-grid">
          {/* Token status card */}
          <div className="card">
            <h2 className="card__title">Estado del Token</h2>

            <div className="token-status-row">
              <span className={`token-badge ${badgeClass}`}>
                {tokenExpired ? 'Expirado' : 'Activo'}
              </span>
              <div className="token-countdown">
                <span className="token-countdown__label">Expira en</span>
                <span
                  className={`token-countdown__value ${tokenExpired ? 'token-countdown__value--expired' : ''}`}
                >
                  {formatTime(secondsLeft)}
                </span>
              </div>
            </div>

            <div className="token-preview">
              <span className="token-preview__label">Access Token (preview)</span>
              <code className="token-preview__value">
                {accessToken ? `${accessToken.substring(0, 32)}…` : '—'}
              </code>
            </div>
          </div>

          {/* Refresh card */}
          <div className="card">
            <h2 className="card__title">Gestión de Tokens</h2>
            <p className="card__description">
              El access token expira en <strong>300 segundos</strong>. Usa el botón de
              abajo para obtener un nuevo par de tokens mediante el refresh token, sin
              necesidad de volver a iniciar sesión.
            </p>

            {refreshStatus === 'success' && (
              <div className="alert alert--success refresh-alert" role="status">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Tokens renovados correctamente.
              </div>
            )}

            {refreshStatus === 'error' && (
              <div className="alert alert--error refresh-alert" role="alert">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                No se pudo renovar el token. Intenta de nuevo.
              </div>
            )}

            <button
              onClick={handleRefresh}
              className="btn btn--primary"
              disabled={refreshing}
            >
              {refreshing ? (
                <>
                  <span className="login-spinner" aria-hidden="true" />
                  Renovando…
                </>
              ) : (
                'Renovar Token'
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
