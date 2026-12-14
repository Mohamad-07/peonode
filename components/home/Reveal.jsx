"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtle scroll-in reveal for section blocks.
 *
 * - Renders fully visible during SSR, so content is never gated behind JS.
 * - On mount, only elements that are still below the fold are armed for
 *   the reveal (never anything already on screen), which avoids any flash.
 * - Honors `prefers-reduced-motion`: the element simply stays visible.
 */
const Reveal = ({ children, className = "", delay = 0, as: Tag = "div" }) => {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    // Only hide content the visitor has not reached yet.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      return undefined;
    }

    setArmed(true);
    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const hidden = armed && !visible;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? "translateY(18px)" : "none",
        transition:
          "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease",
        transitionDelay: `${delay}ms`,
        willChange: hidden ? "opacity, transform" : undefined,
      }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
