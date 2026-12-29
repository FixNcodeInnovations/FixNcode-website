"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const path = usePathname();

  // Keep both floating buttons clear of prices, directions and photo controls.
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 850px)");
    const body = document.body;
    let observer;
    function watchCorners() {
      observer?.disconnect();
      body.removeAttribute("data-clear-controls");
      if (!phone.matches) return;
      const active = new Set();
      const bottomBand = Math.max(0, document.documentElement.clientHeight - 108);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.add(entry.target);
          else active.delete(entry.target);
        }
        body.toggleAttribute("data-clear-controls", active.size > 0);
      }, { rootMargin: "-" + bottomBand + "px 0px 0px" });
      document.querySelectorAll(".prices, .visit-band, .office, .workshop, .contact-list, .bench-grid")
        .forEach(element => observer.observe(element));
    }
    watchCorners();
    window.addEventListener("resize", watchCorners);
    return () => {
      window.removeEventListener("resize", watchCorners);
      observer?.disconnect();
      body.removeAttribute("data-clear-controls");
    };
  }, [path]);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 240);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  function returnToTop() {
    document.getElementById("main")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  return (
    <button type="button" className="back-to-top" aria-label="Back to top"
      disabled={!visible} onClick={returnToTop}>
      <span aria-hidden="true">↑</span>
    </button>
  );
}
