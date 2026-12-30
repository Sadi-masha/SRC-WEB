import type { ClubEvent } from "@/types/club";

export const eventsData: ClubEvent[] = [
  {
    id: "evt-stem-olympiad-briefing",
    slug: "stem-olympiad-2027-orientation",
    title: "STEM Olympiad 2027 — Participant & Ambassador Briefing",
    eventType: "Workshop",
    status: "upcoming",
    dateLabel: "Jan 2027",
    location: "Online · Sylhet Robotics Club",
    collaborators: "Robo Kids Academy × Sylhet Robotics Club",
    topicTag: "TOPIC: OLYMPIAD GUIDELINES & PROJECT SHOWCASE PREP",
    summary:
      "Pre-event orientation for registered students, Campus Ambassadors, and Club Ambassadors ahead of the 20 January 2027 registration deadline.",
    images: ["/images/olympiad/stem-olympiad-2027.jpg"],
    featured: true,
  },
  {
    id: "evt-gaibandha-seminar",
    slug: "skbd-gaibandha-stem-seminar",
    title: "STEM & Robotics Outreach Seminar — Palashbari, Gaibandha",
    eventType: "Seminar",
    status: "completed",
    dateLabel: "2026",
    location: "Palashbari, Gaibandha",
    collaborators: "Scientific Knowledge of Bangladesh (SKBD) × SRC × Robo Kids Academy",
    topicTag: "TOPIC: STUDENT ROBOTICS & STEM OUTREACH",
    summary:
      "In collaboration with Scientific Knowledge of Bangladesh (SKBD), Sylhet Robotics Club and Robo Kids Academy successfully conducted an interactive STEM and robotics seminar for students in Palashbari, Gaibandha.",
    images: [
      "/images/events/gaibandha-seminar-1.jpg",
      "/images/events/gaibandha-seminar-2.jpg",
    ],
    featured: true,
  },
  {
    id: "evt-biicc-2026-ceremony",
    slug: "biicc-2026-gold-prize-ceremony",
    title: "BIICC 2026 Gold Medal Prize-Giving Ceremony (JCESC Sylhet)",
    eventType: "Ceremony",
    status: "completed",
    dateLabel: "15 Jul 2026",
    location: "Jalalabad Cantonment English School and College (JCESC), Sylhet",
    collaborators: "Organized by Bangladesh Young Scientist Innovation Society (BYSIS)",
    topicTag: "TOPIC: INTERNATIONAL GOLD MEDAL · MEDILINK AI",
    summary:
      "Team MediLink AI represented Sylhet Robotics Club at the BIICC 2026 prize-giving ceremony at JCESC Sylhet after securing a Gold Medal against participants from 20 countries.",
    images: ["/images/events/biicc-2026-ceremony.jpg"],
    featured: true,
  },
];
