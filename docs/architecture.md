# Delivery Management System Architecture

## Overview

This monorepo implements the Nairobi delivery management platform with three deployable clients and a shared backend API. Workspaces are managed via npm workspaces.

- **Backend (`backend/`)**: Node.js + Express REST API, PostgreSQL persistence with TypeORM, JWT auth, and integrations (FCM, Google Maps).
- **Admin Web (`admin-web/`)**: React (Vite) dashboard for administrators to manage riders, jobs, and reports.
- **Rider App (`rider-app/`)**: Expo / React Native mobile app enabling riders to receive assignments, navigate, and update job statuses.
- **Shared (`packages/shared/`)**: Cross-platform TypeScript schemas and utilities consumed by all packages.

## Requirements Traceability

| SRS Section | Implementation Notes |
|-------------|----------------------|
| User Management | Backend `User` entity, auth routes, rider app login placeholder, admin pages for riders. |
| Job Management | `Job` entity, `/jobs` routes, admin Jobs page skeleton, rider job list/detail screens. |
| Location & Routes | `Route` and `Place` entities, shared schemas, placeholder Google Maps integration points in clients. |
| Notifications | Backend `notifications/` folder reserved for FCM, rider app dependencies include `expo-notifications`. |
| Reporting | `/reports` routes, admin Reports page stub. |

## Environment Setup

1. Install Node.js 18+ and npm 9+.
2. From repo root, install dependencies with `npm install`.
3. Copy environment templates (`backend/.env.example`, upcoming templates for web/mobile) and provide secrets.
4. Start individual services via workspace scripts (`npm run dev:backend`, etc.).

## Future Work

- Implement JWT auth & session persistence across clients.
- Build real database migrations, seed Nairobi routes/places.
- Integrate Google Maps (web) and `react-native-maps` (mobile) with backend-provided coordinates.
- Configure Firebase Cloud Messaging for push notifications in rider app.
- Add reporting queries and dashboards.
- Expand automated test coverage (backend Jest, frontend Vitest, mobile RTL).
