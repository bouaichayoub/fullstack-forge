# ⚡ FullStack Forge

> **Production-ready Spring Boot 3 + Angular 17 starter kit.**
> JWT auth, refresh tokens, role-based access, Stripe payments, Docker — running in under 10 minutes.

---

## What's Inside

| Layer | Technology | Version |
|-------|-----------|---------|
| Backend | Spring Boot | 3.2 |
| Security | Spring Security + JWT (jjwt) | 0.12.3 |
| Database | PostgreSQL + Spring Data JPA | 16 |
| Frontend | Angular (standalone components) | 17 |
| UI | Angular Material | 17 |
| Payments | Stripe Java SDK | 24.x |
| API Docs | SpringDoc OpenAPI / Swagger | 2.3 |
| Container | Docker + Docker Compose | — |
| Proxy | Nginx | alpine |

---

## Features

### 🔐 Authentication & Security
- JWT access token + refresh token rotation
- Silent token refresh in Angular (no logout on expiry)
- `@PreAuthorize` role-based method security
- BCrypt password hashing
- Stateless sessions (no server-side state)
- CORS configured and ready

### 👥 User Management
- Register / Login / Logout / Refresh
- `USER` and `ADMIN` roles
- Admin-only CRUD endpoints (`/api/admin/users`)
- Current user profile endpoint (`/api/me`)

### 💳 Stripe Integration
- Stripe Java SDK wired up and configured
- Ready for checkout sessions, webhooks, subscriptions
- API key injected via environment variable

### 🅰️ Angular Frontend
- Standalone components (no NgModules)
- Angular Signals for reactive state management
- JWT interceptor — auto-attaches `Authorization` header
- Refresh interceptor — silently renews expired tokens
- `authGuard`, `adminGuard`, `guestGuard` route guards
- Login, Register, Dashboard, Profile, Admin Users pages
- Angular Material UI components

### 🐳 Docker
- Multi-stage Dockerfiles (small final images)
- Docker Compose — one command starts everything
- Nginx serves Angular + proxies `/api` to Spring Boot
- PostgreSQL with persistent volume
- Health checks on all services

### 📖 API Documentation
- Swagger UI at `http://localhost:8080/swagger-ui.html`
- OpenAPI spec at `http://localhost:8080/api-docs`

---

## Quick Start (Docker — recommended)

**Prerequisites:** Docker Desktop installed and running.

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/fullstack-forge.git
cd fullstack-forge

# 2. Copy environment file
cp .env.example .env

# 3. (Optional) Edit .env with your Stripe keys and a strong JWT secret

# 4. Start everything
docker-compose up --build

# App is now running:
# Frontend  → http://localhost
# Backend   → http://localhost:8080
# Swagger   → http://localhost:8080/swagger-ui.html
```

That's it. The database is created automatically on first run.

---

## Local Development (without Docker)

### Backend

**Prerequisites:** Java 17+, Maven 3.9+, PostgreSQL running locally.

```bash
cd backend

# Create the database
psql -U postgres -c "CREATE DATABASE forgedb;"

# Set environment variables (or add to application-local.properties)
export DB_URL=jdbc:postgresql://localhost:5432/forgedb
export DB_USERNAME=postgres
export DB_PASSWORD=postgres
export JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970

# Run
mvn spring-boot:run
```

Backend starts on `http://localhost:8080`

### Frontend

**Prerequisites:** Node 20+, npm 9+.

```bash
cd frontend

# Install dependencies
npm install

# Start dev server (proxies /api to localhost:8080)
npm start
```

Frontend starts on `http://localhost:4200`

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_DB` | Database name | `forgedb` |
| `POSTGRES_USER` | DB username | `postgres` |
| `POSTGRES_PASSWORD` | DB password | `postgres` |
| `JWT_SECRET` | HS256 signing secret (hex) | see `.env.example` |
| `JWT_EXPIRATION` | Access token TTL (ms) | `86400000` (24h) |
| `JWT_REFRESH_EXPIRATION` | Refresh token TTL (ms) | `604800000` (7d) |
| `STRIPE_SECRET_KEY` | Stripe secret key | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | `whsec_...` |
| `CORS_ORIGINS` | Allowed frontend origins | `http://localhost:4200` |

> **Generate a secure JWT secret:**
> ```bash
> openssl rand -hex 32
> ```

---

## API Reference

### Auth Endpoints (public)

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | `{email, password, firstName, lastName}` | Create account |
| `POST` | `/api/auth/login` | `{email, password}` | Login, get tokens |
| `POST` | `/api/auth/refresh` | `{refreshToken}` | Get new access token |
| `POST` | `/api/auth/logout` | — | Revoke refresh token |

### User Endpoints (authenticated)

| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| `GET` | `/api/me` | USER+ | Get own profile |
| `GET` | `/api/admin/users` | ADMIN | List all users |
| `GET` | `/api/admin/users/{id}` | ADMIN | Get user by ID |
| `DELETE` | `/api/admin/users/{id}` | ADMIN | Delete user |

### Example: Register + Login

```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","firstName":"John","lastName":"Doe"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Use token
curl http://localhost:8080/api/me \
  -H "Authorization: Bearer <your_access_token>"
```

---

## Project Structure

```
fullstack-forge/
├── backend/                          # Spring Boot application
│   ├── src/main/java/com/fullstackforge/
│   │   ├── config/                   # SecurityConfig, CORS
│   │   ├── controller/               # AuthController, UserController
│   │   ├── dto/                      # Request/Response DTOs
│   │   ├── entity/                   # User, RefreshToken, Role
│   │   ├── repository/               # JPA repositories
│   │   ├── security/                 # JwtUtils, JwtAuthFilter
│   │   └── service/                  # AuthService, RefreshTokenService
│   ├── src/main/resources/
│   │   └── application.properties    # All config with env variable fallbacks
│   └── Dockerfile                    # Multi-stage build
│
├── frontend/                         # Angular 17 application
│   ├── src/app/
│   │   ├── auth/                     # Login, Register components + routes
│   │   ├── core/
│   │   │   ├── guards/               # authGuard, adminGuard, guestGuard
│   │   │   ├── interceptors/         # JWT attach + silent refresh
│   │   │   └── services/             # AuthService (Angular Signals)
│   │   ├── dashboard/                # Shell, Home, Users, Profile pages
│   │   └── shared/models/            # TypeScript interfaces
│   ├── Dockerfile                    # Multi-stage build + Nginx
│   ├── nginx.conf                    # SPA routing + API proxy
│   └── proxy.conf.json               # Dev proxy → backend
│
├── docker-compose.yml                # Full stack: postgres + backend + frontend
├── .env.example                      # All required environment variables
└── README.md
```

---

## Architecture

```
Browser
  │
  ▼
Nginx :80
  ├── /           → Angular SPA (dist files)
  ├── /api/*      → proxy → Spring Boot :8080
  └── /swagger-ui → proxy → Spring Boot :8080
         │
         ▼
   Spring Boot :8080
   ├── JwtAuthFilter (validates every request)
   ├── SecurityConfig (route permissions)
   ├── AuthController (/api/auth/*)
   ├── UserController (/api/me, /api/admin/*)
   └── JPA → PostgreSQL :5432
```

---

## Extending the Kit

### Add a new protected endpoint

```java
// In any @RestController
@GetMapping("/api/products")
@PreAuthorize("hasRole('USER')")
public ResponseEntity<List<Product>> getProducts() {
    // your logic
}
```

### Add a new Angular page

```bash
# Create component
ng generate component dashboard/pages/my-page --standalone

# Add to dashboard.routes.ts
{
  path: 'my-page',
  canActivate: [authGuard],
  loadComponent: () => import('./pages/my-page/my-page.component')
    .then(m => m.MyPageComponent)
}
```

### Enable Stripe checkout

```java
// In a new PaymentController
Stripe.apiKey = stripeApiKey; // already injected via @Value

SessionCreateParams params = SessionCreateParams.builder()
  .setMode(SessionCreateParams.Mode.PAYMENT)
  .setSuccessUrl("http://localhost/success")
  .setCancelUrl("http://localhost/cancel")
  .addLineItem(...)
  .build();

Session session = Session.create(params);
return ResponseEntity.ok(Map.of("url", session.getUrl()));
```

---

## Roadmap (coming in v1.1)

- [ ] Email verification on register (Spring Mail + Brevo)
- [ ] Password reset flow
- [ ] AWS S3 file upload module
- [ ] CI/CD GitHub Actions workflow
- [ ] Multi-tenancy scaffold

---

## License

MIT — use freely in personal and commercial projects.

---

## Support

Questions? Email `support@fullstackforge.dev` or open a GitHub issue.

> Built with ☕ and zero tolerance for boilerplate.
