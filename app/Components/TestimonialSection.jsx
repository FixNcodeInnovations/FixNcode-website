"use client";

import Image from "next/image";
import { assets } from "@/assets/assets";
import { testimonialPeople } from "@/assets/servicePages";
import { motion } from "motion/react";

const TestimonialSection = () => {
  return (
    <section className="section-padding section-light overflow-hidden">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow">Client success</p>
          <h2 className="section-heading">Trusted by industry leaders</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            See how our expertise drives real business results for clients across technology, geospatial, and enterprise sectors.
          </p>
        </motion.div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl"
          >
            <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="FixNCode team collaboration" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </motion.div>
          <motion.blockquote
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.4] font-medium">
              &ldquo;FixNCode Innovations delivered MCS SurveyPro — a custom platform that transformed our field data
              collection and surpassed every benchmark.&rdquo;
            </p>
            <footer className="mt-6">
              <p className="font-medium">MCS Geospatial Consultants</p>
              <p className="text-sm text-[var(--text-secondary)]">Survey &amp; Geospatial Services, Malawi</p>
            </footer>
          </motion.blockquote>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {testimonialPeople.map((person, idx) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 ${idx === 0 ? "bg-[#4f75fe] text-white" : "bg-white border border-[var(--border-primary)]"}`}
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image src={assets[person.imageKey]} alt={person.name} fill className="object-cover" sizes="40px" />
              </div>
              <div>
                <p className="text-sm font-medium">{person.name}</p>
                <p className={`text-xs ${idx === 0 ? "text-white/70" : "text-[var(--text-secondary)]"}`}>{person.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
