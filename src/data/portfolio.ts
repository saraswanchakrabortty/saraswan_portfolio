export type ViewKey = "about" | "work" | "products";
export type ProjectCategory = "backend" | "ai" | "browser";

export interface Project {
  id: string;
  title: string;
  date: string;
  stack: string;
  category: ProjectCategory;
  description: string;
  repoUrl: string;
  storeUrl?: string;
  architecture?: {
    label: string;
    steps: string[];
  };
}

export const PROFILE = {
  handle: "saraswan@kolkata-in",
  roleTag: "sysadmin @ ITC Infotech",
  name: "Saraswan Chakrabortty",
  email: "csaraswan.professional@gmail.com",
  github: "https://github.com/saraswanchakrabortty",
  linkedin: "https://www.linkedin.com/in/saraswan",
  chromeStore:
    "https://chrome.google.com/webstore/detail/fakojgkccjmhcjkdnkaeaklofpipbfdj",
  webPowerToysRepo: "https://github.com/saraswanchakrabortty/web_power_toys.git",
  cvPath: "/Saraswan_Chakrabortty_CV.pdf",
  cvFilename: "Saraswan_Chakrabortty_CV.pdf",
};

export const TELEMETRY = [
  { label: "location", value: "Kolkata, IN", highlight: false },
  { label: "role", value: "Jr. SysAdmin", highlight: false },
  { label: "shipped", value: "Web Power Toys", highlight: true },
  { label: "degree", value: "MCA (2025)", highlight: false },
];

export const TECH_STACK: Array<{
  name: string;
  tone: "sky" | "emerald" | "slate";
}> = [
  { name: "Linux (Ubuntu Server)", tone: "sky" },
  { name: "PowerShell", tone: "sky" },
  { name: "Bash Scripting", tone: "sky" },
  { name: "Docker", tone: "sky" },
  { name: "Systems Management", tone: "emerald" },
  { name: "Backup & Restore", tone: "emerald" },
  { name: "Node.js / Express", tone: "slate" },
  { name: "Python / FastAPI", tone: "slate" },
  { name: "TypeScript / JS", tone: "slate" },
  { name: "MongoDB / MySQL", tone: "slate" },
  { name: "React / Next.js", tone: "slate" },
  { name: "Git / GitHub", tone: "slate" },
];

export const EDUCATION = [
  {
    school: "Amity University Kolkata",
    degree: "MCA · CGPA 7.5",
    period: "Aug 2023 – Jun 2025",
  },
  {
    school: "MAKAUT",
    degree: "BCA · CGPA 9.1",
    period: "Jun 2020 – Jul 2023",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "optic-core",
    title: "Optic Core Engine",
    date: "May 2025",
    stack: "React.js · FastAPI · ResNet-50 · FAISS · Stable Diffusion",
    category: "ai",
    description:
      "Content-Based Image Retrieval (CBIR) system using ResNet-50 for feature extraction and FAISS for vector similarity search, paired with a Stable Diffusion text-to-image pipeline that auto-indexes generated outputs back into the database.",
    repoUrl: "https://github.com/saraswanchakrabortty/optic_core_engine.git",
    architecture: {
      label: "Data & Indexing Pipeline",
      steps: [
        "Prompt / Query",
        "FastAPI Gateway",
        "ResNet-50 Embeddings",
        "FAISS Vector Index",
      ],
    },
  },
  {
    id: "voting-api",
    title: "Online Voting System API",
    date: "Oct 2025",
    stack: "Node.js · Express.js · JWT · bcrypt · MongoDB",
    category: "backend",
    description:
      "Secure role-based voting backend with Admin/Voter access control via Express middleware, JWT authentication, bcrypt password hashing, and RESTful APIs enforcing single-vote integrity and live election results.",
    repoUrl: "https://github.com/saraswanchakrabortty/election_system_api.git",
    architecture: {
      label: "Auth & Request Flow",
      steps: [
        "Client Request",
        "JWT + RBAC Middleware",
        "Express Controllers",
        "MongoDB Vote Lock",
      ],
    },
  },
  {
    id: "web-power-toys",
    title: "Web Power Toys",
    date: "Mar 2024",
    stack: "JavaScript · Chrome Manifest V3 · Background Service Worker",
    category: "browser",
    description:
      "Manifest V3 Chrome Extension that captures full-page screenshots as timestamped PDFs with custom filenames, UI feedback, and a background service worker. Reached 400+ active users and 4,200+ store views.",
    repoUrl: PROFILE.webPowerToysRepo,
    storeUrl: PROFILE.chromeStore,
  },
];
