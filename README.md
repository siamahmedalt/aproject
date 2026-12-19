# Farasha

A small interactive "Do you miss me?" website: a **React** frontend (Vite), a
**Spring Boot** (Java) API and a **PostgreSQL** database whose schema is managed
with **Prisma**. The design is a charming pink background with
butterflies and pigeons and curly italic fonts (Lobster Two italic and Dancing
Script) with outlined edges.

## Flow

1. **Do you miss me?** with 3D **Yes** and **No** buttons. **No** jumps somewhere
   else whenever the cursor (or a finger) gets near it.
2. **Yes** turns the page pink with yellow, green, brown and blue butterflies and
   random-color pigeons flying around, and shows
   **I KNOW!!! I missed you too!!**. After 1.5 s: **How's your life been lately?**
   with *Impressively good*, *Extremely good* and *Good to go* (confetti on click).
3. 3 s later a big pigeon flies right to left and drops a mystery gift.
4. Opening the gift shows the message (up to 1,246 characters) and starts a
   3-minute countdown, shown as a thin line that shrinks from right to left.
5. Then **Do you have anything to say?**
   - **Yes**: a reply box (max 1,246 characters) that is saved through the API.
   - **No**: plays your custom animation.

## Things to customise

| What | Where |
| --- | --- |
| Text inside the gift (max 1,246 characters) | `giftMessage` in `frontend/src/config.js` |
| Countdown length, default 180 s | `countdownSeconds` in `frontend/src/config.js` |
| API address if the frontend is hosted elsewhere | `VITE_API_BASE_URL` env variable at build time |
| Your animation for the "No" answer | `frontend/src/components/NoAnimation.jsx` |
| Number of butterflies and pigeons | `<Flyers butterflies={14} pigeons={14} />` in `frontend/src/App.jsx` |

Tip: add `?countdown=5` to the URL to test the flow with a 5-second countdown.

## Project layout

```
frontend/   React 19 + Vite app (src/components, src/config.js, src/styles.css)
backend/    Spring Boot 4 API (Java 21, Maven, Spring Data JPA)
database/   Prisma schema + migrations for Supabase PostgreSQL
```

## Setup with Supabase

Requirements: Java 21, Maven, Node 20.19+ (or 22+), and a free
[Supabase](https://supabase.com) project. No Docker or local PostgreSQL needed.

### 1. Get your Supabase connection details

In your Supabase project, click **Connect** at the top and copy the
**Session pooler** connection string (port **5432**):

```
postgresql://postgres.<PROJECT_REF>:<PASSWORD>@aws-0-<REGION>.pooler.supabase.com:5432/postgres
```

Use the session pooler for everything. It works on IPv4 networks (the "Direct
connection" host is IPv6-only) and supports Prisma migrations (the transaction
pooler on port 6543 does not).

### 2. Create the table with Prisma

```sh
cd database
cp .env.example .env
```

Edit `database/.env` and paste your string, with `?sslmode=require` at the end:

```
DATABASE_URL="postgresql://postgres.<PROJECT_REF>:<PASSWORD>@aws-0-<REGION>.pooler.supabase.com:5432/postgres?sslmode=require"
```

If the password has symbols like `@ # / ?`, URL-encode them here (`@` → `%40`). Then:

```sh
npm install
npx prisma migrate deploy
```

This creates `reply_messages` and turns on row level security for it, so the
replies can't be read through Supabase's public REST API. Check it in Supabase →
**Table Editor**.

### 3. Connect the Spring Boot API

```sh
cd ../backend
cp .env.example .env
```

Edit `backend/.env`. Spring Boot reads this file on startup. Use the JDBC form
of the URL, with the username and password on their own lines, no quotes, and
the password **not** URL-encoded:

```
DB_URL=jdbc:postgresql://aws-0-<REGION>.pooler.supabase.com:5432/postgres?sslmode=require
DB_USER=postgres.<PROJECT_REF>
DB_PASSWORD=<PASSWORD>
ADMIN_TOKEN=
```

Real environment variables with the same names override the file, which is
handy when you deploy.

### 4. Build the React app and start everything

```sh
cd ../frontend
npm install
npm run build                        # outputs frontend/dist

cd ../backend
mvn spring-boot:run                  # http://localhost:8080
```

Open http://localhost:8080, go through the flow and send a reply. It shows up in
Supabase → Table Editor → `reply_messages`.

While working on the frontend, keep the API running and run `npm run dev` in
`frontend/`, then open http://localhost:5173. Vite reloads on every change and
forwards `/api` calls to the API on port 8080.

Other optional backend settings: `PORT`, `CORS_ORIGINS`, `FRONTEND_DIR`.

### Troubleshooting

| Problem | Fix |
| --- | --- |
| `password authentication failed` | The user must be `postgres.<PROJECT_REF>`, not just `postgres`. |
| Connection timeout | You are using the direct `db.<ref>.supabase.co` host on an IPv4 network. Use the session pooler. |
| `prepared statement ... already exists` | You are on the transaction pooler (port 6543). Switch to port 5432. |
| `Could not resolve placeholder 'DB_URL'` | `backend/.env` is missing, or you started the app from another folder. Run it from `backend/`. |
| App stops with a schema validation error | Run `npx prisma migrate deploy` in `database/` first. |

`.env` files are ignored by git. Never commit them.

## Database schema (Prisma)

`database/prisma/schema.prisma`

```prisma
model ReplyMessage {
  id        String   @id @default(uuid()) @db.Uuid
  message   String   @db.VarChar(1246)
  userAgent String?  @map("user_agent") @db.VarChar(512)
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz(6)

  @@index([createdAt])
  @@map("reply_messages")
}
```

Prisma owns the schema and migrations. The Java entity
`backend/src/main/java/com/farasha/api/reply/ReplyMessage.java` maps the same
table, and Hibernate runs with `ddl-auto=validate`, so the app refuses to start
if the two ever drift apart.

## API

| Method | Path | Body / headers | Result |
| --- | --- | --- | --- |
| POST | `/api/replies` | `{"message": "..."}` (1 to 1,246 chars) | `201` with the saved reply |
| GET | `/api/replies` | header `X-Admin-Token: <ADMIN_TOKEN>` | all replies, newest first |

Errors come back as `{"error": "..."}` with status 400 or 401.

To read the replies, set `ADMIN_TOKEN=some-secret` in `backend/.env`, restart the API and run:

```sh
curl -H "X-Admin-Token: some-secret" http://localhost:8080/api/replies
```

## Tests

```sh
cd frontend && npm test     # React tests (Vitest + Testing Library)
cd backend && mvn test      # API tests
```

The API tests never touch Supabase. During `mvn test`,
`backend/src/test/resources/application.properties` replaces the normal settings
and points the app at a throwaway in-memory H2 database, so `backend/.env` is
not read and your real replies are safe.
