import { motion } from "framer-motion";
import { Download, Mail, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import EditorWindow from "./EditorWindow";
import { profile, heroLines } from "../data/content";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-noise pt-24 pb-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, #7c6fff, transparent 70%)" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-mono text-[12px] text-[var(--color-teal)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-green)]" />
            available for new opportunities
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display text-[13vw] leading-[1.02] font-semibold tracking-tight text-[var(--color-text)] sm:text-6xl lg:text-[3.6rem]"
          >
            I build products
            <br />
            people actually{" "}
            <span className="text-gradient">enjoy using.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-[var(--color-muted)]"
          >
            Full-stack developer specializing in React, Next.js and Node —
            currently building production LMS and CMS platforms at PHN
            Technology, with a side habit of training computer-vision models
            for fun.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={profile.resumeFile}
              download
              className="flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-medium text-[#0a0b0f] transition-transform hover:scale-[1.03] active:scale-95"
            >
              <Download size={16} strokeWidth={2.5} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 flex items-center gap-4">
            {[
              { icon: LinkedinIcon, href: profile.linkedin, label: "LinkedIn" },
              { icon: GithubIcon, href: profile.github, label: "GitHub" },
              { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Icon size={15} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          whileHover={{ rotate: 0 }}
          className="mx-auto w-full max-w-md"
        >
          <EditorWindow tabs={["terminal"]}>
            <div className="font-mono text-[12.5px] leading-relaxed">
              {heroLines.map((line, i) => (
                <motion.div
                  key={line.cmd}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 + i * 0.55, duration: 0.3 }}
                  className="mb-3"
                >
                  <div className="flex gap-2">
                    <span className="text-[var(--color-accent)]">➜</span>
                    <span className="text-[var(--color-teal)]">~</span>
                    <span className="text-[var(--color-text)]">{line.cmd}</span>
                  </div>
                  <div className="pl-5 text-[var(--color-muted)]">{line.out}</div>
                </motion.div>
              ))}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                className="inline-block h-3.5 w-1.5 bg-[var(--color-accent)] align-middle"
              />
            </div>
          </EditorWindow>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-muted-2)]"
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}
