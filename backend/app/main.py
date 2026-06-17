from fastapi import FastAPI, HTTPException, status
from jose import JWTError

from .auth import authenticate_user, create_access_token, create_refresh_token, decode_token
from .models import LoginRequest, RefreshRequest, Token

app = FastAPI(
    title="JWT Auth API",
    description="FastAPI application demonstrating JWT authentication with token refresh.",
    version="1.0.0",
)


@app.get("/health", tags=["Health"])
def health_check() -> dict:
    """Liveness probe endpoint."""
    return {"status": "healthy"}


@app.post("/auth/token", response_model=Token, tags=["Auth"])
def login(request: LoginRequest) -> Token:
    """
    Authenticate with username and password.

    Returns an access token (expires in 300 s) and a refresh token (expires in 24 h).
    """
    user = authenticate_user(request.username, request.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return Token(
        access_token=create_access_token({"sub": user["username"]}),
        refresh_token=create_refresh_token({"sub": user["username"]}),
        token_type="bearer",
    )


@app.post("/auth/refresh", response_model=Token, tags=["Auth"])
def refresh(request: RefreshRequest) -> Token:
    """
    Issue a new access token and refresh token using a valid refresh token.
    """
    invalid_exc = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired refresh token",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = decode_token(request.refresh_token)
    except JWTError:
        raise invalid_exc

    if payload.get("type") != "refresh":
        raise invalid_exc

    username: str | None = payload.get("sub")
    if not username:
        raise invalid_exc

    return Token(
        access_token=create_access_token({"sub": username}),
        refresh_token=create_refresh_token({"sub": username}),
        token_type="bearer",
    )
