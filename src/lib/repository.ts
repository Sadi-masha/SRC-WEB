import { achievementsData } from "@/data/achievements";
import { eventsData } from "@/data/events";
import { teamMembersData } from "@/data/members";
import { olympiadsData, pastOlympiadsData } from "@/data/olympiads";
import { projectsData } from "@/data/projects";
import { departmentsData, siteSettingsData } from "@/data/site";
import type {
  Achievement,
  ClubEvent,
  ContactInquiryPayload,
  Department,
  MembershipApplicationPayload,
  Olympiad,
  PastOlympiadRecord,
  Project,
  SiteSettings,
  SubmissionResult,
  TeamMember,
} from "@/types/club";

/**
 * Centralized data repository for Sylhet Robotics Club.
 *
 * Phase 1 (Current): Backed by typed static modules in `src/data/*`.
 * Phase 2 (Admin Panel): Swap each getter/mutation to query/insert against
 * Supabase tables (`site_settings`, `projects`, `achievements`, `events`,
 * `olympiads`, `team_members`, `membership_applications`, `contact_inquiries`)
 * without modifying any public page components.
 */
export const clubRepository = {
  getSiteSettings(): SiteSettings {
    return siteSettingsData;
  },

  getDepartments(): Department[] {
    return departmentsData;
  },

  getTeamMembers(): TeamMember[] {
    return [...teamMembersData].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  getProjects(): Project[] {
    return projectsData.filter((p) => p.status === "published");
  },

  getFeaturedProjects(): Project[] {
    return projectsData.filter((p) => p.status === "published" && p.featured);
  },

  getProjectBySlug(slug: string): Project | undefined {
    return projectsData.find((p) => p.slug === slug && p.status === "published");
  },

  getAchievements(): Achievement[] {
    return achievementsData;
  },

  getFeaturedAchievements(): Achievement[] {
    return achievementsData.filter((a) => a.featured);
  },

  getEvents(): ClubEvent[] {
    return eventsData;
  },

  getOlympiads(): Olympiad[] {
    return olympiadsData;
  },

  getOlympiadBySlug(slug: string): Olympiad | undefined {
    return olympiadsData.find((o) => o.slug === slug);
  },

  getPastOlympiads(): PastOlympiadRecord[] {
    return pastOlympiadsData;
  },

  async submitMembershipApplication(
    payload: MembershipApplicationPayload
  ): Promise<SubmissionResult> {
    const res = await fetch("/api/submissions/membership", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as
      | (SubmissionResult & { message?: string })
      | null;
    if (!res.ok || !data?.ok) {
      throw new Error(data?.message || "Could not submit membership application.");
    }
    return data;
  },

  async submitContactInquiry(payload: ContactInquiryPayload): Promise<SubmissionResult> {
    const res = await fetch("/api/submissions/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as
      | (SubmissionResult & { message?: string })
      | null;
    if (!res.ok || !data?.ok) {
      throw new Error(data?.message || "Could not send contact message.");
    }
    return data;
  },
};
