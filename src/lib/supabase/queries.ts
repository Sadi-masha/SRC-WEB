import { achievementsData } from "@/data/achievements";
import { eventsData } from "@/data/events";
import { teamMembersData } from "@/data/members";
import { olympiadsData, pastOlympiadsData } from "@/data/olympiads";
import { projectsData } from "@/data/projects";
import { departmentsData, siteSettingsData } from "@/data/site";
import { createPublicSupabaseClient } from "@/lib/supabase/client";
import {
  mapAchievementRow,
  mapDepartmentRow,
  mapEventRow,
  mapOlympiadRow,
  mapPastOlympiadRow,
  mapProjectRow,
  mapSiteSettingsRow,
  mapTeamMemberRow,
} from "@/lib/supabase/mappers";
import type {
  Achievement,
  ClubEvent,
  Department,
  Olympiad,
  PastOlympiadRecord,
  Project,
  SiteSettings,
  TeamMember,
} from "@/types/club";

/**
 * Live Supabase read functions for public pages, with graceful fallback
 * to local seed data if the network or env vars are unavailable during build.
 */
export const liveClubData = {
  async getSiteSettings(): Promise<SiteSettings> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return siteSettingsData;
      const { data, error } = await sb
        .from("site_settings")
        .select("*")
        .eq("id", "src-settings-main")
        .maybeSingle();
      if (error || !data) return siteSettingsData;
      return mapSiteSettingsRow(data);
    } catch {
      return siteSettingsData;
    }
  },

  async getDepartments(): Promise<Department[]> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return departmentsData;
      const { data, error } = await sb
        .from("departments")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error || !data || data.length === 0) return departmentsData;
      return data.map(mapDepartmentRow);
    } catch {
      return departmentsData;
    }
  },

  async getTeamMembers(): Promise<TeamMember[]> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return [...teamMembersData].sort((a, b) => a.sortOrder - b.sortOrder);
      const { data, error } = await sb
        .from("team_members")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error || !data) return [...teamMembersData].sort((a, b) => a.sortOrder - b.sortOrder);
      return data.map(mapTeamMemberRow);
    } catch {
      return [...teamMembersData].sort((a, b) => a.sortOrder - b.sortOrder);
    }
  },

  async getProjects(): Promise<Project[]> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return projectsData.filter((p) => p.status === "published");
      const { data, error } = await sb
        .from("projects")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true });
      if (error || !data) return projectsData.filter((p) => p.status === "published");
      return data.map(mapProjectRow);
    } catch {
      return projectsData.filter((p) => p.status === "published");
    }
  },

  async getFeaturedProjects(): Promise<Project[]> {
    const all = await this.getProjects();
    return all.filter((p) => p.featured);
  },

  async getProjectBySlug(slug: string): Promise<Project | undefined> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return projectsData.find((p) => p.slug === slug && p.status === "published");
      const { data, error } = await sb
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      if (error || !data) {
        return projectsData.find((p) => p.slug === slug && p.status === "published");
      }
      return mapProjectRow(data);
    } catch {
      return projectsData.find((p) => p.slug === slug && p.status === "published");
    }
  },

  async getAchievements(): Promise<Achievement[]> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return achievementsData;
      const { data, error } = await sb
        .from("achievements")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error || !data) return achievementsData;
      return data.map(mapAchievementRow);
    } catch {
      return achievementsData;
    }
  },

  async getFeaturedAchievements(): Promise<Achievement[]> {
    const all = await this.getAchievements();
    return all.filter((a) => a.featured);
  },

  async getEvents(): Promise<ClubEvent[]> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return eventsData;
      const { data, error } = await sb
        .from("events")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error || !data) return eventsData;
      return data.map(mapEventRow);
    } catch {
      return eventsData;
    }
  },

  async getOlympiads(): Promise<Olympiad[]> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return olympiadsData;
      const { data, error } = await sb.from("olympiads").select("*");
      if (error || !data) return olympiadsData;
      return data.map(mapOlympiadRow);
    } catch {
      return olympiadsData;
    }
  },

  async getOlympiadBySlug(slug: string): Promise<Olympiad | undefined> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return olympiadsData.find((o) => o.slug === slug);
      const { data, error } = await sb
        .from("olympiads")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error || !data) return olympiadsData.find((o) => o.slug === slug);
      return mapOlympiadRow(data);
    } catch {
      return olympiadsData.find((o) => o.slug === slug);
    }
  },

  async getPastOlympiads(): Promise<PastOlympiadRecord[]> {
    try {
      const sb = createPublicSupabaseClient();
      if (!sb) return pastOlympiadsData;
      const { data, error } = await sb
        .from("past_olympiads")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error || !data) return pastOlympiadsData;
      return data.map(mapPastOlympiadRow);
    } catch {
      return pastOlympiadsData;
    }
  },
};
