"use client";

import Image from "next/image";
import Link from "next/link";
import { company, footerLinks, footerServices } from "@/assets/siteData";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <footer className="section-dark overflow-hidden">
      <div className="container-main section-padding !pb-8">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg text-[clamp(1.5rem,3vw,2rem)] font-medium leading-[1.2] text-white"
        >
          {company.tagline} — empowering businesses with cutting-edge technology from Malawi.
        </motion.p>

        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="mb-4 text-sm text-white/60">Services</h2>
            <ul className="space-y-3">
              {footerServices.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-base text-white/80 hover:text-[#4f75fe] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="mb-4 text-sm text-white/60">Quick links</h2>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-base text-white/80 hover:text-[#4f75fe] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="mb-4 text-sm text-white/60">Contact</h2>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href={`tel:${company.phone}`} className="hover:text-white transition-colors">{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`} className="hover:text-white transition-colors">{company.email}</a></li>
              <li>{company.location}</li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-3"
          >
            <Image src="/logo.png" alt={company.name} width={64} height={64} className="h-14 w-auto sm:h-16" />
            <span className="text-xl font-medium text-white">{company.name}</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center"
          >
            <p className="text-sm text-white/60">&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#4f75fe] transition-colors">LinkedIn</a>
              <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#4f75fe] transition-colors">Instagram</a>
              <a href={company.social.twitter} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#4f75fe] transition-colors">Twitter</a>
              <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#4f75fe] transition-colors">Facebook</a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
