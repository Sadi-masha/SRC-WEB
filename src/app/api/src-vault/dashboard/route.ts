import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { supabase } = auth;

  const [
    appsRes,
    pendingAppsRes,
    unreadMsgRes,
    membersRes,
    projectsRes,
    achievementsRes,
    eventsRes,
    olympiadRes,
  ] = await Promise.all([
    supabase
      .from("membership_applications")
      .select("id, full_name, preferred_department, preferred_sub_department, district, status, created_at")
      .order("created_at", { ascending: false })
      .limit(6),
    supabase
      .from("membership_applications")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("contact_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "unread"),
    supabase.from("team_members").select("id", { count: "exact", head: true }),
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase.from("achievements").select("id", { count: "exact", head: true }),
    supabase.from("events").select("id, status"),
    supabase.from("olympiads").select("id, slug, title, event_date_label, deadline_label, status, fee_label").limit(1).maybeSingle(),
  ]);

  const eventsList = eventsRes.data ?? [];
  const activeEventsCount = eventsList.filter(
    (e) => e.status === "running" || e.status === "upcoming"
  ).length;

  return auth.applyCookies(
    NextResponse.json({
      ok: true,
      counts: {
        pendingApplications: pendingAppsRes.count ?? 0,
        unreadMessages: unreadMsgRes.count ?? 0,
        members: membersRes.count ?? 0,
        projects: projectsRes.count ?? 0,
        achievements: achievementsRes.count ?? 0,
        activeEvents: activeEventsCount,
        totalEvents: eventsList.length,
      },
      recentApplications: appsRes.data ?? [],
      activeOlympiad: olympiadRes.data ?? null,
    })
  );
}
