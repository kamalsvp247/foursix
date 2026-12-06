# Isolated Render preview

This configuration does not authorize production use of the copied code. All three Vite sites build using `node deployment/build-preview.cjs <client|admin|superaffiliate>` with PREVIEW_API_URL set to the dedicated preview API origin. Static publish paths are <app>/dist. Do not set secrets in VITE_* variables. Set SPA fallback rewrite /* to /index.html if supported.

Backend build: cd backend && npm ci && node --check index.js
Backend preview start: node deployment/preview-api.cjs
Backend /healthz reports preview mode; all application API operations are disabled. No MongoDB connection or external financial providers are used. Set PREVIEW_ALLOWED_ORIGINS to the exact frontend origins.

Production gate: confirm source reuse permission and applicable operating approvals; rotate previously committed credentials; audit authentication, authorization (especially admin balance routes), JWT secret fallbacks, payment callbacks, rate limits, external API calls, and CORS. Use a dedicated least-privilege database user and database. Do not reuse BR77 credentials. Validate build and staging tests before enabling the original backend.
