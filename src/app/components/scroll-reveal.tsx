"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = new Map<Element, Animation>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const animation = animations.get(entry.target);
            animation?.effect?.updateTiming({ delay: index * 120 });
            animation?.play();
            observer.unobserve(entry.target);
          });
      },
      { threshold: 0.15 },
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      const side = element.getAttribute("data-reveal");
      const from =
        side === "left" ? "-80px 0" : side === "right" ? "80px 0" : "0 60px";
      const animation = element.animate(
        [
          { opacity: 0, translate: from, scale: "0.94" },
          { opacity: 1, translate: "0 0", scale: "1" },
        ],
        {
          duration: 800,
          easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
          fill: "backwards",
        },
      );
      animation.pause();
      animations.set(element, animation);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return null;
}
