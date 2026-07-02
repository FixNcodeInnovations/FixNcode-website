"use client";

import React, { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { projects } from "@/assets/siteData";
import { motion, AnimatePresence } from "motion/react";

const ProjectsSection = () => {
  const [search, setSearch] = useState("");

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tools.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section id="projects" className="section-padding overflow-hidden">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow">Portfolio</p>
          <h2 className="section-heading">Our projects</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Explore our portfolio of successful projects that showcase our expertise in delivering innovative solutions.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-8 max-w-md"
        >
          <input
            type="text"
            placeholder="Search projects, tools, or descriptions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
          />
        </motion.div>

        <motion.div 
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article 
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="card overflow-hidden"
              >
                {project.imageKey && (
                  <div className="relative aspect-video bg-[var(--bg-secondary)]">
                    <Image
                      src={assets[project.imageKey]}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-medium ${
                      project.status === "Completed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                )}
                {!project.imageKey && (
                  <div className="flex aspect-video items-center justify-center bg-[#4f75fe]/10">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      project.status === "Completed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-medium">{project.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span key={tool} className="rounded-md border border-[var(--border-primary)] px-2 py-0.5 text-xs">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 h-1.5 w-full rounded-full bg-gray-200">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${project.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-1.5 rounded-full bg-[#4f75fe]" 
                    />
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{project.progress}% complete</p>
                  {project.siteUrl && project.siteUrl !== "#" && (
                    <a
                      href={project.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-sm font-medium text-[#4f75fe] underline underline-offset-4"
                    >
                      View site
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
