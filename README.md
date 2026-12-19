# Farasha

A small interactive love-letter website: a **React** frontend (Vite), a
**Spring Boot** (Java) API and a **Supabase PostgreSQL** database whose schema is
managed with **Prisma**. Charming pink background, butterflies, random-color
pigeons and little winged hearts flying on every page, premium serif headings
(Playfair Display) with clean body text (Poppins).

## Flow

1. **Hi Butterfly**, then *a.k.a. Tuktuki*, *a.k.a. Nam Ji Hyun* and
   *notably regarded as Bou!!* appear one by one, then **Continue**.
2. **Do you miss me?** Yes works. No jumps away whenever the cursor or a finger
   gets near it.
3. **I missed you infinity ∞**, then after 1.5 s **Do you want to go to the next
   page?** (Yes works, No jumps away).
4. **Did you forget me already?** This time Yes jumps away and No works.
5. **So you love me?** Yes works, No jumps away. Yes shows
   **I love you 3000/365/24/7** with confetti.
6. A white, 3D-shaded letter pigeon flies in from the right and drops a gift box.
7. Opening the gift shows your letter (up to 1,246 characters) for **1 minute**,
   with a thin line that shrinks from right to left. A "Write back to me" box
   (max 1,246 characters) saves a reply to the database. Anything typed but not
   sent is delivered automatically when the minute ends.
8. The website closes: curtains draw shut and the goodbye message appears,
   **Let's do porda and get married soon**.

## Things to customise

| What | Where |
| --- | --- |
| Letter text (max 1,246 characters) | `giftMessage` in `frontend/src/config.js` |
| How long the letter stays open, default 60 s | `letterSeconds` in `frontend/src/config.js` |
| Greeting lines | `GREETING_LINES` in `frontend/src/components/Greeting.jsx` |
| Goodbye text | `frontend/src/components/Goodbye.jsx` |
| Number of butterflies, hearts and pigeons | `<Flyers butterflies={12} hearts={14} pigeons={8} />` in `frontend/src/App.jsx` |
| API address if the frontend is hosted elsewhere | `VITE_API_BASE_URL` env variable at build time |

Tip: add `?countdown=5` to the address to test the letter with 5 seconds.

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
mvn spring-boot:run                  # http://localhost:8123
```

Open http://localhost:8123, go through the flow and send a reply. It shows up in
Supabase → Table Editor → `reply_messages`.

While working on the frontend, keep the API running and run `npm run dev` in
`frontend/`, then open http://localhost:5173. Vite reloads on every change and
forwards `/api` calls to the API on port 8123.

The API runs on port **8123** by default. Set `PORT` in `backend/.env` to change it
(and `API_PROXY_TARGET`, for example `http://localhost:9000`, when running `npm run dev`).
Other optional backend settings: `CORS_ORIGINS`, `FRONTEND_DIR`.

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
curl -H "X-Admin-Token: some-secret" http://localhost:8123/api/replies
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
