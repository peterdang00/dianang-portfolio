"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98] as const,
      }}
    >
      <Link
        href={`/work/${project.id}`}
        className="group block overflow-hidden rounded-2xl bg-card-bg transition-shadow hover:shadow-lg"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <p className="text-sm font-medium tracking-wider text-white/70 uppercase">
              {project.tag}
            </p>
            <h3 className="mt-1 font-serif text-2xl text-white">
              {project.title}
            </h3>
          </div>
        </div>
        <div className="px-4 py-4">
          <p className="text-xs tracking-wider text-muted uppercase">
            {project.tag}
          </p>
          <h3 className="mt-1 font-serif text-lg text-foreground">
            {project.title}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}
