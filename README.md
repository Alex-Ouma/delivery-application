# Delivery Management System (Nairobi)

Monorepo for the Nairobi-focused delivery management platform described in the SRS. The repository hosts:

- `backend/`: Node.js REST API with PostgreSQL persistence.
- `admin-web/`: React admin dashboard for job assignment, monitoring, and reports.
- `rider-app/`: React Native mobile app (Expo) for riders to manage deliveries.
- `packages/shared/`: Shared TypeScript models, schemas, and utilities.

## Getting Started

1. Install Node.js 18+ and pnpm or npm 9+.
2. Install dependencies:
   ```
   npm install
   ```
3. Configure environment variables using the templates in each package.
4. Run individual apps via workspace scripts, e.g.:
   ```
   npm run dev:backend
   npm run dev:admin
   npm run dev:rider
   ```

Refer to `docs/` (coming soon) for detailed setup instructions, architecture decisions, and deployment guides.
