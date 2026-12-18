# Smart Dhaba

A complete, responsive, QR-based restaurant ordering and management platform for traditional Indian dhabas, built white-label with **Hotel Green Zone (Vatluru)** as the first client.

## Architecture & Tech Stack

- **Frontend (`frontend/`)**: React 19, Vite, Tailwind CSS v4, React Router, Axios, Lucide React (i18next, React Hook Form, Zod, Recharts, STOMP/SockJS in upcoming phases).
- **Backend (`backend/`)**: Java 21, Spring Boot 3.5.6, Spring Web, Spring Data JPA, Spring Security, Spring Validation, Spring WebSocket, Spring Boot Actuator, Flyway, Lombok.
- **Database**: PostgreSQL 16 with UUID primary keys, `timestamptz` columns, explicit `CHECK` constraints, and Flyway migrations.

## Project Structure

```text
smart-dhaba/
├── backend/                 # Spring Boot 3 REST & WebSocket API
├── frontend/                # Vite + React + Tailwind CSS SPA
├── docker-compose.yml       # Local PostgreSQL 16 service
├── AI_AGENT_INSTRUCTIONS.md # Standing engineering & design rules
├── PROJECT_REQUIREMENTS.md  # Full product specification & phase plan
├── DEVELOPMENT_PROGRESS.md  # Phase-by-phase build log
├── OWNER_REVIEW.md          # Items flagged for restaurant owner confirmation
├── API_DOCUMENTATION.md     # REST & WebSocket API contract
├── DATABASE_SCHEMA.md       # PostgreSQL schema & Flyway history
├── TESTING_CHECKLIST.md     # Automated & manual verification status
└── DEPLOYMENT_GUIDE.md      # Production deployment guide (Neon, Render, Vercel)
```

## Local Setup

### Prerequisites

- **Java 21** (`java -version`)
- **Maven 3.9+** (or IntelliJ IDEA bundled Maven)
- **Node.js 20+** and **npm 10+**
- **Docker & Docker Compose** (or a local PostgreSQL 16 instance)

### 1. Environment Configuration

Copy the example environment files (never commit `.env` files):

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Start PostgreSQL (Docker Compose)

```bash
docker compose up -d postgres
```

> **No Docker / PostgreSQL installed locally?**
> For local verification without Docker, the backend test suite and `LocalEmbeddedPostgresApp` launcher use `io.zonky.test:embedded-postgres` (a real in-process PostgreSQL binary):
> ```bash
> cd backend
> mvn spring-boot:test-run -Dspring-boot.run.main-class=com.smartdhaba.LocalEmbeddedPostgresApp
> ```

### 3. Run the Backend (`http://localhost:8080`)

```bash
cd backend
mvn spring-boot:run
```

Flyway automatically runs baseline migration `V1__baseline.sql`, creating `restaurant_settings` and seeding the Hotel Green Zone profile.

Verify health:

```bash
curl http://localhost:8080/api/v1/health
```

### 4. Run the Frontend (`http://localhost:5173`)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser to view the landing page and live API/database health indicator.

### 5. Run Tests

```bash
# Backend integration & unit tests
cd backend
mvn test

# Frontend design system & i18n tests
cd frontend
npm test
```

Browse the interactive design system & English/Telugu component showcase at `http://localhost:5173/style-guide`.

## Documentation Index

- [Development Progress](DEVELOPMENT_PROGRESS.md)
- [Owner Review Items](OWNER_REVIEW.md)
- [API Documentation](API_DOCUMENTATION.md)
- [Database Schema](DATABASE_SCHEMA.md)
- [Testing Checklist](TESTING_CHECKLIST.md)
- [Deployment Guide](DEPLOYMENT_GUIDE.md)
