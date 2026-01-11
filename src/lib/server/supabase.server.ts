import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/private';
import type { Database } from '$lib/types/database.types';

/**
 * Creates a Supabase client for server-side use with user's session.
 * Use this for queries that should respect RLS policies.
 */
export function getSupabaseClient(accessToken?: string): SupabaseClient<Database> {
    const supabaseUrl = env.SUPABASE_URL ?? '';
    const supabaseAnonKey = env.SUPABASE_ANON_KEY ?? '';

    const options = accessToken
        ? {
            global: {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        }
        : {};

    return createClient<Database>(supabaseUrl, supabaseAnonKey, options);
}

/**
 * Creates a Supabase admin client that bypasses RLS.
 * Use this ONLY for admin operations and server-side tasks.
 * NEVER expose this to client-side code.
 */
export function getSupabaseAdmin(): SupabaseClient<Database> {
    const supabaseUrl = env.SUPABASE_URL ?? '';
    const supabaseServiceKey = env.SUPABASE_SERVICE_ROLE_KEY ?? '';

    return createClient<Database>(supabaseUrl, supabaseServiceKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    });
}
