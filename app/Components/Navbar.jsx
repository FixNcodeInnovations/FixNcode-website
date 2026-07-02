"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, navLinks, solutionsMenu } from "@/assets/siteData";
import { serviceNavItems } from "@/assets/servicePages";
import { motion, AnimatePresence } from "motion/react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-primary)] bg-white shadow-sm">
        <div className="container-main flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3 no-underline">
            <Image
              src="/logo.png"
              alt={company.name}
              width={56}
              height={56}
              className="h-12 w-auto sm:h-14"
              priority
            />
            <span className="hidden text-lg font-semibold tracking-tight text-[var(--text-primary)] md:inline">
              {company.name}
            </span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {serviceNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${pathname === item.href ? "nav-link-active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/#contact" className="btn-primary hidden !py-2.5 !px-5 text-sm sm:inline-flex">
              Start Project
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-[var(--bg-secondary)] lg:hidden"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
                className="block h-0.5 w-6 bg-[var(--text-primary)]"
              />
              <motion.span
                animate={{ opacity: menuOpen ? 0 : 1 }}
                className="block h-0.5 w-6 bg-[var(--text-primary)]"
              />
              <motion.span
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
                className="block h-0.5 w-6 bg-[var(--text-primary)]"
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full w-full max-w-sm overflow-y-auto bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-primary)] p-5">
                <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
                  <Image src="/logo.png" alt={company.name} width={48} height={48} className="h-11 w-auto" />
                  <span className="font-semibold text-[var(--text-primary)]">{company.name}</span>
                </Link>
                <button onClick={() => setMenuOpen(false)} className="rounded-lg p-2 hover:bg-[var(--bg-secondary)]" aria-label="Close menu">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-5">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex w-full items-center justify-between py-3 text-left font-medium text-[var(--text-primary)]"
                >
                  Services
                  <motion.svg
                    animate={{ rotate: servicesOpen ? 180 : 0 }}
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </motion.svg>
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mb-4 space-y-4 overflow-hidden pl-1"
                    >
                      {solutionsMenu.map((group) => (
                        <div key={group.title}>
                          <Link href={group.href} onClick={() => setMenuOpen(false)} className="mb-2 block text-sm font-semibold text-[var(--accent)]">
                            {group.title}
                          </Link>
                          {group.items.map((item) => (
                            <Link key={item.name} href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 text-sm">
                              <span className="font-medium text-[var(--text-primary)]">{item.name}</span>
                              <span className="mt-0.5 block text-[var(--text-muted)]">{item.desc}</span>
                            </Link>
                          ))}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {navLinks.filter((l) => l.label !== "Home").map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="block py-3 font-medium text-[var(--text-primary)]">
                    {link.label}
                  </Link>
                ))}

                <Link href="/#contact" onClick={() => setMenuOpen(false)} className="btn-primary mt-6 block w-full text-center">
                  Start Project
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
