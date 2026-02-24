# Song App

A simple REST API for managing songs, users, reviews, admin and super-admin operations.

## Quick links
- Entry point: [`src/server.js`](src/server.js)  
- Express app: [`src/index.js`](src/index.js)  
- Routes aggregator: [`src/routes.js`](src/routes.js)  
- DB config: [`src/config/db.js`](src/config/db.js)  
- Mailer: [`src/config/mailer.js`](src/config/mailer.js)  
- OTP util: [`generateOtp`](src/utils/otp.js) — [`src/utils/otp.js`](src/utils/otp.js)  
- Auth services: [`registerUser`, `loginUser`, `verifyOTP`, `forgotPassword`, `resetPassword`](src/modules/auth/service.js) — [`src/modules/auth/service.js`](src/modules/auth/service.js)  
- Auth middlewares: [`protect`, `authorize`](src/middlewares/auth.js) — [`src/middlewares/auth.js`](src/middlewares/auth.js)  
- Modules routes:
  - Auth: [`src/modules/auth/routes.js`](src/modules/auth/routes.js)
  - Songs: [`src/modules/songs/routes.js`](src/modules/songs/routes.js)
  - Reviews: [`src/modules/reviews/routes.js`](src/modules/reviews/routes.js)
  - Admin: [`src/modules/admin/routes.js`](src/modules/admin/routes.js)
  - Super Admin: [`src/modules/superAdmin/routes.js`](src/modules/superAdmin/routes.js)
- Migrations: [`migrations/`](migrations)

## Requirements
- Node.js (v16+)
- PostgreSQL
- Environment variables (see `.env`)

## Important environment variables
- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME
- JWT_SECRET
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
- HOST, PORT

The project loads env vars via `dotenv` when running the start script.

## Install & run

1. Install dependencies:
```sh
npm install
```

2. Ensure Postgres is running and the database from `DB_NAME` exists.

3. Run migrations (uses db-migrate and reads env via dotenv):
```sh
# run with env preloaded
node -r dotenv/config ./node_modules/.bin/db-migrate up -e development

# or using npx if preferred
npx db-migrate up -e development
```

4. Start the server:
```sh
npm start
```
This runs the command in [`package.json`](package.json) which starts [`src/server.js`](src/server.js).

## Database & Migrations
Migrations are in the [`migrations/`](migrations) folder and SQL fragments are in `migrations/sqls/`. The DB migration configuration is in [`database.json`](database.json).

Key migration files:
- Users table: `migrations/20260215071627-users-table.js` (+ sqls)
- Songs table: `migrations/20260217064527-songs-table.js` (+ sqls)
- Reviews table: `migrations/20260218211744-reviews-table.js` (+ sqls)
- OTP-related migrations: `migrations/20260219051505-add-otp-column.js`, `migrations/20260219055143-expand-otp-column.js`, `migrations/20260219081706-add-reset-otp.js`

## API overview
- Auth: register, login, verify OTP, forgot/reset password — routes defined in [`src/modules/auth/routes.js`](src/modules/auth/routes.js) and implemented in [`src/modules/auth/controller.js`](src/modules/auth/controller.js). Business logic in [`src/modules/auth/service.js`](src/modules/auth/service.js) (uses [`generateOtp`](src/utils/otp.js) and [`src/config/mailer.js`](src/config/mailer.js)).
- Songs: list, details, create, update, delete — routes in [`src/modules/songs/routes.js`](src/modules/songs/routes.js), controllers in [`src/modules/songs/controller.js`](src/modules/songs/controller.js), queries in [`src/modules/songs/service.js`](src/modules/songs/service.js).
- Reviews: add/update and list reviews — [`src/modules/reviews/routes.js`](src/modules/reviews/routes.js) and [`src/modules/reviews/controller.js`](src/modules/reviews/controller.js), DB access in [`src/modules/reviews/service.js`](src/modules/reviews/service.js).
- Admin & Super Admin areas protect routes using [`protect`](src/middlewares/auth.js) and role-checking via [`authorize`](src/middlewares/auth.js).

## Notes & tips
- Email sending uses [`nodemailer` configured in src/config/mailer.js](src/config/mailer.js). Ensure SMTP env vars are correct; server verifies at startup in [`src/server.js`](src/server.js).
- DB connection is configured in [`src/config/db.js`](src/config/db.js) (uses `pg-promise`).
- Validation uses Joi schemas found in module `validation.js` files, and requests are validated by [`src/middlewares/validate.js`](src/middlewares/validate.js).
- Global error handling and 404 are implemented in [`src/index.js`](src/index.js).

## Troubleshooting
- If migrations fail, confirm env vars and DB existence. See [`database.json`](database.json).
- If emails fail, check SMTP credentials and the verification log printed by [`src/server.js`](src/server.js).
- Server logs database connectivity (see [`src/config/db.js`](src/config/db.js) and the startup logs in [`src/server.js`](src/server.js)).

## License
ISC