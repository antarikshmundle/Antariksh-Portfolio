"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait before revealing — use small steps (0.06–0.1) to stagger. */
  delay?: number;
  className?: string;
};

const DURATION_MS = 400;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * True once the server-rendered page has hydrated. Reveals mounted after that
 * (client navigation, re-mounts) are new content and may animate from hidden.
 */
let pageHydrated = false;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Drops every inline style Reveal set, leaving the element in its natural, visible state. */
function settle(element: HTMLElement) {
  element.style.removeProperty("opacity");
  element.style.removeProperty("transform");
  element.style.removeProperty("transition");
}

/**
 * Fades and lifts content into place once, when it scrolls into view.
 *
 * Progressive enhancement: the server renders content fully visible, and it is
 * only hidden on the client, right before it can be animated back in. If client
 * JavaScript never runs, nothing stays invisible.
 *
 * The motion is a plain CSS transition, with a failsafe that clears the inline
 * styles once it should have finished. (A script-driven opacity animation was
 * seen to stall in WebKit, leaving content at opacity 0.)
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    const fromServer = !pageHydrated;
    if (fromServer) requestAnimationFrame(() => (pageHydrated = true));
    // Reduced motion: content is shown immediately and never hidden.
    // Without IntersectionObserver there is nothing to trigger the reveal, so the same applies.
    if (!element || window.matchMedia(REDUCED_MOTION).matches || !("IntersectionObserver" in window)) return;

    // Server-rendered content the reader can already see is left as it is.
    if (fromServer && element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    element.style.opacity = "0";
    element.style.transform = "translateY(16px)";

    let failsafe: number | undefined;
    // Fires once, as soon as any part of the element is inside the viewport minus its bottom 10%.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        element.style.transition = `opacity ${DURATION_MS}ms ${EASE} ${delay}s, transform ${DURATION_MS}ms ${EASE} ${delay}s`;
        // Next frame, so the hidden state is committed before the transition runs.
        requestAnimationFrame(() => {
          element.style.opacity = "1";
          element.style.transform = "translateY(0)";
        });
        failsafe = window.setTimeout(() => settle(element), DURATION_MS + delay * 1000 + 250);
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    observer.observe(element);

    // If the reader switches reduced motion on mid-visit, show everything that is still hidden.
    const query = window.matchMedia(REDUCED_MOTION);
    const onPreferenceChange = () => {
      if (!query.matches) return;
      observer.disconnect();
      settle(element);
    };
    query.addEventListener("change", onPreferenceChange);

    return () => {
      observer.disconnect();
      query.removeEventListener("change", onPreferenceChange);
      window.clearTimeout(failsafe);
      settle(element);
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
