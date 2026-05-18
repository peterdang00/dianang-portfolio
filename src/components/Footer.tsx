import Link from "next/link";

const socialLinks = [
  {
    label: "Behance",
    href: "https://www.behance.net/diananguyen",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.332-1.761-3.726-1.773-4.965 0zM9.4 15.5H5v-3h4.4c1.2 0 2.1.6 2.1 1.5s-.9 1.5-2.1 1.5zM5 8.5h4c1 0 1.8.5 1.8 1.3S10 11 9 11H5V8.5zM1 6v12h8.5c2.7 0 4.5-1.3 4.5-3.5 0-1.5-.7-2.7-2.2-3.2 1.1-.5 1.7-1.5 1.7-2.8C13.5 6.5 11.5 6 9.5 6H1z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/diananguyen",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:hello@dianang.net",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-16 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-serif text-2xl text-foreground">
            Let&apos;s work together
          </p>
          <Link
            href="/contact"
            className="mt-2 inline-block text-sm text-accent transition-colors hover:text-accent-hover"
          >
            Get in touch &rarr;
          </Link>
        </div>

        <div className="flex items-center gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-muted transition-colors hover:text-foreground"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-6 py-4 text-center text-xs text-muted">
        &copy; {new Date().getFullYear()} Diana Nguyen. All rights reserved.
      </div>
    </footer>
  );
}
