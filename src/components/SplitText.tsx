import { CSSProperties, ElementType, useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: CSSProperties["textAlign"];
  tag?: ElementType;
  splitType?: "chars" | "words";
};

export function SplitText({
  text,
  className = "",
  delay = 35,
  duration = 0.8,
  ease = "power3.out",
  from = { opacity: 0, y: 34 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-80px",
  textAlign = "left",
  tag: Tag = "p",
  splitType = "chars",
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);
  const parts = useMemo(() => (splitType === "words" ? text.trim().split(/\s+/) : Array.from(text)), [splitType, text]);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasAnimated.current) return;

    const targets = element.querySelectorAll(".split-part");
    gsap.set(targets, from);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        gsap.to(targets, {
          ...to,
          duration,
          ease,
          stagger: delay / 1000,
          force3D: true,
        });
        observer.disconnect();
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, duration, ease, from, rootMargin, threshold, to]);

  return (
    <Tag ref={ref} className={`split-parent split-parent-${splitType} ${className}`} style={{ textAlign }}>
      {parts.map((part, index) => (
        <span className="split-part" key={`${part}-${index}`}>
          {part}
        </span>
      ))}
    </Tag>
  );
}
