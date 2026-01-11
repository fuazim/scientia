import { redirect } from '@sveltejs/kit';
import { getSupabaseAdmin } from './supabase.server.js';
import type { RequestEvent } from '@sveltejs/kit';

export interface Session {
    user: {
        id: string;
        email: string;
        role: 'admin' | 'staff';
        fullName: string;
    };
    accessToken: string;
}

interface Profile {
    full_name: string | null;
    role: 'admin' | 'staff';
}

/**
 * Get the current session from cookies.
 * Returns null if no valid session exists.
 */
export async function getSession(event: RequestEvent): Promise<Session | null> {
    const accessToken = event.cookies.get('sb-access-token');
    const refreshToken = event.cookies.get('sb-refresh-token');

    if (!accessToken) {
        return null;
    }

    const supabase = getSupabaseAdmin();

    // Verify the token
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
        // Try to refresh the session
        if (refreshToken) {
            const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession({
                refresh_token: refreshToken
            });

            if (refreshError || !refreshData.session) {
                return null;
            }

            // Update cookies with new tokens
            event.cookies.set('sb-access-token', refreshData.session.access_token, {
                path: '/',
                httpOnly: true,
                secure: true,
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7 // 1 week
            });

            event.cookies.set('sb-refresh-token', refreshData.session.refresh_token, {
                path: '/',
                httpOnly: true,
                secure: true,
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 30 // 30 days
            });

            // Get profile
            const { data: profile } = await supabase
                .from('profiles')
                .select('full_name, role')
                .eq('id', refreshData.user!.id)
                .single();

            const typedProfile = profile as Profile | null;

            return {
                user: {
                    id: refreshData.user!.id,
                    email: refreshData.user!.email!,
                    role: typedProfile?.role ?? 'staff',
                    fullName: typedProfile?.full_name ?? 'User'
                },
                accessToken: refreshData.session.access_token
            };
        }

        return null;
    }

    // Get profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', user.id)
        .single();

    const typedProfile = profile as Profile | null;

    return {
        user: {
            id: user.id,
            email: user.email!,
            role: typedProfile?.role ?? 'staff',
            fullName: typedProfile?.full_name ?? 'User'
        },
        accessToken
    };
}

/**
 * Check if the current user is an admin.
 * Returns true/false without redirecting.
 */
export async function isAdmin(event: RequestEvent): Promise<boolean> {
    const session = await getSession(event);
    return session?.user.role === 'admin';
}

/**
 * Require admin authentication.
 * Redirects to login if not authenticated or not an admin.
 */
export async function requireAdmin(event: RequestEvent): Promise<Session> {
    const session = await getSession(event);

    if (!session) {
        throw redirect(303, '/admin/login');
    }

    if (session.user.role !== 'admin') {
        throw redirect(303, '/admin/login?error=unauthorized');
    }

    return session;
}
