"use client";

import Image from "next/image";
import { motion } from "motion/react";

const StatsSection = () => {
  const metrics = [
    { label: "Projects delivered", value: "7+", desc: "Completed platforms and solutions" },
    { label: "Services offered", value: "12+", desc: "End-to-end digital and engineering" },
    { label: "Client satisfaction", value: "100%", desc: "Dedicated follow-through" },
  ];

  return (
    <section className="section-padding section-dark overflow-hidden">
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="eyebrow !text-white/50"
            >
              Our impact
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="section-heading text-white"
            >
              Results that drive <span className="gradient-text">enterprise growth</span>
            </motion.h2>
            <div className="mt-10 space-y-8">
              {metrics.map((m, index) => (
                <motion.div 
                  key={m.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <p className="text-sm uppercase tracking-wide text-white/50">{m.label}</p>
                  <p className="text-[clamp(2.5rem,6vw,4rem)] font-medium leading-none gradient-text-warm">{m.value}</p>
                  <p className="mt-1 text-sm text-white/60">{m.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl"
          >
            <Image src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" alt="FixNCode analytics and results" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
