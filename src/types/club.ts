// Supabase-ready domain types for Sylhet Robotics Club (SRC).
// Each interface maps directly to a future Postgres table in Phase 2 (Admin Panel).

export type MainDepartment = "Hardware" | "Software";

export interface SubDepartment {
  id: string;
  name: string;
  responsibility: string;
}

export interface Department {
  id: MainDepartment;
  code: string;
  name: string;
  summary: string;
  subDepartments: SubDepartment[];
}

export interface SiteSettings {
  id: string;
  clubName: string;
  shortName: string;
  foundingYear: number;
  motto: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  address: string;
  city: string;
  country: string;
  email: string;
  phone: string;
  whatsapp: string;
  facebookUrl: string;
  instagramUrl: string;
  labHours: string;
  stats: {
    projectsCount: number;
    awardsDisplay: string;
    seminarsCount: number;
    olympiadsCount: number;
    activeMembersCount: number;
  };
  storyParagraphs: string[];
  missions: string[];
  vision: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  fullName: string;
  role: string;
  mainDepartment: MainDepartment;
  subDepartment: string;
  chapter: string;
  tier: "leadership" | "member";
  bio?: string;
  avatarUrl?: string;
  socials?: {
    email?: string;
    github?: string;
    linkedin?: string;
    facebook?: string;
    website?: string;
  };
  batch: string;
  isPlaceholder: boolean;
  sortOrder: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  mainDepartment: MainDepartment;
  subDepartment: string;
  year: number;
  shortDescription: string;
  overview: string;
  coverImage: string;
  galleryImages: string[];
  techStack: string[];
  specs: Array<{ label: string; value: string }>;
  teamRoles: Array<{ name: string; role: string }>;
  competitionResults: string[];
  highlightTag: string;
  featured: boolean;
  status: "published" | "draft";
}

export interface Achievement {
  id: string;
  title: string;
  competitionName: string;
  scope: "International" | "National";
  location: string;
  dateLabel: string;
  year: number;
  outcome: string;
  outcomeTone: "gold" | "silver" | "bronze" | "finalist" | "recognition";
  projectTitle: string;
  projectSlug?: string;
  organizer?: string;
  summary: string;
  imageUrl?: string;
  featured: boolean;
}

export interface ClubEvent {
  id: string;
  slug: string;
  title: string;
  eventType: "Seminar" | "Ceremony" | "Workshop" | "Build Sprint";
  status: "running" | "upcoming" | "completed";
  dateLabel: string;
  location: string;
  collaborators?: string;
  topicTag: string;
  summary: string;
  images: string[];
  featured: boolean;
}

export interface OlympiadTrack {
  code: string;
  title: string;
  description: string;
  teamFormat: string;
}

export interface OlympiadSyllabusGroup {
  group: "Primary (Class 1–5)" | "Junior (Class 6–8)" | "Senior (Class 9–12)";
  subjects: Array<{ subject: string; topics: string }>;
}

export interface OlympiadRegistrationLink {
  id: string;
  label: string;
  audience: string;
  description: string;
  url: string;
  variant: "primary" | "secondary";
}

export interface OlympiadDocument {
  title: string;
  subtitle: string;
  url: string;
  kind?: "promo_video";
}

export interface Olympiad {
  id: string;
  slug: string;
  title: string;
  coOrganizer: string;
  editionLabel: string;
  status: "registration_open" | "upcoming" | "completed";
  eventDateISO: string;
  eventDateLabel: string;
  deadlineLabel: string;
  venue: string;
  eligibility: string;
  feeLabel: string;
  posterImage: string;
  summary: string;
  tracks: OlympiadTrack[];
  registrationLinks: OlympiadRegistrationLink[];
  documents: OlympiadDocument[];
  rules: string[];
  prizes: string[];
  syllabusGroups: OlympiadSyllabusGroup[];
  schedule: Array<{ timeOrDate: string; milestone: string }>;
  contactPhone: string;
  contactWhatsapp: string;
}

export interface PastOlympiadRecord {
  id: string;
  title: string;
  dateLabel: string;
  participantsLabel: string;
  highlight: string;
}

export interface MembershipApplicationPayload {
  fullName: string;
  email: string;
  phone: string;
  district: string;
  preferredDepartment: MainDepartment;
  preferredSubDepartment: string;
  institution: string;
  relevantAchievement: string;
  technicalSkillArea: "Programming" | "Robotics" | "Electronics" | "Design";
  commitmentAgreed: boolean;
  motivation: string;
}

export interface ContactInquiryPayload {
  name: string;
  email: string;
  enquiryType: "General Enquiry" | "Olympiad Collaboration" | "Seminar / Workshop" | "Media & Press";
  message: string;
}

export interface SubmissionResult {
  ok: boolean;
  id: string;
  submittedAt: string;
  message: string;
}
