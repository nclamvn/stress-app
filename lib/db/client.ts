/**
 * Supabase Client Configuration
 *
 * Provides configured Supabase clients for different contexts:
 * - Browser client (for client components)
 * - Server client (for server components, API routes)
 * - Admin client (for server-side operations with elevated privileges)
 *
 * Usage:
 * - Client components: import { createBrowserClient } from '@/lib/db/client'
 * - Server components: import { createServerClient } from '@/lib/db/client'
 * - API routes: import { createRouteHandlerClient } from '@/lib/db/client'
 */

import { createBrowserClient as createSupabaseBrowserClient } from '@supabase/ssr';
import { createServerClient as createSupabaseServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// ============================================================================
// ENVIRONMENT VARIABLES
// ============================================================================

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Validation in development
if (process.env.NODE_ENV === 'development') {
  if (!SUPABASE_URL) {
    console.warn('⚠️ Missing NEXT_PUBLIC_SUPABASE_URL environment variable');
  }
  if (!SUPABASE_ANON_KEY) {
    console.warn('⚠️ Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable');
  }
}

// ============================================================================
// BROWSER CLIENT
// ============================================================================

/**
 * Creates a Supabase client for use in browser/client components.
 * Uses the anon key and respects RLS policies.
 *
 * @example
 * ```tsx
 * 'use client'
 * import { createBrowserClient } from '@/lib/db/client'
 *
 * export function MyComponent() {
 *   const supabase = createBrowserClient()
 *   // ...
 * }
 * ```
 */
export function createBrowserClient() {
  return createSupabaseBrowserClient<Database>(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
}

// ============================================================================
// SERVER CLIENT (for Server Components)
// ============================================================================

/**
 * Creates a Supabase client for use in Server Components.
 * Requires cookies to be passed for authentication.
 *
 * @example
 * ```tsx
 * // app/dashboard/page.tsx
 * import { createServerClient } from '@/lib/db/client'
 * import { cookies } from 'next/headers'
 *
 * export default async function DashboardPage() {
 *   const supabase = createServerClient(cookies())
 *   const { data: user } = await supabase.auth.getUser()
 *   // ...
 * }
 * ```
 */
export function createServerClient(cookieStore: ReturnType<typeof import('next/headers').cookies>) {
  return createSupabaseServerClient<Database>(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: object) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch {
            // Server component can't set cookies
          }
        },
        remove(name: string, options: object) {
          try {
            cookieStore.set({ name, value: '', ...options });
          } catch {
            // Server component can't set cookies
          }
        },
      },
    }
  );
}

// ============================================================================
// ROUTE HANDLER CLIENT (for API Routes)
// ============================================================================

/**
 * Creates a Supabase client for use in Route Handlers (API routes).
 * Properly handles cookies for authentication.
 *
 * @example
 * ```ts
 * // app/api/missions/route.ts
 * import { createRouteHandlerClient } from '@/lib/db/client'
 * import { cookies } from 'next/headers'
 *
 * export async function GET() {
 *   const supabase = createRouteHandlerClient(cookies())
 *   // ...
 * }
 * ```
 */
export function createRouteHandlerClient(cookieStore: ReturnType<typeof import('next/headers').cookies>) {
  return createSupabaseServerClient<Database>(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: object) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: object) {
          cookieStore.set({ name, value: '', ...options });
        },
      },
    }
  );
}

// ============================================================================
// ADMIN CLIENT (for Server-Side Operations)
// ============================================================================

/**
 * Creates a Supabase admin client with service role key.
 * BYPASSES RLS - use with caution, only for server-side operations.
 *
 * This client should only be used in:
 * - Server-side cron jobs
 * - Admin API routes
 * - Background workers
 * - Database seeding
 *
 * @example
 * ```ts
 * // scripts/seed.ts
 * import { createAdminClient } from '@/lib/db/client'
 *
 * const supabase = createAdminClient()
 * await supabase.from('missions').insert([...])
 * ```
 */
export function createAdminClient() {
  if (!SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for admin client');
  }

  return createClient<Database>(
    SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type { Database };
export type SupabaseClient = ReturnType<typeof createBrowserClient>;
export type SupabaseAdminClient = ReturnType<typeof createAdminClient>;
