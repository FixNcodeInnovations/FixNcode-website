"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) close();
    }
    function onKey(event) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header className="masthead" ref={header} onClick={event => {
      if (event.target.closest("a")) setOpen(false);
    }}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap nav">
        <Link href="/" className="wordmark" aria-label="FixNCode Innovations home">
          <i aria-hidden="true" />Fix<span>N</span>Code<span>.</span>
        </Link>
        <button type="button" className="menu-toggle" ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="main-nav"
          onClick={() => setOpen(value => !value)}>
          <span /><span /><span />
        </button>
        <nav id="main-nav" aria-label="Main navigation">
          <Link href="/services" aria-current={path === "/services" ? "page" : path.startsWith("/services/") ? "location" : undefined}>Services</Link>
          <Link href="/projects" aria-current={path === "/projects" ? "page" : path.startsWith("/projects/") ? "location" : undefined}>Projects</Link>
          <Link href="/about" aria-current={path === "/about" ? "page" : path.startsWith("/about/") ? "location" : undefined}>About</Link>
          <Link href="/meet-our-team" aria-current={path === "/meet-our-team" ? "page" : path.startsWith("/meet-our-team/") ? "location" : undefined}>Team</Link>
        </nav>
        <Link href="/contact" aria-current={path === "/contact" ? "page" : path.startsWith("/contact/") ? "location" : undefined} className="nav-contact">Contact <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
