"use client";

import Image from "next/image";
import Link from "next/link";
import { homepageServices } from "@/assets/servicePages";
import { motion } from "motion/react";

const ServicesShowcase = () => {
  return (
    <section id="services" className="section-padding section-light overflow-hidden">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow">Our services</p>
          <h2 className="section-heading">Enterprise tech. Unmatched performance.</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Premium software, hardware, and engineering solutions for secure, scalable business growth.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {homepageServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={service.span === "large" ? "md:row-span-2" : service.span === "wide" ? "lg:col-span-2" : ""}
            >
              <Link
                href={service.href}
                className="service-card group no-underline text-inherit block h-full"
              >
                {service.image && (
                  <div className={`relative overflow-hidden ${service.span === "large" ? "aspect-[3/4]" : "aspect-video"}`}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#4f75fe]/10">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#4f75fe" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium group-hover:text-[#4f75fe] transition-colors">{service.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{service.description}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-[#4f75fe]">Learn more →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;
