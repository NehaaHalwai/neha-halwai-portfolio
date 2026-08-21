import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/content";

function TagPill({ tag }) {
  const isLive = tag === "Live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] ${
        isLive
          ? "border-[var(--color-green)]/30 text-[var(--color-green)]"
          : "border-[var(--color-accent)]/30 text-[var(--color-accent)]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-[var(--color-green)]" : "bg-[var(--color-accent)]"}`}
      />
      {tag}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="04 · projects" title="Things I've shipped and things I've broken on purpose." />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-accent)]/40"
          >
            <div className="flex items-center gap-1.5 border-b border-[var(--color-border-soft)] bg-[var(--color-surface-2)] px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
              <span className="ml-2 truncate font-mono text-[10.5px] text-[var(--color-muted-2)]">
                {p.live ? p.live.replace("https://", "") : `${p.name.toLowerCase().replace(/\s+/g, "-")}.local`}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
                  {p.name}
                </h3>
                <TagPill tag={p.tag} />
              </div>

              <p className="mb-5 flex-1 text-[13.5px] leading-relaxed text-[var(--color-muted)]">
                {p.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-[var(--color-surface-2)] px-2 py-1 font-mono text-[10.5px] text-[var(--color-muted)]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 border-t border-[var(--color-border-soft)] pt-4 font-mono text-[12px]">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <ExternalLink size={13} />
                    Live demo
                  </a>
                )}
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <GithubIcon size={13} />
                  Source
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
