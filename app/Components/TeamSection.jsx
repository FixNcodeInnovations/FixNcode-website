"use client";

import Image from "next/image";
import Link from "next/link";
import { team } from "@/assets/assets";
import { motion } from "motion/react";

const teamPhones = {
  0: "0993698100",
  1: "0990854388",
  2: "0991453044",
  3: "0991640923",
  4: "0991234567",
};

const TeamSection = () => {
  return (
    <section id="meet-our-team" className="section-padding section-light overflow-hidden">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow">Our people</p>
          <h2 className="section-heading">Meet our team</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Experts dedicated to delivering exceptional solutions and driving innovation in every project.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {team.map((member, idx) => (
            <motion.article 
              key={member.name} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="capability-card !p-5"
            >
              <Link href={`/meet-our-team/${idx}`} className="group flex flex-col items-center no-underline text-inherit">
                <div className="relative mb-4 h-20 w-20 overflow-hidden rounded-full border-2 border-[#4f75fe]/20">
                  <Image src={member.image} alt={member.name} fill className="object-cover" sizes="80px" />
                </div>
                <h3 className="font-medium group-hover:text-[#4f75fe] transition-colors">{member.name}</h3>
                <p className="mt-1 text-xs text-[#4f75fe]">{member.role}</p>
              </Link>
              <a
                href={`https://wa.me/265${teamPhones[idx]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-center text-xs font-medium text-green-600 hover:text-green-700"
              >
                WhatsApp
              </a>
            </motion.article>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 text-center"
        >
          <Link href="/meet-our-team" className="btn-outline inline-flex">View full team</Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
