import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '$lib/types/database.types';

/**
 * Creates a Supabase client for client-side use.
 * This client respects RLS policies and should be used for user interactions.
 * 
 * Note: Pass the URL and key from the server to avoid exposing env variables.
 */
export function createClientSupabase(url: string, anonKey: string): SupabaseClient<Database> {
    return createClient<Database>(url, anonKey);
}
