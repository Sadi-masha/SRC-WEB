import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseConfig(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return null;
  return { url, key };
}

/**
 * Anonymous/public Supabase client for reading public tables and inserting
 * public form submissions (membership applications & contact inquiries).
 */
export function createPublicSupabaseClient(): SupabaseClient | null {
  const config = getSupabaseConfig();
  if (!config) return null;
  return createClient(config.url, config.key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
}

/**
 * Authenticated Supabase client scoped to a specific access JWT so Postgres
 * RLS policies evaluate `public.is_src_admin()` against the caller's token.
 */
export function createAuthedSupabaseClient(accessToken: string): SupabaseClient {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error("Supabase environment variables are missing.");
  }
  return createClient(config.url, config.key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });
}
