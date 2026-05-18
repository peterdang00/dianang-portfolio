"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

interface AboutContentProps {
  skills: string[];
}

export default function AboutContent({ skills }: AboutContentProps) {
  return (
    <div>
      <ScrollReveal>
        <p className="text-sm tracking-widest text-accent uppercase">About</p>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
          Hi, I&apos;m Diana
        </h1>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          A results-driven UI/UX designer with{" "}
          <span className="text-foreground font-medium">6+ years</span> of
          experience shipping user-centric, scalable products across{" "}
          <span className="text-foreground font-medium">
            e-commerce &amp; health tech
          </span>
          .
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Proven ability to drive product adoption, reduce friction, streamline
          user flows, and turn complex problems into simple, elegant solutions.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.3}>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 text-sm font-medium tracking-wide text-foreground transition-all hover:bg-foreground hover:text-background"
        >
          View Resume
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17l9.2-9.2M17 17V7H7" />
          </svg>
        </a>
      </ScrollReveal>

      {/* Skills */}
      <ScrollReveal delay={0.4}>
        <div className="mt-14">
          <p className="text-sm tracking-widest text-accent uppercase">
            Tools &amp; Skills
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, duration: 0.3 }}
                className="rounded-full border border-border px-4 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
