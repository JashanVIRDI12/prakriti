"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SiteAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    // Scroll to top instantly on every route change
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Kill previous triggers on route change
    ScrollTrigger.getAll().forEach((t) => t.kill());

    const ctx = gsap.context(() => {
      /* ── Fade up (single elements) ── */
      gsap.utils.toArray<HTMLElement>("[data-gsap='fade-up']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 52, willChange: "transform, opacity" },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            clearProps: "willChange",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      /* ── Stagger children ── */
      gsap.utils.toArray<HTMLElement>("[data-gsap='stagger']").forEach((container) => {
        const children = Array.from(container.children) as HTMLElement[];
        if (!children.length) return;
        gsap.fromTo(
          children,
          { opacity: 0, y: 48, willChange: "transform, opacity" },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.11,
            clearProps: "willChange",
            scrollTrigger: { trigger: container, start: "top 85%", once: true },
          }
        );
      });

      /* ── Slide from left (timeline, channels) ── */
      gsap.utils.toArray<HTMLElement>("[data-gsap='slide-left']").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -56, willChange: "transform, opacity" },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: "power3.out",
            delay: i * 0.08,
            clearProps: "willChange",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      /* ── Scale in (images, featured cards) ── */
      gsap.utils.toArray<HTMLElement>("[data-gsap='scale-in']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.88, willChange: "transform, opacity" },
          {
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
            clearProps: "willChange",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });

      /* ── Stagger section header (eyebrow + title + divider) ── */
      gsap.utils.toArray<HTMLElement>("[data-gsap='section-header']").forEach((el) => {
        const items = el.querySelectorAll(":scope > *");
        gsap.fromTo(
          items,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      /* ── Parallax on bg images ── */
      gsap.utils.toArray<HTMLElement>("[data-gsap='parallax']").forEach((el) => {
        gsap.to(el, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [pathname]);

  return null;
}
