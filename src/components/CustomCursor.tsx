"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const outerPos = useRef({ x: -100, y: -100 });
  const isHovering = useRef(false);
  const isVisible = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const outer = outerRef.current;
    const dot = dotRef.current;
    if (!outer || !dot) return;

    const handleMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };

      if (!isVisible.current) {
        isVisible.current = true;
        outer.style.opacity = "1";
        dot.style.opacity = "1";
      }

      // Dot follows instantly
      dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']");
      isHovering.current = !!interactive;
    };

    const handleLeave = () => {
      isVisible.current = false;
      outer.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const handleEnter = () => {
      isVisible.current = true;
      outer.style.opacity = "1";
      dot.style.opacity = "1";
    };

    // Smooth follow loop — no React state, pure DOM
    let raf: number;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      outerPos.current.x = lerp(outerPos.current.x, pos.current.x, 0.15);
      outerPos.current.y = lerp(outerPos.current.y, pos.current.y, 0.15);

      const size = isHovering.current ? 80 : 40;
      outer.style.width = `${size}px`;
      outer.style.height = `${size}px`;
      outer.style.transform = `translate(${outerPos.current.x - size / 2}px, ${outerPos.current.y - size / 2}px)`;

      raf = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Outer circle */}
      <div
        ref={outerRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden rounded-full bg-white mix-blend-difference md:block"
        style={{
          width: 40,
          height: 40,
          opacity: 0,
          transition: "width 0.25s ease, height 0.25s ease, opacity 0.3s ease",
        }}
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{ opacity: 0, transition: "opacity 0.3s ease" }}
      >
        <div className="h-2 w-2 rounded-full bg-black mix-blend-difference" />
      </div>
    </>
  );
}
