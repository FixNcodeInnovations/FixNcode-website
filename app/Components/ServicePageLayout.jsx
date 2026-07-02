"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { motion } from "motion/react";

const ServicePageLayout = ({ page }) => {
  return (
    <>
      <Navbar />
      <section className="mesh-bg overflow-hidden pt-[4.5rem]">
        <div className="container-main relative z-10 grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              {page.headline}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{page.description}</p>
            <Link href="/#contact" className="btn-primary mt-8 inline-flex">Get a Quote</Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative overflow-hidden rounded-2xl border border-white/60 shadow-[var(--shadow-lg)]"
          >
            <div className="relative aspect-[4/3]">
              <Image src={page.heroImage} alt={page.title} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </motion.div>
        </div>
      </section>

      {page.gallery && (
        <section className="section-padding section-light overflow-hidden">
          <div className="container-main">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-heading text-center mb-10"
            >
              Our work
            </motion.h2>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {page.gallery.map((img, idx) => (
                <motion.div 
                  key={img} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative aspect-square overflow-hidden rounded-xl"
                >
                  <Image src={img} alt={`${page.title} sample ${idx + 1}`} fill className="object-cover" sizes="25vw" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding overflow-hidden">
        <div className="container-main">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center mb-12"
          >
            <p className="eyebrow">What we offer</p>
            <h2 className="section-heading">{page.title} services</h2>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.offerings.map((item, index) => (
              <motion.div 
                key={item.title} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="capability-card !text-left"
              >
                <h3 className="font-medium">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-light overflow-hidden">
        <div className="container-main">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="section-heading">Why choose FixNCode</h2>
            <ul className="mt-8 space-y-3 text-left">
              {page.highlights.map((h, index) => (
                <motion.li 
                  key={h} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-3 text-[var(--text-secondary)]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f75fe" strokeWidth="2" className="mt-0.5 shrink-0" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  {h}
                </motion.li>
              ))}
            </ul>
            <Link href="/#contact" className="btn-primary mt-10 inline-flex">Contact Us</Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ServicePageLayout;
