"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";

interface Props {
  project: Project;
}

export default function ProjectDetailContent({ project }: Props) {
  return (
    <PageTransition>
      <article className="px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-4xl">
          {/* Back link */}
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to work
          </Link>

          {/* Header */}
          <ScrollReveal>
            <p className="text-sm tracking-widest text-accent uppercase">
              {project.tag}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              {project.title}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {project.description}
            </p>
          </ScrollReveal>

          {/* Meta */}
          <ScrollReveal delay={0.15}>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-b border-border py-8 sm:grid-cols-3 md:grid-cols-4">
              <div>
                <p className="text-xs tracking-wider text-muted uppercase">
                  Role
                </p>
                <p className="mt-1 text-sm">{project.role}</p>
              </div>
              {project.client && (
                <div>
                  <p className="text-xs tracking-wider text-muted uppercase">
                    Client
                  </p>
                  <p className="mt-1 text-sm">{project.client}</p>
                </div>
              )}
              {project.duration && (
                <div>
                  <p className="text-xs tracking-wider text-muted uppercase">
                    Duration
                  </p>
                  <p className="mt-1 text-sm">{project.duration}</p>
                </div>
              )}
              {project.tools && (
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs tracking-wider text-muted uppercase">
                    Tools
                  </p>
                  <p className="mt-1 text-sm">{project.tools.join(", ")}</p>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Hero image */}
          <ScrollReveal delay={0.2}>
            <div className="relative mt-12 aspect-video overflow-hidden rounded-2xl bg-card-bg">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>
          </ScrollReveal>

          {/* Challenge / Solution / Outcome */}
          {(project.challenge || project.solution) && (
            <div className="mt-20 grid gap-12 md:grid-cols-2">
              {project.challenge && (
                <ScrollReveal>
                  <div>
                    <p className="text-xs tracking-widest text-accent uppercase">
                      Challenge
                    </p>
                    <p className="mt-3 leading-relaxed text-muted">
                      {project.challenge}
                    </p>
                  </div>
                </ScrollReveal>
              )}
              {project.solution && (
                <ScrollReveal delay={0.1}>
                  <div>
                    <p className="text-xs tracking-widest text-accent uppercase">
                      Solution
                    </p>
                    <p className="mt-3 leading-relaxed text-muted">
                      {project.solution}
                    </p>
                  </div>
                </ScrollReveal>
              )}
            </div>
          )}

          {project.outcome && (
            <ScrollReveal>
              <div className="mt-12 rounded-2xl border border-border bg-card-bg p-8">
                <p className="text-xs tracking-widest text-accent uppercase">
                  Outcome
                </p>
                <p className="mt-3 leading-relaxed text-muted">
                  {project.outcome}
                </p>
              </div>
            </ScrollReveal>
          )}

          {/* Sections */}
          <div className="mt-20 space-y-24">
            {project.sections.map((section, i) => (
              <ScrollReveal key={i}>
                <div>
                  <h2 className="font-serif text-2xl tracking-tight md:text-3xl">
                    {section.title}
                  </h2>
                  {section.description && (
                    <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                      {section.description}
                    </p>
                  )}
                  {section.image && (
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.3 }}
                      className="relative mt-8 overflow-hidden rounded-2xl bg-card-bg"
                    >
                      <Image
                        src={section.image}
                        alt={section.title}
                        width={896}
                        height={600}
                        className="h-auto w-full"
                        sizes="(max-width: 768px) 100vw, 896px"
                      />
                    </motion.div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom nav */}
          <div className="mt-24 border-t border-border pt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to all projects
            </Link>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
