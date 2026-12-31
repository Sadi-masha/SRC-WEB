import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { mapOlympiadRow } from "@/lib/supabase/mappers";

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
    .from("olympiads")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  return auth.applyCookies(
    NextResponse.json({ ok: true, olympiads: (data ?? []).map(mapOlympiadRow) })
  );
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    if (!title) {
      return NextResponse.json(
        { ok: false, message: "Olympiad title is required." },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(body.slug || title) || `olympiad-${Date.now()}`;
    const slug = baseSlug;
    const id = `olympiad-${slug}-${Date.now()}`;

    const registrationLinks = Array.isArray(body.registrationLinks)
      ? body.registrationLinks.filter((l: { url?: string }) => l?.url?.trim())
      : [];

    const { data, error } = await auth.supabase
      .from("olympiads")
      .insert({
        id,
        slug,
        title,
        co_organizer: String(body.coOrganizer ?? "Sylhet Robotics Club").trim(),
        edition_label: String(body.editionLabel ?? "NEW EDITION").trim(),
        status: body.status ?? "upcoming",
        event_date_iso: String(body.eventDateISO ?? new Date().toISOString()),
        event_date_label: String(body.eventDateLabel ?? "TBA").trim(),
        deadline_label: String(body.deadlineLabel ?? "TBA").trim(),
        venue: String(body.venue ?? "Online (Nationwide Bangladesh)").trim(),
        eligibility: String(body.eligibility ?? "Class 1–12").trim(),
        fee_label: String(body.feeLabel ?? "Free").trim(),
        poster_image: String(body.posterImage ?? "/images/olympiad/stem-olympiad-2027.jpg").trim(),
        summary: String(body.summary ?? "").trim(),
        tracks: Array.isArray(body.tracks) ? body.tracks : [],
        registration_links: registrationLinks,
        documents: Array.isArray(body.documents) ? body.documents : [],
        rules: Array.isArray(body.rules) ? body.rules : [],
        prizes: Array.isArray(body.prizes) ? body.prizes : [],
        syllabus_groups: Array.isArray(body.syllabusGroups) ? body.syllabusGroups : [],
        schedule: Array.isArray(body.schedule) ? body.schedule : [],
        contact_phone: String(body.contactPhone ?? "01897-797237").trim(),
        contact_whatsapp: String(body.contactWhatsapp ?? "01711-388418").trim(),
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/olympiads");
    revalidatePath(`/olympiads/${data.slug}`);
    return auth.applyCookies(
      NextResponse.json({ ok: true, olympiad: mapOlympiadRow(data) }, { status: 201 })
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
      return NextResponse.json({ ok: false, message: "Olympiad id required." }, { status: 400 });
    }

    const { data, error } = await auth.supabase
      .from("olympiads")
      .update({
        title: String(body.title ?? "").trim(),
        co_organizer: String(body.coOrganizer ?? "").trim(),
        edition_label: String(body.editionLabel ?? "").trim(),
        status: body.status ?? "registration_open",
        event_date_label: String(body.eventDateLabel ?? "").trim(),
        deadline_label: String(body.deadlineLabel ?? "").trim(),
        venue: String(body.venue ?? "").trim(),
        eligibility: String(body.eligibility ?? "Class 1–12").trim(),
        fee_label: String(body.feeLabel ?? "").trim(),
        poster_image: String(body.posterImage ?? "/images/olympiad/stem-olympiad-2027.jpg").trim(),
        summary: String(body.summary ?? "").trim(),
        registration_links: Array.isArray(body.registrationLinks)
          ? body.registrationLinks
          : undefined,
        documents: Array.isArray(body.documents) ? body.documents : undefined,
        contact_phone: String(body.contactPhone ?? "").trim(),
        contact_whatsapp: String(body.contactWhatsapp ?? "").trim(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/olympiads");
    revalidatePath(`/olympiads/${data.slug}`);
    return auth.applyCookies(
      NextResponse.json({ ok: true, olympiad: mapOlympiadRow(data) })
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
    return NextResponse.json({ ok: false, message: "Olympiad id required." }, { status: 400 });
  }

  const { error } = await auth.supabase.from("olympiads").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
  }

  revalidatePath("/");
  revalidatePath("/olympiads");
  return auth.applyCookies(NextResponse.json({ ok: true }));
}
