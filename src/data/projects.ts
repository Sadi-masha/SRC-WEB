import type { Project } from "@/types/club";

export const projectsData: Project[] = [
  {
    id: "proj-ai-military-rover",
    slug: "ai-military-rover",
    title: "AI Military Rover",
    mainDepartment: "Hardware",
    subDepartment: "Robotics Engineering & Embedded Systems",
    year: 2026,
    shortDescription:
      "Six-wheel IoT & robotics platform for environmental monitoring, hazard gas detection, obstacle avoidance, and remote wireless surveillance.",
    overview:
      "AI Military Rover is an advanced robotics and IoT-based system engineered for environmental monitoring, remote surveillance, and hazard detection. Integrating ESP32/Arduino controllers, MQ gas sensors, DHT11 temperature/humidity sensing, ultrasonic ranging, servo actuation, an onboard LCD readout, GSM communication, and a rugged six-wheel chassis, the rover supports wireless remote operation in emergency response and industrial safety scenarios.",
    coverImage: "/images/projects/ai-military-rover.jpg",
    galleryImages: [
      "/images/projects/ai-military-rover.jpg",
      "/images/achievements/wice-2026-gold.jpg",
    ],
    techStack: [
      "ESP32 / Arduino",
      "MQ Gas Sensors",
      "DHT11 Sensor",
      "Ultrasonic Array",
      "GSM Module",
      "6-Wheel Chassis",
    ],
    specs: [
      { label: "Department", value: "Hardware" },
      { label: "Sub-Teams", value: "Robotics & Embedded" },
      { label: "Comms", value: "Wireless + GSM Alert" },
      { label: "Recognition", value: "WICE 2026 Gold Medal" },
    ],
    teamRoles: [
      { name: "Robotics Engineering Team", role: "6-Wheel Chassis & Actuation" },
      { name: "Embedded Systems & IoT Hardware", role: "ESP32, Sensors & GSM" },
    ],
    competitionResults: [
      "Gold Medal — World Invention Competition and Exhibition (WICE) 2026",
    ],
    highlightTag: "HARDWARE · WICE 2026 GOLD MEDAL",
    featured: true,
    status: "published",
  },
  {
    id: "proj-medilink-ai",
    slug: "medilink-ai",
    title: "MediLink AI",
    mainDepartment: "Software",
    subDepartment: "AI & Machine Learning · Web Development",
    year: 2026,
    shortDescription:
      "Bilingual English & Bangla AI healthcare platform connecting patients in Bangladesh with an AI health chatbot, doctor booking, medicine delivery, and 999 emergency help.",
    overview:
      "MediLink AI (\"Your Health, One Link Away\") is an AI-powered healthcare web platform built specifically for Bangladesh with full English and Bangla support. Designed to bridge accessibility gaps in everyday medical care, the platform combines a bilingual AI health guidance assistant, online medicine ordering, doctor consultation booking, and rapid access to 999 emergency medical services.",
    coverImage: "/images/projects/medilink-ai.jpg",
    galleryImages: [
      "/images/projects/medilink-ai.jpg",
      "/images/achievements/biicc-2026-gold.jpg",
      "/images/achievements/egypt-2026-silver.jpg",
      "/images/achievements/atlanta-stem-national.jpg",
    ],
    techStack: [
      "Bilingual AI Chatbot (EN/BN)",
      "Web Healthcare Stack",
      "Doctor Booking Engine",
      "Emergency 999 Routing",
    ],
    specs: [
      { label: "Department", value: "Software" },
      { label: "Sub-Teams", value: "AI & ML · Web Dev" },
      { label: "Languages", value: "English & Bangla" },
      { label: "Recognition", value: "BIICC 2026 Gold + 3 Awards" },
    ],
    teamRoles: [
      { name: "AI & Machine Learning Team", role: "Bilingual Health Chatbot" },
      { name: "Web & Backend Cloud Teams", role: "Booking, Pharmacy & 999 Flow" },
    ],
    competitionResults: [
      "Gold Medal — Borneo International Innovation & Creativity Competition (BIICC) 2026 (20 countries)",
      "Silver Medal — Egypt International Innovation Competition 2026 (National Selection Round)",
      "Finalist / Awardee — Atlanta International STEM Olympiad (National Round)",
      "Silver Medal — Borneo International Innovation Creativity Competition (National Round, BYSIS)",
    ],
    highlightTag: "SOFTWARE · BIICC 2026 GOLD",
    featured: true,
    status: "published",
  },
  {
    id: "proj-learnnova",
    slug: "learnnova",
    title: "LearnNova (LearnMate AI)",
    mainDepartment: "Software",
    subDepartment: "AI & Machine Learning · Backend & Cloud",
    year: 2026,
    shortDescription:
      "AI-powered personalized learning platform delivering adaptive study materials and tracking student progress in a cloud-hosted PostgreSQL database.",
    overview:
      "LearnNova (also developed under LearnMate AI) is an AI-powered learning platform designed to help students master STEM concepts at their own pace. It generates structured, personalized study content tailored to each learner's progress and stores detailed learning analytics inside a cloud-hosted PostgreSQL database.",
    coverImage: "/images/projects/learnnova.jpg",
    galleryImages: [
      "/images/projects/learnnova.jpg",
      "/images/achievements/learnnova-award.jpg",
    ],
    techStack: [
      "AI Study Engine",
      "Cloud PostgreSQL",
      "Progress Analytics",
      "Full-Stack Web",
    ],
    specs: [
      { label: "Department", value: "Software" },
      { label: "Sub-Teams", value: "AI & ML · Backend & Cloud" },
      { label: "Database", value: "Cloud-Hosted PostgreSQL" },
      { label: "Status", value: "Award-Winning Prototype" },
    ],
    teamRoles: [
      { name: "AI & Machine Learning Team", role: "Personalized Study Generation" },
      { name: "Backend & Cloud Team", role: "Cloud PostgreSQL Schema & APIs" },
    ],
    competitionResults: [
      "Recognized in STEM Innovation Competition (Certificate & Award Showcase)",
    ],
    highlightTag: "SOFTWARE · CLOUD POSTGRES",
    featured: true,
    status: "published",
  },
  {
    id: "proj-multi-domain-ai-robot",
    slug: "experimental-multi-domain-ai-robot",
    title: "Experimental Multi-Domain AI Robot",
    mainDepartment: "Hardware",
    subDepartment: "Hardware R&D · Robotics Software",
    year: 2026,
    shortDescription:
      "Versatile autonomous robotic testbed combining computer vision, multi-sensor perception, and modular hardware for cross-domain STEM missions.",
    overview:
      "The Experimental Multi-Domain AI Robot serves as Sylhet Robotics Club's modular hardware-AI research platform. Built to validate multi-sensor fusion, onboard vision inference, and adaptable mechanical payloads across multiple competition environments, the robot earned Bronze recognition at the World Youth STEM Invention Innovation (WYSII) 2026.",
    coverImage: "/images/projects/multi-domain-robot.jpg",
    galleryImages: [
      "/images/projects/multi-domain-robot.jpg",
      "/images/achievements/wysii-2026-bronze.jpg",
    ],
    techStack: [
      "Embedded AI Compute",
      "Stereo Vision",
      "Ultrasonic Sensor Suite",
      "Modular Payload Bay",
    ],
    specs: [
      { label: "Department", value: "Hardware & Software" },
      { label: "Sub-Teams", value: "Hardware R&D · Vision" },
      { label: "Perception", value: "Vision + Ultrasonic Array" },
      { label: "Recognition", value: "WYSII 2026 Bronze Medal" },
    ],
    teamRoles: [
      { name: "Hardware R&D Team", role: "Modular 4-Wheel Platform" },
      { name: "Computer Vision & Robotics Software", role: "Perception & Autonomy" },
    ],
    competitionResults: [
      "Bronze Medal — World Youth STEM Invention Innovation (WYSII) 2026",
    ],
    highlightTag: "HARDWARE · WYSII 2026 BRONZE",
    featured: true,
    status: "published",
  },
];
