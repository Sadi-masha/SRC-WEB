import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createAuthedSupabaseClient, createPublicSupabaseClient } from "@/lib/supabase/client";

export const ADMIN_ACCESS_COOKIE = "src_vault_at";
export const ADMIN_REFRESH_COOKIE = "src_vault_rt";

export interface AdminProfile {
  id: string;
  email: string;
  username: string;
  role: string;
  displayName: string;
}

export function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function setAdminSessionCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string
): void {
  const isProd = process.env.NODE_ENV === "production";
  response.cookies.set(ADMIN_ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: 60 * 60 * 24, // 24h (token refresh handles expiry)
  });
  response.cookies.set(ADMIN_REFRESH_COOKIE, refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: 60 * 60 * 24 * 14, // 14d
  });
}

export function clearAdminSessionCookies(response: NextResponse): void {
  response.cookies.set(ADMIN_ACCESS_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  response.cookies.set(ADMIN_REFRESH_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

async function verifyAdminToken(accessToken: string): Promise<{
  supabase: SupabaseClient;
  admin: AdminProfile;
} | null> {
  const supabase = createAuthedSupabaseClient(accessToken);
  const { data: userData, error: userErr } = await supabase.auth.getUser(accessToken);
  if (userErr || !userData.user?.email) return null;

  const { data: adminRow, error: adminErr } = await supabase
    .from("admin_users")
    .select("id, email, username, role, display_name")
    .ilike("email", userData.user.email)
    .maybeSingle();

  if (adminErr || !adminRow) return null;

  return {
    supabase,
    admin: {
      id: adminRow.id,
      email: adminRow.email,
      username: adminRow.username,
      role: adminRow.role,
      displayName: adminRow.display_name,
    },
  };
}

/**
 * Resolves the authenticated admin Supabase client from HttpOnly cookies.
 * Returns null if missing, expired (and unrefreshable), or not in `admin_users`.
 */
export async function getAdminSession(): Promise<{
  supabase: SupabaseClient;
  admin: AdminProfile;
  refreshedTokens?: { accessToken: string; refreshToken: string };
} | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ADMIN_ACCESS_COOKIE)?.value;
  const refreshToken = cookieStore.get(ADMIN_REFRESH_COOKIE)?.value;

  if (accessToken) {
    const verified = await verifyAdminToken(accessToken);
    if (verified) return verified;
  }

  if (refreshToken) {
    const pub = createPublicSupabaseClient();
    if (!pub) return null;
    const { data, error } = await pub.auth.refreshSession({ refresh_token: refreshToken });
    if (!error && data.session?.access_token && data.session.refresh_token) {
      const verified = await verifyAdminToken(data.session.access_token);
      if (verified) {
        return {
          ...verified,
          refreshedTokens: {
            accessToken: data.session.access_token,
            refreshToken: data.session.refresh_token,
          },
        };
      }
    }
  }

  return null;
}

export async function requireAdminApi(): Promise<
  | {
      ok: true;
      supabase: SupabaseClient;
      admin: AdminProfile;
      applyCookies: (res: NextResponse) => NextResponse;
    }
  | { ok: false; response: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, message: "Unauthorized. Please sign in to the control panel." },
        { status: 401 }
      ),
    };
  }

  return {
    ok: true,
    supabase: session.supabase,
    admin: session.admin,
    applyCookies: (res: NextResponse) => {
      if (session.refreshedTokens) {
        setAdminSessionCookies(
          res,
          session.refreshedTokens.accessToken,
          session.refreshedTokens.refreshToken
        );
      }
      return res;
    },
  };
}
