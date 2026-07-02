"use client";

import React, { useState } from "react";
import { faqs } from "@/assets/servicePages";
import { motion, AnimatePresence } from "motion/react";

const FAQSection = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-padding overflow-hidden">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow">FAQ</p>
          <h2 className="section-heading">Your questions, expertly answered</h2>
        </motion.div>

        <div className="mx-auto mt-12 max-w-2xl card divide-y divide-[var(--border-primary)] px-6">
          {faqs.map((faq, idx) => (
            <div key={faq.question}>
              <button
                onClick={() => setOpen(open === idx ? -1 : idx)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="pr-4 font-medium">{faq.question}</span>
                <motion.svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  animate={{ rotate: open === idx ? 180 : 0 }}
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </motion.svg>
              </button>
              <AnimatePresence initial={false}>
                {open === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-[var(--text-secondary)] leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
