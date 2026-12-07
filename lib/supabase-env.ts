import "server-only";

import { resolveSupabaseConfig } from "./supabase-config";

export function getSupabaseConfig(
  keyName: "NEXT_PUBLIC_SUPABASE_ANON_KEY" | "SUPABASE_SERVICE_ROLE_KEY",
) {
  const env = process.env;
  const isBuild = env.NEXT_PHASE === "phase-production-build";
  return resolveSupabaseConfig({
    NEXT_PUBLIC_SUPABASE_URL: env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: env.SUPABASE_SERVICE_ROLE_KEY,
  }, keyName, isBuild);
}
