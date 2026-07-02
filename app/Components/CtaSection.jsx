"use client";

import React from "react";
import Image from "next/image";
import { company } from "@/assets/siteData";

const CtaSection = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="section-padding bg-[var(--bg-secondary)]">
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-heading">Ready to transform your business?</h2>
            <p className="mt-4 text-[var(--text-secondary)]">
              Let&apos;s work together to bring your vision to life with cutting-edge technology solutions that drive real results.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollTo("contact")} className="btn-primary">
                Get Started Today
              </button>
              <a href={company.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
              alt="FixNCode Innovations project delivery"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
