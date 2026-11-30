import { Download } from "lucide-react";
import { buttonStyles, type ButtonVariant } from "@/components/ui/button";
import { resume } from "@/data/site";

/**
 * "Download resume" styled as a button. A plain <a download> rather than
 * next/link: the PDF is a file to save, not a page to navigate to. The icon
 * nudges down on hover, the download counterpart of ButtonLink's arrow.
 */
export function ResumeButton({ variant = "secondary", className }: { variant?: ButtonVariant; className?: string }) {
  return (
    <a href={resume.href} download={resume.filename} className={buttonStyles(variant, className)}>
      Download resume
      <span className="sr-only"> (PDF)</span>
      <span
        aria-hidden
        className="inline-flex transition-transform duration-200 ease-out motion-safe:group-hover:translate-y-0.5"
      >
        <Download className="size-4" strokeWidth={1.75} />
      </span>
    </a>
  );
}
