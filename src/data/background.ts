import { achievements } from "./achievements";
import { profile } from "./site";

/**
 * Antariksh's background: education, clubs, competitions and certifications,
 * as he supplied them. Only the expected graduation is dated, so nothing else
 * claims calendar precision. Projects are listed in the Projects section.
 */

export type RecordEntry = {
  title: string;
  detail?: string;
};

export type RecordGroup = {
  label: string;
  entries: RecordEntry[];
};

/** The Background section, one group per column. */
export const backgroundRecord: RecordGroup[] = [
  {
    label: "Education",
    entries: [
      { title: "B.Tech AI & Data Science", detail: profile.college },
      { title: `Expected ${profile.graduation}` },
    ],
  },
  {
    label: "Clubs and roles",
    entries: [
      { title: "GDG On Campus", detail: "Design Lead" },
      { title: "Sophia Forum", detail: "Chief Head Secretary" },
      { title: "Tuning Fork Club", detail: "Social Media Head" },
    ],
  },
  {
    label: "Competitions",
    // Single source: achievements.ts.
    entries: achievements.map(({ title, description }) => ({ title, detail: description?.replace(/\.$/, "") })),
  },
  {
    label: "Certifications",
    entries: [{ title: "Python Programming", detail: "Udemy" }],
  },
  {
    label: "Additional",
    entries: [
      { title: "Digital Marketing & Graphic Design" },
      { title: "MyCaptain / GeeksforGeeks", detail: "Campus Ambassador" },
    ],
  },
];

export const coursework = [
  "ML",
  "AI",
  "DSA",
  "OOP",
  "DBMS",
  "Data Analysis",
  "Networks",
  "Web",
  "IoT",
  "Software Engineering",
];
