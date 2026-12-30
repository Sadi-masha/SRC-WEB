import { NextResponse } from "next/server";
import { clearAdminSessionCookies } from "@/lib/supabase/auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  clearAdminSessionCookies(res);
  return res;
}
