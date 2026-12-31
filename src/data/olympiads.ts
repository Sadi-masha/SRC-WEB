import type { Olympiad, PastOlympiadRecord } from "@/types/club";

export const olympiadsData: Olympiad[] = [
  {
    id: "olympiad-stem-2027",
    slug: "stem-olympiad-2027",
    title: "STEM Olympiad 2027",
    coOrganizer: "Robo Kids Academy × Sylhet Robotics Club",
    editionLabel: "ONLINE EDITION · 2027",
    status: "registration_open",
    eventDateISO: "2027-02-06T09:00:00+06:00",
    eventDateLabel: "06 Feb 2027",
    deadlineLabel: "20 Jan 2027",
    venue: "Online (Nationwide Bangladesh)",
    eligibility: "Class 1–12 (Primary, Junior, Senior)",
    feeLabel: "150 BDT per person",
    posterImage: "/images/olympiad/stem-olympiad-2027.jpg",
    summary:
      "A nationwide online STEM Olympiad co-organized by Robo Kids Academy and Sylhet Robotics Club. Open to Primary (Class 1–5), Junior (Class 6–8), and Senior (Class 9–12) students across Bangladesh—featuring Project Showcase and STEM Quiz tracks.",
    tracks: [
      {
        code: "SEGMENT 01",
        title: "Project Showcase (Online)",
        description:
          "Present your original Science, Robotics, Software, Sustainability, or Startup prototype to expert judges across Robotics & Automation, Environment, Software/AI, Startup Ideas, and Open Science.",
        teamFormat: "Teams of 1–3 participants · 150 BDT / person",
      },
      {
        code: "SEGMENT 02",
        title: "STEM Quiz",
        description:
          "Test your scientific knowledge, logical reasoning, mathematics, astronomy, computer science, and engineering fundamentals against students nationwide.",
        teamFormat: "Individual · Primary / Junior / Senior",
      },
    ],
    registrationLinks: [
      {
        id: "reg-participant",
        label: "Register for Project & Quiz",
        audience: "Participants (Class 1–12)",
        description: "Official student registration form for Project Showcase and STEM Quiz segments.",
        url: "https://docs.google.com/forms/d/e/1FAIpQLScT2zxjqSCsbb-XMMgCJmnW3z4952Y1JwThRf1U_K1C4mmvZg/viewform",
        variant: "primary",
      },
      {
        id: "reg-campus-ambassador",
        label: "Campus Ambassador Registration",
        audience: "School & College Representatives",
        description: "Represent STEM Olympiad 2027 at your school, college, or campus.",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSeCr4N6n3N5tyrGW6sSSzDe5dQFfpQgJXAyvLBfPnLCSWkMmw/viewform",
        variant: "secondary",
      },
      {
        id: "reg-club-ambassador",
        label: "Club / Organization Ambassador",
        audience: "Partner Clubs & Student Orgs",
        description: "Register your science club, robotics society, or youth organization as an official ambassador.",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSd4N7I_5e8XL4NwMG123AZJjsV5zQ6KIxiNsEIzTnF2oJMMXw/viewform",
        variant: "secondary",
      },
    ],
    documents: [
      {
        title: "Official Promotional Video",
        subtitle: "STEM Olympiad 2027 promo",
        url: "/promo/stem-olympiad-2027-promo.mp4",
        kind: "promo_video",
      },
      {
        title: "STEM Quiz Official Syllabus (PDF)",
        subtitle: "Primary (1–5), Junior (6–8) & Senior (9–12) topics",
        url: "/docs/stem-olympiad-2027-quiz-syllabus.pdf",
      },
      {
        title: "Project Showcase Guidelines (PDF)",
        subtitle: "Online Edition handbook, themes & judging flexibility",
        url: "/docs/stem-olympiad-2027-project-guidelines.pdf",
      },
    ],
    rules: [
      "Open to all Bangladeshi students across Primary (Class 1–5), Junior (Class 6–8), and Senior (Class 9–12).",
      "Completely Online-based: students from Sylhet and all districts across Bangladesh can participate from home.",
      "Project Showcase accepts 1–3 members per team across Robotics, Environment, Software/AI, Startup/MVP, or Open Science ideas.",
      "Registration fee is 150 BDT per participant; deadline to register is 20 January 2027.",
      "Working prototypes, simulations, software demos, or early-stage models are all welcomed in the online showcase.",
    ],
    prizes: [
      "Winners (Champion, 1st Runner-up & 2nd Runner-up per category): Free membership in Sylhet Robotics Club + Winner Certificate.",
      "Special Awards across competition segments.",
      "Every Participant: Official Participation Certificate + 50% discount on any course offered by Robo Kids Academy.",
    ],
    syllabusGroups: [
      {
        group: "Primary (Class 1–5)",
        subjects: [
          { subject: "General Science", topics: "Human body, plants, animals, living and non-living things" },
          { subject: "Mathematics", topics: "Basic arithmetic, fractions, shapes, patterns and measurement" },
          { subject: "Technology", topics: "Computers, hardware, software and internet basics" },
          { subject: "Astronomy", topics: "Solar system, planets, Sun, Moon and stars" },
          { subject: "Logical Reasoning", topics: "Number patterns, puzzles and simple problem-solving" },
          { subject: "Environment", topics: "Weather, seasons, pollution and conservation" },
        ],
      },
      {
        group: "Junior (Class 6–8)",
        subjects: [
          { subject: "Physics", topics: "Motion, force, energy, electricity, magnetism, light and sound" },
          { subject: "Chemistry", topics: "Elements, compounds, mixtures, atoms, molecules, acids and bases" },
          { subject: "Biology", topics: "Cells, human body systems, microorganisms and ecosystems" },
          { subject: "Mathematics", topics: "Algebra, geometry, ratio, percentage, probability and basic statistics" },
          { subject: "Computer Science", topics: "Computer fundamentals, programming concepts, algorithms and binary numbers" },
          { subject: "Robotics & Engineering", topics: "Sensors, motors, circuits, basic robotics and engineering design" },
          { subject: "Astronomy & Environment", topics: "Solar system, galaxies, climate change, renewable energy & sustainability" },
          { subject: "Logical Reasoning", topics: "Analytical reasoning, numerical puzzles and patterns" },
        ],
      },
      {
        group: "Senior (Class 9–12)",
        subjects: [
          { subject: "Physics", topics: "Mechanics, Newton's laws, work and energy, electricity, magnetism, waves and optics" },
          { subject: "Chemistry", topics: "Atomic structure, periodic table, chemical bonding, reactions, organic basics" },
          { subject: "Biology", topics: "Cell biology, genetics, human physiology, evolution and ecology" },
          { subject: "Mathematics", topics: "Algebra, trigonometry, geometry, functions, probability and statistics" },
          { subject: "Computer Science", topics: "Algorithms, programming fundamentals, data structures, number systems & networks" },
          { subject: "Robotics & Engineering", topics: "Microcontrollers, Arduino fundamentals, sensors, actuators, automation and electronics" },
        ],
      },
    ],
    schedule: [
      { timeOrDate: "Open Now", milestone: "Online Registration Open (Participants, Campus & Club Ambassadors)" },
      { timeOrDate: "20 Jan 2027", milestone: "Registration Deadline" },
      { timeOrDate: "Early Feb 2027", milestone: "Online Joining Links & Judging Slots Shared" },
      { timeOrDate: "06 Feb 2027", milestone: "STEM Olympiad 2027 — Project Showcase & STEM Quiz Day" },
    ],
    contactPhone: "01897-797237",
    contactWhatsapp: "01711-388418",
  },
];

export const pastOlympiadsData: PastOlympiadRecord[] = [
  {
    id: "past-oly-1",
    title: "Steam Olympiad 2026",
    dateLabel: "2026",
    participantsLabel: "Nationwide",
    highlight: "1st Flagship Olympiad Organized by Sylhet Robotics Club",
  },
];
