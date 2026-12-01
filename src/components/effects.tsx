"use client";

import Lenis from "lenis";
import { useEffect } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const FROM: Record<string, string> = {
  left: "translate3d(-48px, 0, 0)",
  right: "translate3d(48px, 0, 0)",
  zoom: "scale(0.88)",
};

/**
 * All page motion lives here, driven by data attributes so that server
 * components can opt in without becoming client components:
 *
 *   data-reveal            fades and slides in when scrolled into view
 *   data-reveal="left|right|zoom"  variants
 *   data-stagger           reveals its children one after another
 *   data-count="20"        counts up from zero when visible
 *   data-parallax="0.15"   drifts against the scroll
 *   data-tilt              leans towards the pointer
 *
 * It also runs the smooth scrolling, the progress bar and the header state.
 *
 * Reveals use the Web Animations API rather than toggling classes, so the
 * markup React rendered is never altered while the page is still hydrating.
 */
export function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Smooth scrolling */
    const lenis = calm
      ? null
      : new Lenis({ autoRaf: true, anchors: { offset: -88 }, lerp: 0.11 });

    /* Anything that writes to the page waits until hydration has settled. */
    let settled = false;
    const settle = window.setTimeout(() => {
      settled = true;
      onScroll();
    }, 1500);

    /* Reveal on scroll */
    const seen = new WeakSet<Element>();
    const count = (element: HTMLElement) => {
      const target = Number(element.dataset.count);
      if (calm || !Number.isFinite(target)) return;
      const run = () => {
        const started = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / 1500);
          element.textContent = String(
            Math.round(target * (1 - Math.pow(1 - t, 3))),
          );
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      if (settled) run();
      else window.setTimeout(run, 1500);
    };
    const reveal = (element: HTMLElement) => {
      if (calm) return;
      const group = element.parentElement?.hasAttribute("data-stagger")
        ? element.parentElement
        : null;
      const variant =
        element.getAttribute("data-reveal") ||
        group?.getAttribute("data-stagger") ||
        "";
      const index = group
        ? Array.prototype.indexOf.call(group.children, element)
        : 0;
      const delay = Math.min(index, 8) * 90;
      element.animate(
        [
          { opacity: 0, transform: FROM[variant] ?? "translate3d(0, 34px, 0)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 900, delay, easing: EASE, fill: "both" },
      );
      element.querySelectorAll<HTMLElement>(".rule").forEach((rule) => {
        rule.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
          duration: 1000,
          delay: delay + 250,
          easing: EASE,
          fill: "both",
        });
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          if (element.hasAttribute("data-count")) count(element);
          else reveal(element);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const scan = () => {
      document
        .querySelectorAll("[data-reveal], [data-stagger] > *, [data-count]")
        .forEach((element) => {
          if (seen.has(element)) return;
          seen.add(element);
          observer.observe(element);
        });
      // A dialog showing a video or photo freezes the page behind it.
      if (document.querySelector("dialog[open]")) lenis?.stop();
      else lenis?.start();
    };
    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });

    /* Scroll-linked: progress bar, header state, parallax */
    let frame = 0;
    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty(
          "--progress",
          max > 0 ? String(Math.min(1, y / max)) : "0",
        );
        root.toggleAttribute("data-scrolled", y > 24);
        if (calm || !settled) return;
        document
          .querySelectorAll<HTMLElement>("[data-parallax]")
          .forEach((element) => {
            const box = element.getBoundingClientRect();
            if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
            const offset =
              (box.top + box.height / 2 - window.innerHeight / 2) *
              Number(element.dataset.parallax);
            element.style.setProperty("--shift", `${offset.toFixed(1)}px`);
          });
      });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* Tilt towards the pointer */
    const onMove = (event: PointerEvent) => {
      if (calm || !settled || event.pointerType !== "mouse") return;
      // Cards light up under the pointer.
      const card = (event.target as Element).closest<HTMLElement>(".card");
      if (card) {
        const area = card.getBoundingClientRect();
        card.style.setProperty(
          "--mx",
          `${(event.clientX - area.left).toFixed(0)}px`,
        );
        card.style.setProperty(
          "--my",
          `${(event.clientY - area.top).toFixed(0)}px`,
        );
      }
      const element = (event.target as Element).closest<HTMLElement>(
        "[data-tilt]",
      );
      if (!element) return;
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      element.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
      element.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    };
    const onLeave = (event: PointerEvent) => {
      const element = (event.target as Element).closest?.<HTMLElement>(
        "[data-tilt]",
      );
      if (!element || element.contains(event.relatedTarget as Node)) return;
      element.style.setProperty("--rx", "0deg");
      element.style.setProperty("--ry", "0deg");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave, { passive: true });

    return () => {
      window.clearTimeout(settle);
      lenis?.destroy();
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
      root.removeAttribute("data-scrolled");
    };
  }, []);

  return <div aria-hidden className="progress-bar" />;
}
