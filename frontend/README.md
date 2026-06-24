# Frontend — JWT Auth App

Aplicación web React que implementa un flujo de autenticación con JWT consumiendo la API del backend FastAPI.

---

## Tecnologías

| Herramienta | Versión mínima | Propósito |
|---|---|---|
| React | 18.3 | UI library |
| React Router | 6.24 | Enrutamiento client-side |
| Axios | 1.7 | Cliente HTTP |
| Vite | 5.3 | Build tool / dev server |
| @fontsource/inter | 5.0 | Tipografía Inter (local) |
| nginx | 1.27 | Servidor de archivos estáticos + proxy (Docker) |

---

## Estructura del proyecto

```
frontend/
├── public/
├── src/
│   ├── api/
│   │   └── auth.js            ← Llamadas HTTP al backend
│   ├── components/
│   │   └── ProtectedRoute.jsx ← HOC de rutas protegidas
│   ├── context/
│   │   └── AuthContext.jsx    ← Estado global de autenticación
│   ├── pages/
│   │   ├── LoginPage.jsx      ← Formulario de inicio de sesión
│   │   ├── LoginPage.css
│   │   ├── WelcomePage.jsx    ← Página principal autenticada
│   │   └── WelcomePage.css
│   ├── styles/
│   │   ├── variables.css      ← Tokens del sistema de diseño (DESIGN.md)
│   │   ├── global.css         ← Reset y estilos base
│   │   └── components.css     ← Componentes reutilizables (btn, field, card…)
│   ├── App.jsx                ← Enrutamiento y providers
│   └── main.jsx               ← Punto de entrada
├── index.html
├── vite.config.js
├── nginx.conf                 ← Config de nginx para producción (Docker)
└── Dockerfile
```

---

## Páginas

### `/login` — Inicio de sesión

- Formulario con campos **Usuario** y **Contraseña**.
- Llama al endpoint `POST /auth/token` del backend.
- Guarda `access_token`, `refresh_token` y `username` en **sessionStorage**.
- Redirige a `/welcome` tras autenticarse correctamente.
- Muestra mensaje de error si las credenciales son incorrectas.

### `/welcome` — Bienvenida (protegida)

- Solo accesible si hay una sesión activa. Redirige a `/login` en caso contrario.
- Header sticky con nombre de usuario y botón de **Cerrar sesión**.
- Tarjeta de **Estado del Token**: countdown en tiempo real de los segundos restantes del access token (300 s), con indicador de color (verde / amarillo / rojo).
- Tarjeta de **Gestión de Tokens**: botón para invocar `POST /auth/refresh` y renovar el par de tokens sin volver a iniciar sesión.

---

## Sistema de diseño

Los estilos implementan el estándar definido en [`DESIGN.md`](../DESIGN.md) mediante CSS custom properties declaradas en `src/styles/variables.css`.

---

## Desarrollo local

### Requisitos previos

- [Node.js](https://nodejs.org/) ≥ 20
- Backend corriendo en `http://localhost:8000` (ver `backend/README.md`)

### Instalación y arranque

```bash
# Desde el directorio frontend/
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

> El servidor de desarrollo de Vite hace proxy de `/api/*` al backend en `http://localhost:8000`, por lo que no se necesita configuración CORS adicional.

### Build de producción

```bash
npm run build      # genera dist/
npm run preview    # previsualiza el bundle en localhost:4173
```

---

## Despliegue con Docker (stack completo)

Desde la **raíz del proyecto** (donde se encuentra el `docker-compose.yml` raíz):

```bash
docker compose up --build -d
```

| Servicio | URL |
|---|---|
| Frontend (React + nginx) | http://localhost:80 |
| Backend (FastAPI) — interno | http://api:8000 (solo red Docker) |

Para detener:

```bash
docker compose down
```

### Arquitectura Docker

```
Browser
  │
  ▼
[nginx :80]
  ├── /           → sirve dist/ (SPA)
  └── /api/*      → proxy → [api :8000] (red interna Docker)
```

---

## Flujo de autenticación

```
1. Usuario ingresa credenciales → POST /api/auth/token
2. Backend devuelve {access_token, refresh_token}
3. Tokens guardados en sessionStorage (se limpian al cerrar la pestaña)
4. Rutas protegidas verifican la existencia del usuario en AuthContext
5. Al expirar el access token → POST /api/auth/refresh
6. Cerrar sesión → limpia sessionStorage y redirige a /login
```

---

## Credenciales de demo

| Campo | Valor |
|---|---|
| Usuario | `admin` |
| Contraseña | `admin123` |
