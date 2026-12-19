-- Supabase exposes tables in the public schema through its REST API.
-- With row level security on and no policies, nobody can read or write the
-- replies through that API. The Spring Boot app connects as the table owner
-- (postgres), which bypasses RLS, so it keeps working.
ALTER TABLE "reply_messages" ENABLE ROW LEVEL SECURITY;
