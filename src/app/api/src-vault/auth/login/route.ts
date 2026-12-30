import { NextResponse } from "next/server";
import { createAuthedSupabaseClient, createPublicSupabaseClient } from "@/lib/supabase/client";
import { safeEqualString, setAdminSessionCookies } from "@/lib/supabase/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      username?: string;
      email?: string;
      password?: string;
    };

    const username = body.username?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";

    if (!username || !email || !password) {
      return NextResponse.json(
        { ok: false, message: "Username, club email, and password are all required." },
        { status: 400 }
      );
    }

    const sb = createPublicSupabaseClient();
    if (!sb) {
      return NextResponse.json(
        { ok: false, message: "Supabase is not configured on this server." },
        { status: 500 }
      );
    }

    // 1. Authenticate email + password via Supabase Auth
    const { data: authData, error: authError } = await sb.auth.signInWithPassword({
      email,
      password,
    });

    if (authError || !authData.session?.access_token || !authData.session.refresh_token) {
      return NextResponse.json(
        { ok: false, message: "Invalid credentials. Please verify username, email, and password." },
        { status: 401 }
      );
    }

    // 2. Verify username + email against `public.admin_users` using the issued JWT
    const authed = createAuthedSupabaseClient(authData.session.access_token);
    const { data: adminRow, error: adminErr } = await authed
      .from("admin_users")
      .select("id, email, username, role, display_name")
      .ilike("email", email)
      .maybeSingle();

    if (adminErr || !adminRow || !safeEqualString(username, adminRow.username)) {
      return NextResponse.json(
        { ok: false, message: "Invalid credentials. Please verify username, email, and password." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      admin: {
        id: adminRow.id,
        email: adminRow.email,
        username: adminRow.username,
        role: adminRow.role,
        displayName: adminRow.display_name,
      },
    });

    setAdminSessionCookies(
      res,
      authData.session.access_token,
      authData.session.refresh_token
    );

    return res;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process sign-in request." },
      { status: 400 }
    );
  }
}
