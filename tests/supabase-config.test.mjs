import assert from "node:assert/strict";
import test from "node:test";
import { resolveSupabaseConfig } from "../lib/supabase-config.ts";

for (const keyName of ["NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"]) {
  test(`${keyName}: requires both URL and key`, () => {
    const config = { NEXT_PUBLIC_SUPABASE_URL: "https://real.supabase.co", [keyName]: "real-key" };

    assert.deepEqual(resolveSupabaseConfig(config, keyName), {
      url: config.NEXT_PUBLIC_SUPABASE_URL,
      key: "real-key",
    });
    assert.throws(() => resolveSupabaseConfig({}, keyName), new RegExp(keyName));
    assert.throws(() => resolveSupabaseConfig({ [keyName]: "real-key" }, keyName));
    assert.throws(() => resolveSupabaseConfig({ NEXT_PUBLIC_SUPABASE_URL: config.NEXT_PUBLIC_SUPABASE_URL }, keyName));
  });
}
