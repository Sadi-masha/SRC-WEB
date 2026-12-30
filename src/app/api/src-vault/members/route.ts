import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { mapTeamMemberRow } from "@/lib/supabase/mappers";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from("team_members")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  return auth.applyCookies(
    NextResponse.json({ ok: true, members: (data ?? []).map(mapTeamMemberRow) })
  );
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const id = `member-${Date.now()}`;

    const { data, error } = await auth.supabase
      .from("team_members")
      .insert({
        id,
        full_name: String(body.fullName ?? "").trim(),
        role: String(body.role ?? "").trim(),
        main_department: body.mainDepartment === "Software" ? "Software" : "Hardware",
        sub_department: String(body.subDepartment ?? "").trim(),
        chapter: String(body.chapter ?? "Temuki, SUST, Sylhet").trim(),
        tier: body.tier === "leadership" ? "leadership" : "member",
        bio: body.bio?.trim() || null,
        avatar_url: body.avatarUrl?.trim() || null,
        socials: body.socials && typeof body.socials === "object" ? body.socials : {},
        batch: String(body.batch ?? "2026").trim(),
        is_placeholder: false,
        sort_order: Number(body.sortOrder ?? 100),
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/members");
    revalidatePath("/about");
    return auth.applyCookies(
      NextResponse.json({ ok: true, member: mapTeamMemberRow(data) }, { status: 201 })
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid payload." }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ ok: false, message: "Member id is required." }, { status: 400 });
    }

    const { data, error } = await auth.supabase
      .from("team_members")
      .update({
        full_name: String(body.fullName ?? "").trim(),
        role: String(body.role ?? "").trim(),
        main_department: body.mainDepartment === "Software" ? "Software" : "Hardware",
        sub_department: String(body.subDepartment ?? "").trim(),
        chapter: String(body.chapter ?? "Sylhet Lab").trim(),
        tier: body.tier === "leadership" ? "leadership" : "member",
        bio: body.bio?.trim() || null,
        avatar_url: body.avatarUrl?.trim() || null,
        socials: body.socials && typeof body.socials === "object" ? body.socials : {},
        batch: String(body.batch ?? "2026").trim(),
        is_placeholder: Boolean(body.isPlaceholder ?? false),
        sort_order: Number(body.sortOrder ?? 100),
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/members");
    revalidatePath("/about");
    return auth.applyCookies(
      NextResponse.json({ ok: true, member: mapTeamMemberRow(data) })
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, message: "Member id is required." }, { status: 400 });
  }

  const { error } = await auth.supabase.from("team_members").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
  }

  revalidatePath("/members");
  revalidatePath("/about");
  return auth.applyCookies(NextResponse.json({ ok: true }));
}
