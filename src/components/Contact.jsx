import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-8 py-16 text-center sm:px-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full opacity-25 blur-[100px]"
          style={{ background: "radial-gradient(circle, #4cd9c0, transparent 70%)" }}
        />
        <span className="relative inline-flex items-center gap-2 font-mono text-[12px] text-[var(--color-accent)]">
          <span className="h-px w-6 bg-[var(--color-accent)]" />
          05 · contact
        </span>
        <h2 className="relative mt-4 font-display text-3xl font-semibold tracking-tight text-[var(--color-text)] sm:text-4xl">
          Got something worth building?{" "}
          <span className="text-gradient">Let's talk.</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-[15px] text-[var(--color-muted)]">
          Open to full-stack roles and interesting freelance work. I usually
          reply within a day.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-medium text-[#0a0b0f] transition-transform hover:scale-[1.04] active:scale-95"
        >
          <Mail size={16} strokeWidth={2.5} />
          {profile.email}
        </a>

        <div className="relative mt-8 flex items-center justify-center gap-4">
          {[
            { icon: LinkedinIcon, href: profile.linkedin, label: "LinkedIn" },
            { icon: GithubIcon, href: profile.github, label: "GitHub" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-[var(--color-border)] px-4 py-2 text-[13px] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
            >
              <Icon size={14} />
              {label}
              <ArrowUpRight size={12} />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
