"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Delay in ms, for staggering items in a list. */
  delay?: number;
  as?: "div" | "article" | "li";
  /**
   * Where the element slides in from. "left"/"right" apply from the lg
   * breakpoint (two-column layouts); on narrow screens it rises from below.
   */
  from?: "bottom" | "left" | "right";
};

const hiddenOffset = {
  bottom: "translate-y-6",
  left: "translate-y-6 lg:translate-y-0 lg:-translate-x-16",
  right: "translate-y-6 lg:translate-y-0 lg:translate-x-16",
};

/**
 * Fades and slides its children in the first time they scroll into view.
 * Content is visible without JavaScript, and motion is skipped for users who
 * prefer reduced motion.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  from = "bottom",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) return; // already on screen: don't animate

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const motion =
    state === "hidden"
      ? `opacity-0 ${hiddenOffset[from]}`
      : state === "shown"
        ? "opacity-100 translate-x-0 translate-y-0 transition-all duration-700 ease-out"
        : "";

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`${className} ${motion}`.trim()}
      style={
        state === "shown" && delay
          ? { transitionDelay: `${delay}ms` }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
