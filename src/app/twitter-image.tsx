import { renderPortfolioCard } from "@/lib/og/portfolio-card";

// Config is declared here (not imported) so Next can read it statically.
export const alt = "Antariksh Mundle — AI & Data Science student. Portfolio of machine-learning, web and IoT projects.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderPortfolioCard();
}
