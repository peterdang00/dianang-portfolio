"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // Formspree or similar endpoint would go here
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("sent");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText("hello@dianang.net");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <ScrollReveal>
        <p className="text-sm tracking-widest text-accent uppercase">Contact</p>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
          Get in touch
        </h1>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <p className="mt-4 text-muted">
          Interested in collaborating on something great? Drop me a message, or{" "}
          <button
            onClick={copyEmail}
            className="inline text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
          >
            {copied ? "Copied!" : "copy my email"}
          </button>
          .
        </p>
      </ScrollReveal>

      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 rounded-2xl border border-border bg-card-bg p-10 text-center"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-accent"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h3 className="mt-4 font-serif text-xl">Message sent!</h3>
            <p className="mt-2 text-sm text-muted">
              Thanks for reaching out. I&apos;ll get back to you soon.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-6 text-sm text-accent hover:text-accent-hover"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <FloatingInput label="First Name" name="firstName" required />
              <FloatingInput label="Last Name" name="lastName" />
            </div>
            <FloatingInput label="Email" name="email" type="email" required />
            <FloatingInput label="Subject" name="subject" required />
            <FloatingTextarea label="Message" name="message" required />

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-full bg-foreground py-4 text-sm font-medium tracking-wide text-background transition-opacity disabled:opacity-60"
            >
              {status === "sending" ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="opacity-25"
                    />
                    <path
                      d="M4 12a8 8 0 018-8"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="opacity-75"
                    />
                  </svg>
                  Sending...
                </span>
              ) : (
                "Send Message"
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </>
  );
}

function FloatingInput({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="group relative">
      <input
        type={type}
        name={name}
        id={name}
        required={required}
        placeholder=" "
        className="peer w-full rounded-xl border border-border bg-transparent px-4 pt-5 pb-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted transition-all peer-not-placeholder-shown:top-3 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-xs peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-accent"
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({
  label,
  name,
  required,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  return (
    <div className="group relative">
      <textarea
        name={name}
        id={name}
        required={required}
        placeholder=" "
        rows={5}
        className="peer w-full resize-none rounded-xl border border-border bg-transparent px-4 pt-6 pb-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent"
      >
        {label}
      </label>
    </div>
  );
}
