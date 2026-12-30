import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const [appsRes, inquiriesRes] = await Promise.all([
    auth.supabase
      .from("membership_applications")
      .select("*")
      .order("created_at", { ascending: false }),
    auth.supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  if (appsRes.error || inquiriesRes.error) {
    return NextResponse.json(
      { ok: false, message: appsRes.error?.message || inquiriesRes.error?.message },
      { status: 500 }
    );
  }

  return auth.applyCookies(
    NextResponse.json({
      ok: true,
      applications: appsRes.data ?? [],
      inquiries: inquiriesRes.data ?? [],
    })
  );
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      type: "application" | "inquiry";
      id: string;
      status: string;
    };

    const table =
      body.type === "inquiry" ? "contact_inquiries" : "membership_applications";

    const { error } = await auth.supabase
      .from(table)
      .update({ status: body.status })
      .eq("id", body.id);

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    return auth.applyCookies(NextResponse.json({ ok: true }));
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");

  if (!id || (type !== "application" && type !== "inquiry")) {
    return NextResponse.json({ ok: false, message: "type and id are required." }, { status: 400 });
  }

  const table = type === "inquiry" ? "contact_inquiries" : "membership_applications";
  const { error } = await auth.supabase.from(table).delete().eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
  }

  return auth.applyCookies(NextResponse.json({ ok: true }));
}
