# Portfolio Contact API

NestJS API that validates portfolio contact submissions and sends them through Resend.

## Local setup

1. Run `npm install --prefix api` from the repository root.
2. Copy `api/.env.example` to `api/.env` and set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.
3. Use a sender address verified by Resend. Keep the API key only in `api/.env` or the deployment secret manager.
4. Run `npm run start:api` from the repository root. The API listens on port 3000.
5. In another terminal, run `npm start` for Angular. The Angular dev-server proxy forwards `/api` requests to Nest on port 3000.

The contact endpoint accepts `POST /api/contact`. It is limited to five requests per minute per IP, validates request fields, and includes a honeypot field for basic bot filtering. `GET /api/health` can be used as a health check.

For deployment, set `CORS_ORIGINS` to the exact public portfolio origin and configure the same-origin `/api/contact` route or update `src/environments/environment.ts` to the deployed API URL. Configure Resend values as server-side environment variables; never add them to Angular configuration.