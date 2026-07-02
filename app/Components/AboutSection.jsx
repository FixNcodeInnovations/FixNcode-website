"use client";

import Image from "next/image";
import { aboutHighlights, company } from "@/assets/siteData";
import { motion } from "motion/react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding overflow-hidden">
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-[var(--border-primary)] shadow-[var(--shadow-lg)]"
          >
            <div className="relative aspect-[4/3]">
              <Image src="/3.jpg" alt="About FixNCode Innovations" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">About us</p>
            <h2 className="section-heading">Engineering the future of tech</h2>
            <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
              Based in {company.location}, we deliver integrated engineering, IT, and digital solutions that help
              businesses move from concept to execution with confidence.
            </p>
            <ul className="mt-6 space-y-3">
              {aboutHighlights.map((item, index) => (
                <motion.li 
                  key={item} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3 text-sm"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#4f75fe]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
