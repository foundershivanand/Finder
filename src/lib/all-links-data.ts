export interface EcosystemLinkItem {
  id: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  url: string;
  iconName:
    | "FolderKanban"
    | "Boxes"
    | "Rocket"
    | "Compass"
    | "GraduationCap"
    | "FileText"
    | "Brain"
    | "Wrench"
    | "Swords";
  stats: string;
  isCurrentProject?: boolean;
}

export const ALL_ECOSYSTEM_LINKS: EcosystemLinkItem[] = [
  {
    id: "project-manage",
    title: "Project Manage",
    badge: "Launch OS",
    tagline: "Master Launch Operating System",
    description:
      "Turn scouted ideas into live products with 817-task launch checklists, Kanban stage tracking, and shared Turso cloud sync.",
    url: "https://project-manage-z6u.pages.dev/",
    iconName: "FolderKanban",
    stats: "96 Projects • 817 Tasks",
  },
  {
    id: "reusable",
    title: "Reusable Code Library",
    badge: "Product Factory",
    tagline: "263 Production-Grade Modules",
    description:
      "Unified library of battle-tested modules across Web Apps (33), Conversational Bots (27), AI Agents (40), and Mobile Apps (163).",
    url: "https://reusable-dpy.pages.dev/",
    iconName: "Boxes",
    stats: "263 Modules • 4 Domains",
  },
  {
    id: "launchpilot",
    title: "LaunchPilot",
    badge: "Marketing OS",
    tagline: "AI Startup Distribution & Growth Engine",
    description:
      "Automated product marketing, multi-channel directory submissions, launch checklists, and conversion analytics.",
    url: "https://launchpilot.foundershivanand.workers.dev/",
    iconName: "Rocket",
    stats: "Distribution • Growth",
  },
  {
    id: "finder",
    title: "Finder",
    badge: "Discovery",
    tagline: "Startup & App Ideas Intelligence",
    description:
      "Discover market-validated startup opportunities from Reddit, TrustMRR, Product Hunt & App Store with 27-section blueprints.",
    url: "https://finder-d17.pages.dev/",
    iconName: "Compass",
    stats: "Current Project",
    isCurrentProject: true,
  },
  {
    id: "skillforge",
    title: "SkillForge",
    badge: "Skills OS",
    tagline: "Deliberate Practice & Skill Trees",
    description:
      "Interactive technical training, coding drills, guided learning blueprints, and real-time mastery evaluations.",
    url: "https://skillforge-i9b.pages.dev/",
    iconName: "GraduationCap",
    stats: "Skill Trees • Drills",
  },
  {
    id: "content-os",
    title: "Content OS",
    badge: "Content Studio",
    tagline: "Multi-Channel Content Pipeline",
    description:
      "Viral content studio, video script ideation, hook optimization, and automated multi-platform publishing workflow.",
    url: "https://content-os.foundershivanand.workers.dev/",
    iconName: "FileText",
    stats: "Scripts • Publishing",
  },
  {
    id: "second-brain",
    title: "Second Brain",
    badge: "Knowledge Vault",
    tagline: "Personal Wiki & Cognitive Memory",
    description:
      "Knowledge capture, hierarchical retrieval, markdown vault sync, and durable AI memory on Cloudflare Edge.",
    url: "https://second-brain-web-d8x.pages.dev/",
    iconName: "Brain",
    stats: "Knowledge Graph • Sync",
  },
  {
    id: "setup-factory",
    title: "Setup Factory",
    badge: "Dev Tools",
    tagline: "Vibe Coding Setup & Scaffolding",
    description:
      "Project scaffolding, boilerplate generators, agent rules, and one-command environment bootstrapping hub.",
    url: "https://setup-factory.pages.dev/",
    iconName: "Wrench",
    stats: "Scaffolding • Toolchain",
  },
  {
    id: "mentor-api",
    title: "AI Mentor OS",
    badge: "Mentor OS",
    tagline: "Ruthless Socratic Sparring & 15 Skills",
    description:
      "Adversarial practice arena, 15-skill mastery taxonomy, vocal defense grading, training debt ledger, and reality mode operations.",
    url: "https://mentor-api.foundershivanand.workers.dev/",
    iconName: "Swords",
    stats: "15 Skills • Voice Sparring",
  },
];

/**
 * Returns all ecosystem links excluding the current project (Finder).
 */
export function getExternalEcosystemLinks(): EcosystemLinkItem[] {
  return ALL_ECOSYSTEM_LINKS.filter(
    (item) => !item.isCurrentProject && !item.url.toLowerCase().includes("finder-d17.pages.dev")
  );
}
