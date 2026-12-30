import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { mapEventRow } from "@/lib/supabase/mappers";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from("events")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  return auth.applyCookies(
    NextResponse.json({ ok: true, events: (data ?? []).map(mapEventRow) })
  );
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const slug = `${toSlug(title)}-${Date.now()}`;
    const images = Array.isArray(body.images)
      ? body.images
      : body.imageUrl
        ? [String(body.imageUrl).trim()]
        : [];

    const { data, error } = await auth.supabase
      .from("events")
      .insert({
        id: `evt-${Date.now()}`,
        slug,
        title,
        event_type: body.eventType ?? "Seminar",
        status: body.status ?? "upcoming",
        date_label: String(body.dateLabel ?? "").trim(),
        location: String(body.location ?? "").trim(),
        collaborators: body.collaborators?.trim() || null,
        topic_tag: String(body.topicTag ?? "").trim(),
        summary: String(body.summary ?? "").trim(),
        images,
        featured: Boolean(body.featured ?? true),
        sort_order: Number(body.sortOrder ?? 50),
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/events");
    return auth.applyCookies(
      NextResponse.json({ ok: true, event: mapEventRow(data) }, { status: 201 })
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
      return NextResponse.json({ ok: false, message: "Event id required." }, { status: 400 });
    }

    const images = Array.isArray(body.images)
      ? body.images
      : body.imageUrl
        ? [String(body.imageUrl).trim()]
        : [];

    const { data, error } = await auth.supabase
      .from("events")
      .update({
        title: String(body.title ?? "").trim(),
        event_type: body.eventType ?? "Seminar",
        status: body.status ?? "upcoming",
        date_label: String(body.dateLabel ?? "").trim(),
        location: String(body.location ?? "").trim(),
        collaborators: body.collaborators?.trim() || null,
        topic_tag: String(body.topicTag ?? "").trim(),
        summary: String(body.summary ?? "").trim(),
        images,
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
    revalidatePath("/events");
    return auth.applyCookies(
      NextResponse.json({ ok: true, event: mapEventRow(data) })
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
    return NextResponse.json({ ok: false, message: "Event id required." }, { status: 400 });
  }

  const { error } = await auth.supabase.from("events").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
  }

  revalidatePath("/");
  revalidatePath("/events");
  return auth.applyCookies(NextResponse.json({ ok: true }));
}
