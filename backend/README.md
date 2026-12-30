# CountWise Kwara Backend

The backend uses Express, TypeScript, Prisma, and PostgreSQL in both development and production.

## Local development

1. Install PostgreSQL and create a dedicated development database, for example `countwise_dev`.
2. Copy `.env.example` to `.env`.
3. Set `DATABASE_URL` to the local PostgreSQL URL. Do not use the production database for development.
4. Generate a unique `JWT_SECRET` and set it in `.env`. Keep `ADMIN_PASSWORD` local and strong if creating the optional local seed administrator.
5. Install packages with `npm install`, then generate the client with `npx prisma generate`.
6. Check migration state with `npx prisma migrate status` before any migration command.

Example URL shape (replace the placeholders locally):

```text
postgresql://countwise_dev:<URL-ENCODED-PASSWORD>@localhost:5432/countwise_dev?schema=public
```

## Production

Production uses the PostgreSQL connection URL provided by the production database and stored as the `DATABASE_URL` secret in Render. Set `JWT_SECRET`, `FRONTEND_URL`, and other backend secrets in Render's environment settings. Never place these values in source control or frontend `VITE_*` variables.

## Read-only database readiness checks

Before applying a migration:

1. Confirm that `DATABASE_URL` targets the intended development or production PostgreSQL database.
2. Run `npx prisma migrate status`. This checks migration state but does not apply migrations.
3. Inspect schema metadata and record counts with a read-only PostgreSQL client, using a read-only database role where possible. Do not select or publish sensitive row contents.
4. Compare the live schema and `_prisma_migrations` table with the checked-in Prisma schema and migration SQL.
5. Back up production and obtain explicit approval before applying any migration.

Do not use `prisma migrate reset`, `db push`, seed commands, or any data-changing SQL as an inspection step.

The database-backed authentication test is opt-in. Run it only with `TEST_DATABASE_URL` pointing to a disposable PostgreSQL database whose name includes `_test`; it creates and deletes one uniquely named test user. It is skipped when `TEST_DATABASE_URL` is unset:

```powershell
$env:TEST_DATABASE_URL = "postgresql://<test-user>:<URL-ENCODED-PASSWORD>@localhost:5432/countwise_test?schema=public"
npm test -- --run src/services/authService.integration.test.ts
Remove-Item Env:TEST_DATABASE_URL
```

Do not use the production URL for this test.

For a read-only PostgreSQL inventory, use `psql` with the intended URL supplied through a secure local environment variable, then run:

```sql
SELECT table_schema, table_name
FROM information_schema.tables
WHERE table_schema NOT IN ('pg_catalog', 'information_schema')
ORDER BY table_schema, table_name;

SELECT migration_name, finished_at, rolled_back_at
FROM public."_prisma_migrations"
ORDER BY started_at;
```

If `_prisma_migrations` does not exist, report that clearly; do not create or baseline it as part of inspection. To inspect column definitions, query `information_schema.columns` for the tables listed above. Avoid outputting passwords, connection URLs, or personal row contents.

## Secrets

Create local `.env` from `.env.example`; the root `.gitignore` excludes environment files. Generate a unique random JWT secret, for example with Node:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Set `ADMIN_PASSWORD` only when needed for a local seed administrator. It must be strong, is hashed before storage, and is not a database password. Production credentials belong only in the hosting provider's secret settings.
