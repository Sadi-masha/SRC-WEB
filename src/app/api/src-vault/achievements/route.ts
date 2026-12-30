import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { mapAchievementRow } from "@/lib/supabase/mappers";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from("achievements")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  return auth.applyCookies(
    NextResponse.json({ ok: true, achievements: (data ?? []).map(mapAchievementRow) })
  );
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const { data, error } = await auth.supabase
      .from("achievements")
      .insert({
        id: `ach-${Date.now()}`,
        title: String(body.title ?? "").trim(),
        competition_name: String(body.competitionName ?? body.title ?? "").trim(),
        scope: body.scope === "International" ? "International" : "National",
        location: String(body.location ?? "Bangladesh").trim(),
        date_label: String(body.dateLabel ?? "2026").trim(),
        year: Number(body.year ?? 2026),
        outcome: String(body.outcome ?? "Award").trim(),
        outcome_tone: body.outcomeTone ?? "recognition",
        project_title: String(body.projectTitle ?? "").trim(),
        project_slug: body.projectSlug?.trim() || null,
        organizer: body.organizer?.trim() || null,
        summary: String(body.summary ?? "").trim(),
        image_url: body.imageUrl?.trim() || null,
        featured: Boolean(body.featured ?? false),
        sort_order: Number(body.sortOrder ?? 50),
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/achievements");
    return auth.applyCookies(
      NextResponse.json({ ok: true, achievement: mapAchievementRow(data) }, { status: 201 })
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
      return NextResponse.json({ ok: false, message: "Achievement id required." }, { status: 400 });
    }

    const { data, error } = await auth.supabase
      .from("achievements")
      .update({
        title: String(body.title ?? "").trim(),
        competition_name: String(body.competitionName ?? "").trim(),
        scope: body.scope === "International" ? "International" : "National",
        location: String(body.location ?? "").trim(),
        date_label: String(body.dateLabel ?? "").trim(),
        year: Number(body.year ?? 2026),
        outcome: String(body.outcome ?? "").trim(),
        outcome_tone: body.outcomeTone ?? "recognition",
        project_title: String(body.projectTitle ?? "").trim(),
        organizer: body.organizer?.trim() || null,
        summary: String(body.summary ?? "").trim(),
        image_url: body.imageUrl?.trim() || null,
        featured: Boolean(body.featured),
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/achievements");
    return auth.applyCookies(
      NextResponse.json({ ok: true, achievement: mapAchievementRow(data) })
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
    return NextResponse.json({ ok: false, message: "Achievement id required." }, { status: 400 });
  }

  const { error } = await auth.supabase.from("achievements").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
  }

  revalidatePath("/");
  revalidatePath("/achievements");
  return auth.applyCookies(NextResponse.json({ ok: true }));
}
