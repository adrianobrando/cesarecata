import "server-only";

import { createClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "./supabase-env";

export function getSupabase() {
  const { url, key } = getSupabaseConfig("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  return createClient(url, key, {
    global: {
      fetch: (input, init) => {
        return fetch(input, { ...init, redirect: "follow" });
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
