"use client";

import { useEffect, useRef } from "react";

/** Scroll-reveal for `.rv` elements and the custom mouse cursor. */
export function Effects() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));

    const el = cursor.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!el || !fine) return () => io.disconnect();

    const move = (e: PointerEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.classList.add("on");
      const target = e.target as Element | null;
      el.classList.toggle("big", !!target?.closest("a, button"));
    };
    const leave = () => el.classList.remove("on");
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={cursor} className="cur" aria-hidden="true" />;
}
