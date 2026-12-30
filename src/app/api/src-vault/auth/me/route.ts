import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return auth.applyCookies(NextResponse.json({ ok: true, admin: auth.admin }));
}
