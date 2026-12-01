export const siteConfig = {
  name: "Antariksh Mundle",
  title: "Antariksh Mundle — Portfolio",
  role: "AI & Data Science student",
  description:
    "Antariksh Mundle is an AI & Data Science student at Priyadarshini College of Engineering, Nagpur. He builds machine-learning models and the web apps that use them, including a farm advisory app and a campus search tool.",
  /** Production URL, as listed on the repository. Used for absolute metadata URLs. */
  url: "https://antariksh-portfolio-six.vercel.app",
  location: "Nagpur / India",
  coordinates: "21.15° N · 79.09° E",
} as const;

/** Verified profile facts only — leave a field out rather than guess it. */
export const profile = {
  discipline: "AI & Data Science",
  degree: "B.Tech in Artificial Intelligence & Data Science",
  college: "Priyadarshini College of Engineering",
  location: "Nagpur, India",
  graduation: "2027",
  focus: "AI · Data · Software",
  /** Areas Antariksh works across — not claims of expertise. */
  areas: ["Python", "Machine learning", "Data science", "Web development", "IoT"],
} as const;

/**
 * Internal destinations. Homepage sections are addressed by their section id.
 */
export const routes = {
  home: "/",
  top: "/#top",
  work: "/#work",
  /** Every project, as cards. */
  projects: "/projects",
  /** The full About page. The homepage section is aboutSection. */
  about: "/about",
  aboutSection: "/#about",
  skills: "/#skills",
  background: "/#background",
  contact: "/#contact",
} as const;

/**
 * The downloadable resume, served from public/. `filename` is the name the
 * browser saves it under (the link's download attribute).
 */
export const resume = {
  href: "/Antariksh-Mundle-Resume.pdf",
  filename: "Antariksh-Mundle-Resume.pdf",
} as const;

/** Primary navigation, shared by the header and footer, in page order. */
export const navigation = [
  { label: "Home", href: routes.top },
  { label: "Projects", href: routes.work },
  { label: "About", href: routes.aboutSection },
  { label: "Skills", href: routes.skills },
  { label: "Background", href: routes.background },
  { label: "Contact", href: routes.contact },
] as const;
