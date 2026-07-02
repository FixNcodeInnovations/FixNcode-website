"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/assets/siteData";
import { motion } from "motion/react";

const heroStats = [
  { value: "12+", label: "Services offered" },
  { value: "7+", label: "Projects delivered" },
  { value: "5", label: "Expert specialists" },
];

const Hero = () => {
  return (
    <section id="top" className="mesh-bg relative overflow-hidden pt-[4.5rem]">
      <div className="container-main relative z-10">
        <div className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <p className="eyebrow">{company.tagline}</p>

            <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.03em]">
              Built from vision.
              <br />
              Designed for{" "}
              <span className="text-gradient">impact</span>.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--text-secondary)]">
              {company.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/#contact" className="btn-primary">
                Start Project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/#services" className="btn-outline">
                Explore services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#4f75fe]/20 via-transparent to-[#00d4ff]/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/60 shadow-[var(--shadow-lg)]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/2.jpg"
                  alt="FixNCode Innovations team at work"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="stat-card mb-12 grid gap-8 p-6 md:grid-cols-[1.2fr_1fr] md:items-center md:p-8 lg:mb-16"
        >
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
            Designing solutions that respond to real business needs — with the clarity, security, and
            long-term value you expect from world-class technology partners.
          </p>
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)] md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
