import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { mapSiteSettingsRow } from "@/lib/supabase/mappers";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from("site_settings")
    .select("*")
    .eq("id", "src-settings-main")
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json(
      { ok: false, message: error?.message || "Site settings not found." },
      { status: 500 }
    );
  }

  return auth.applyCookies(
    NextResponse.json({ ok: true, settings: mapSiteSettingsRow(data) })
  );
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();

    const { data, error } = await auth.supabase
      .from("site_settings")
      .update({
        club_name: String(body.clubName ?? "Sylhet Robotics Club").trim(),
        motto: String(body.motto ?? "").trim(),
        hero_badge: String(body.heroBadge ?? "").trim(),
        hero_headline: String(body.heroHeadline ?? "").trim(),
        hero_subheadline: String(body.heroSubheadline ?? "").trim(),
        hero_image: String(body.heroImage ?? "/images/hero-lab.jpg").trim(),
        address: String(body.address ?? "").trim(),
        email: String(body.email ?? "").trim(),
        phone: String(body.phone ?? "").trim(),
        whatsapp: String(body.whatsapp ?? "").trim(),
        facebook_url: String(body.facebookUrl ?? "").trim(),
        instagram_url: String(body.instagramUrl ?? "").trim(),
        lab_hours: String(body.labHours ?? "").trim(),
        stats_projects_count: Number(body.stats?.projectsCount ?? 4),
        stats_awards_display: String(body.stats?.awardsDisplay ?? "10+").trim(),
        stats_seminars_count: Number(body.stats?.seminarsCount ?? 2),
        stats_olympiads_count: Number(body.stats?.olympiadsCount ?? 1),
        stats_active_members_count: Number(body.stats?.activeMembersCount ?? 30),
        vision: String(body.vision ?? "").trim(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", "src-settings-main")
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/join");
    return auth.applyCookies(
      NextResponse.json({ ok: true, settings: mapSiteSettingsRow(data) })
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid payload." }, { status: 400 });
  }
}
