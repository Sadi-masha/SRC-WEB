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

/* eslint-disable @typescript-eslint/no-explicit-any */

export function mapSiteSettingsRow(row: any): SiteSettings {
  return {
    id: row.id,
    clubName: row.club_name,
    shortName: row.short_name,
    foundingYear: row.founding_year,
    motto: row.motto,
    heroBadge: row.hero_badge,
    heroHeadline: row.hero_headline,
    heroSubheadline: row.hero_subheadline,
    heroImage: row.hero_image,
    address: row.address,
    city: row.city,
    country: row.country,
    email: row.email,
    phone: row.phone,
    whatsapp: row.whatsapp,
    facebookUrl: row.facebook_url,
    instagramUrl: row.instagram_url,
    labHours: row.lab_hours,
    stats: {
      projectsCount: row.stats_projects_count,
      awardsDisplay: row.stats_awards_display,
      seminarsCount: row.stats_seminars_count,
      olympiadsCount: row.stats_olympiads_count,
      activeMembersCount: row.stats_active_members_count,
    },
    storyParagraphs: Array.isArray(row.story_paragraphs) ? row.story_paragraphs : [],
    missions: Array.isArray(row.missions) ? row.missions : [],
    vision: row.vision,
    updatedAt: row.updated_at,
  };
}

export function mapDepartmentRow(row: any): Department {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    summary: row.summary,
    subDepartments: Array.isArray(row.sub_departments) ? row.sub_departments : [],
  };
}

export function mapTeamMemberRow(row: any): TeamMember {
  return {
    id: row.id,
    fullName: row.full_name,
    role: row.role,
    mainDepartment: row.main_department,
    subDepartment: row.sub_department,
    chapter: row.chapter,
    tier: row.tier,
    bio: row.bio ?? undefined,
    avatarUrl: row.avatar_url ?? undefined,
    socials: row.socials && typeof row.socials === "object" ? row.socials : {},
    batch: row.batch,
    isPlaceholder: Boolean(row.is_placeholder),
    sortOrder: row.sort_order ?? 100,
  };
}

export function mapProjectRow(row: any): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    mainDepartment: row.main_department,
    subDepartment: row.sub_department,
    year: row.year,
    shortDescription: row.short_description,
    overview: row.overview,
    coverImage: row.cover_image,
    galleryImages: Array.isArray(row.gallery_images) ? row.gallery_images : [],
    techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    specs: Array.isArray(row.specs) ? row.specs : [],
    teamRoles: Array.isArray(row.team_roles) ? row.team_roles : [],
    competitionResults: Array.isArray(row.competition_results) ? row.competition_results : [],
    highlightTag: row.highlight_tag ?? "",
    featured: Boolean(row.featured),
    status: row.status,
  };
}

export function mapAchievementRow(row: any): Achievement {
  return {
    id: row.id,
    title: row.title,
    competitionName: row.competition_name,
    scope: row.scope,
    location: row.location,
    dateLabel: row.date_label,
    year: row.year,
    outcome: row.outcome,
    outcomeTone: row.outcome_tone,
    projectTitle: row.project_title,
    projectSlug: row.project_slug ?? undefined,
    organizer: row.organizer ?? undefined,
    summary: row.summary,
    imageUrl: row.image_url ?? undefined,
    featured: Boolean(row.featured),
  };
}

export function mapEventRow(row: any): ClubEvent {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    eventType: row.event_type,
    status: row.status,
    dateLabel: row.date_label,
    location: row.location,
    collaborators: row.collaborators ?? undefined,
    topicTag: row.topic_tag ?? "",
    summary: row.summary,
    images: Array.isArray(row.images) ? row.images : [],
    featured: Boolean(row.featured),
  };
}

export function mapOlympiadRow(row: any): Olympiad {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    coOrganizer: row.co_organizer,
    editionLabel: row.edition_label,
    status: row.status,
    eventDateISO: row.event_date_iso,
    eventDateLabel: row.event_date_label,
    deadlineLabel: row.deadline_label,
    venue: row.venue,
    eligibility: row.eligibility,
    feeLabel: row.fee_label,
    posterImage: row.poster_image,
    summary: row.summary,
    tracks: Array.isArray(row.tracks) ? row.tracks : [],
    registrationLinks: Array.isArray(row.registration_links) ? row.registration_links : [],
    documents: Array.isArray(row.documents) ? row.documents : [],
    rules: Array.isArray(row.rules) ? row.rules : [],
    prizes: Array.isArray(row.prizes) ? row.prizes : [],
    syllabusGroups: Array.isArray(row.syllabus_groups) ? row.syllabus_groups : [],
    schedule: Array.isArray(row.schedule) ? row.schedule : [],
    contactPhone: row.contact_phone,
    contactWhatsapp: row.contact_whatsapp,
  };
}

export function mapPastOlympiadRow(row: any): PastOlympiadRecord {
  return {
    id: row.id,
    title: row.title,
    dateLabel: row.date_label,
    participantsLabel: row.participants_label,
    highlight: row.highlight,
  };
}
