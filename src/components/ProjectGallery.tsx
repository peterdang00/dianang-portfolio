"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type ProjectCategory } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import ScrollReveal from "./ScrollReveal";

type FilterTab = "all" | ProjectCategory;

const tabs: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ux-ui", label: "UX / UI" },
  { id: "branding", label: "Branding" },
];

export default function ProjectGallery() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filtered =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">
            Selected Work
          </h2>
        </ScrollReveal>

        {/* Filter tabs */}
        <ScrollReveal delay={0.1}>
          <div className="mt-10 flex gap-6 border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 text-sm tracking-wide transition-colors ${
                  activeTab === tab.id
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="gallery-tab"
                    className="absolute bottom-0 left-0 h-0.5 w-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
