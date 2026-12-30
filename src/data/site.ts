import type { Department, SiteSettings } from "@/types/club";

export const siteSettingsData: SiteSettings = {
  id: "src-settings-main",
  clubName: "Sylhet Robotics Club",
  shortName: "SRC",
  foundingYear: 2026,
  motto: "Think. Create. Innovate. Represent Sylhet.",
  heroBadge: "STEM Olympiad 2027 · Registration open until 20 Jan",
  heroHeadline: "Precision robotics, built in Sylhet for the world stage.",
  heroSubheadline:
    "An unpaid, student-led robotics, AI, and STEM engineering collective uniting young innovators in Sylhet across Hardware and Software departments to build real systems and represent Bangladesh.",
  heroImage: "/images/hero-lab.jpg",
  address: "Temuki, SUST, Sylhet",
  city: "Sylhet",
  country: "Bangladesh",
  email: "sylhetroboticsclub65@gmail.com",
  phone: "01897-797237",
  whatsapp: "01711-388418",
  facebookUrl: "https://www.facebook.com/profile.php?id=61587520773135&_rdc=1&_rdr#",
  instagramUrl: "https://www.instagram.com/sylhetroboticsclub/",
  labHours: "Sat – Thu, 14:00 – 20:00 BST",
  stats: {
    projectsCount: 4,
    awardsDisplay: "10+",
    seminarsCount: 2,
    olympiadsCount: 1,
    activeMembersCount: 27,
  },
  storyParagraphs: [
    "Sylhet Robotics Club was established in 2026 with a clear vision: to bring together talented and passionate students who share a drive for science, technology, robotics, and practical innovation.",
    "We believe young people are not just future learners—they are potential inventors and problem-solvers today. Our journey centers on identifying dedicated students, connecting them with mentorship and real competition pathways, and turning ideas into working systems.",
    "Organized under two core pillars—the Hardware Department and the Software Department—with 19 specialized sub-teams, we build projects and represent Sylhet and Bangladesh on national and international STEM stages.",
  ],
  missions: [
    "Inspire students to explore robotics, programming, electronics, and emerging technologies.",
    "Identify and develop talented young innovators through practical projects and applied research.",
    "Create pathways for students to compete in national and international STEM competitions.",
    "Build a collaborative, unpaid community where young minds share ideas, sharpen skills, and innovate together.",
    "Represent Sylhet and Bangladesh on national and international STEM platforms.",
  ],
  vision:
    "Establish Sylhet as a recognized hub for student-led robotics, applied AI, and accessible national STEM Olympiads.",
  updatedAt: "2026-12-30",
};

export const departmentsData: Department[] = [
  {
    id: "Hardware",
    code: "MAIN DEPT 01",
    name: "Hardware Department",
    summary:
      "Physical engineering, robotics systems, circuits, embedded microcontrollers, PCB layout, drones, and experimental hardware R&D.",
    subDepartments: [
      {
        id: "hw-robotics",
        name: "Robotics Engineering Team",
        responsibility: "Robot design and development",
      },
      {
        id: "hw-electronics",
        name: "Electronics Engineering Team",
        responsibility: "Circuits, sensors and electronic systems",
      },
      {
        id: "hw-embedded",
        name: "Embedded Systems Team",
        responsibility: "Arduino, ESP32, STM32 and microcontrollers",
      },
      {
        id: "hw-pcb",
        name: "PCB Design Team",
        responsibility: "Circuit board design and development",
      },
      {
        id: "hw-mechanical",
        name: "Mechanical Engineering Team",
        responsibility: "Robot structures, chassis and mechanisms",
      },
      {
        id: "hw-iot",
        name: "IoT Hardware Team",
        responsibility: "Smart devices and connected hardware",
      },
      {
        id: "hw-automation",
        name: "Automation & Control Team",
        responsibility: "Automated systems and motor control",
      },
      {
        id: "hw-drone",
        name: "Drone & UAV Team",
        responsibility: "Educational drone engineering",
      },
      {
        id: "hw-rnd",
        name: "Hardware R&D Team",
        responsibility: "Experimental hardware and prototypes",
      },
    ],
  },
  {
    id: "Software",
    code: "MAIN DEPT 02",
    name: "Software Department",
    summary:
      "Artificial intelligence, web and mobile engineering, robotics navigation software, computer vision, cloud APIs, security, and software R&D.",
    subDepartments: [
      {
        id: "sw-ai-ml",
        name: "AI & Machine Learning Team",
        responsibility: "AI models and intelligent systems",
      },
      {
        id: "sw-web",
        name: "Web Development Team",
        responsibility: "Websites, platforms and web applications",
      },
      {
        id: "sw-app",
        name: "App Development Team",
        responsibility: "Android and iOS applications",
      },
      {
        id: "sw-robotics",
        name: "Robotics Software Team",
        responsibility: "Robot programming and navigation",
      },
      {
        id: "sw-cv",
        name: "Computer Vision Team",
        responsibility: "Image recognition and visual AI",
      },
      {
        id: "sw-iot",
        name: "IoT Software Team",
        responsibility: "Smart device software and dashboards",
      },
      {
        id: "sw-backend",
        name: "Backend & Cloud Team",
        responsibility: "APIs, databases and cloud infrastructure",
      },
      {
        id: "sw-security",
        name: "Cybersecurity Team",
        responsibility: "Security research and protection",
      },
      {
        id: "sw-game",
        name: "Game Development Team",
        responsibility: "Games and simulations",
      },
      {
        id: "sw-rnd",
        name: "Software R&D Team",
        responsibility: "New software technologies and innovation",
      },
    ],
  },
];
