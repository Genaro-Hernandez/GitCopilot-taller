# Backend — JWT Auth API

FastAPI application that demonstrates JSON Web Token (JWT) authentication with access-token / refresh-token rotation.

---

## Tecnologías

| Herramienta | Versión mínima | Propósito |
|---|---|---|
| Python | 3.11 | Runtime |
| FastAPI | 0.111 | Framework web |
| Uvicorn | 0.30 | Servidor ASGI |
| python-jose | 3.3 | Generación y validación de JWTs |
| passlib\[bcrypt\] | 1.7.4 | Hashing de contraseñas |
| bcrypt | ≥ 3.2, < 4.0 | Backend de hashing (compatible con passlib 1.7.x) |
| Pydantic v2 | 2.7 | Validación de datos |
| Poetry | 1.8 | Gestión de dependencias |
| Docker / Compose | — | Contenedores |

---

## Estructura del proyecto

```
backend/
├── app/
│   ├── __init__.py
│   ├── config.py      # Variables de configuración (Settings / pydantic-settings)
│   ├── auth.py        # Lógica de autenticación y manejo de tokens
│   ├── models.py      # Esquemas Pydantic (request / response)
│   └── main.py        # Aplicación FastAPI y endpoints
├── Dockerfile
├── docker-compose.yml
├── pyproject.toml
└── README.md
```

---

## Endpoints

### `POST /auth/token` — Obtener tokens

Autentica al usuario y devuelve un par de tokens.

**Request body**

```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response `200 OK`**

```json
{
  "access_token": "<jwt>",
  "refresh_token": "<jwt>",
  "token_type": "bearer"
}
```

| Campo | Descripción |
|---|---|
| `access_token` | Token de acceso. Expira en **300 segundos**. |
| `refresh_token` | Token de refresco. Expira en **24 horas**. |

**Errores**

| Código | Motivo |
|---|---|
| `401 Unauthorized` | Credenciales incorrectas. |

---

### `POST /auth/refresh` — Renovar tokens

Genera un nuevo par de tokens a partir de un refresh token válido.

**Request body**

```json
{
  "refresh_token": "<jwt>"
}
```

**Response `200 OK`** — mismo esquema que `/auth/token`.

**Errores**

| Código | Motivo |
|---|---|
| `401 Unauthorized` | Token inválido, expirado o de tipo incorrecto. |

---

### `GET /health` — Estado del servicio

```json
{ "status": "healthy" }
```

---

## Despliegue con Docker

### Requisitos previos

- [Docker](https://docs.docker.com/get-docker/) ≥ 24
- [Docker Compose](https://docs.docker.com/compose/) ≥ 2

### Variables de entorno

| Variable | Valor por defecto | Descripción |
|---|---|---|
| `SECRET_KEY` | `change-this-secret-key-in-production` | Clave para firmar los JWTs. **Cambiar siempre en producción.** |
| `ACCESS_TOKEN_EXPIRE_SECONDS` | `300` | Duración del access token en segundos. |
| `REFRESH_TOKEN_EXPIRE_SECONDS` | `86400` | Duración del refresh token en segundos. |

> Generar una clave segura:
> ```bash
> python -c "import secrets; print(secrets.token_hex(32))"
> ```

### Iniciar la aplicación

```bash
# Desde el directorio backend/
docker compose up --build -d
```

La API quedará disponible en `http://localhost:8000`.

La documentación interactiva (Swagger UI) estará en `http://localhost:8000/docs`.

### Detener la aplicación

```bash
docker compose down
```

---

## Desarrollo local (sin Docker)

### Requisitos previos

- Python 3.11+
- [Poetry](https://python-poetry.org/docs/#installation)

### Instalación

```bash
# Desde el directorio backend/
poetry install
```

### Ejecutar el servidor

```bash
poetry run uvicorn app.main:app --reload
```

La API quedará disponible en `http://localhost:8000`.

---

## Ejemplo de uso con curl

```bash
# 1. Obtener tokens
curl -s -X POST http://localhost:8000/auth/token \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}' | python -m json.tool

# 2. Refrescar tokens (sustituir <refresh_token> por el valor obtenido arriba)
curl -s -X POST http://localhost:8000/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refresh_token": "<refresh_token>"}' | python -m json.tool
```

---

## Notas de seguridad

- El `SECRET_KEY` por defecto **no debe usarse en producción**. Reemplázalo siempre por un valor generado aleatoriamente.
- Los usuarios de ejemplo están en memoria (`auth.py`). En un entorno real, reemplaza `USERS_DB` por una base de datos.
- Considera usar HTTPS (TLS) delante de la API para proteger los tokens en tránsito.
