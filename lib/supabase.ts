import { createClient } from "@supabase/supabase-js";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "";
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** True when both public Supabase values are set in `.env`. */
export const isSupabaseConfigured = url.length > 0 && publishableKey.length > 0;

/*
 * SecureStore keeps each value in the device keychain/keystore, but caps a
 * single value at about 2 KB. Supabase sessions can be larger, so the session
 * is split into chunks and reassembled on read.
 */
const CHUNK_SIZE = 1800;
const safeKey = (key: string) => key.replace(/[^A-Za-z0-9._-]/g, "_");

const secureChunkedStorage = {
  async getItem(key: string): Promise<string | null> {
    const base = safeKey(key);
    const count = await SecureStore.getItemAsync(`${base}.count`);
    if (!count) return null;
    const parts: string[] = [];
    for (let i = 0; i < Number(count); i++) {
      const part = await SecureStore.getItemAsync(`${base}.${i}`);
      if (part === null) return null;
      parts.push(part);
    }
    return parts.join("");
  },
  async setItem(key: string, value: string): Promise<void> {
    const base = safeKey(key);
    await secureChunkedStorage.removeItem(key);
    const count = Math.ceil(value.length / CHUNK_SIZE);
    for (let i = 0; i < count; i++) {
      await SecureStore.setItemAsync(
        `${base}.${i}`,
        value.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE)
      );
    }
    await SecureStore.setItemAsync(`${base}.count`, String(count));
  },
  async removeItem(key: string): Promise<void> {
    const base = safeKey(key);
    const count = await SecureStore.getItemAsync(`${base}.count`);
    for (let i = 0; i < Number(count ?? 0); i++) {
      await SecureStore.deleteItemAsync(`${base}.${i}`);
    }
    await SecureStore.deleteItemAsync(`${base}.count`);
  },
};

export const supabase = createClient(
  // Placeholder values keep the app from crashing before `.env` is filled in;
  // the root layout shows a setup screen instead when `isSupabaseConfigured` is false.
  url || "https://example.invalid",
  publishableKey || "missing-key",
  {
    auth: {
      storage: Platform.OS === "web" ? undefined : secureChunkedStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);
