/**
 * Technologies used in the projects on this site, as their code shows.
 * Resume-only entries stay out until they are verified. A list of what has
 * been used, not proficiency levels. Each technology appears once.
 */

export type PipelineStage = "data" | "model" | "application" | "device" | "all";

export type SkillGroup = {
  number: string;
  title: string;
  skills: string[];
  /** Where this group feeds the stack pipeline diagram. */
  stage: PipelineStage;
};

export const skillGroups: SkillGroup[] = [
  {
    number: "01",
    title: "Machine learning",
    skills: ["Machine learning", "Computer vision", "scikit-learn", "TensorFlow / Keras"],
    stage: "model",
  },
  {
    number: "02",
    title: "Python / Data",
    skills: ["Python", "Data science", "PostgreSQL", "SQLAlchemy"],
    stage: "data",
  },
  {
    number: "03",
    title: "Web / Backend",
    skills: ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS", "HTML", "CSS", "FastAPI"],
    stage: "application",
  },
  {
    number: "04",
    title: "IoT / Hardware",
    skills: ["Arduino", "ESP8266 / NodeMCU", "DHT11"],
    stage: "device",
  },
  {
    number: "05",
    title: "Tools / Workflow",
    skills: ["Git", "GitHub", "VS Code", "pytest"],
    stage: "all",
  },
];
