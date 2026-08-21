import { motion } from "framer-motion";
import { GitCommitHorizontal } from "lucide-react";
import SectionHeading from "./SectionHeading";
import EditorWindow from "./EditorWindow";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="03 · experience" title="Recent commit history." />

      <div className="mt-12 space-y-8">
        {experience.map((job, ji) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: ji * 0.1 }}
          >
            <EditorWindow tabs={[`${job.company.toLowerCase().replace(/[^a-z]+/g, "-")}.log`]}>
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-border-soft)] pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
                    {job.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--color-accent)]">
                    {job.company} <span className="text-[var(--color-muted)]">· {job.location}</span>
                  </p>
                </div>
                <span className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[11px] text-[var(--color-muted)]">
                  {job.period}
                </span>
              </div>

              <ul className="space-y-3">
                {job.commits.map((commit, i) => (
                  <motion.li
                    key={commit}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-start gap-3 font-mono text-[13px] leading-relaxed"
                  >
                    <GitCommitHorizontal
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--color-teal)]"
                    />
                    <span className="text-[var(--color-muted)]">
                      {commit.includes(":") ? (
                        <>
                          <span className="text-[var(--color-text)]">
                            {commit.split(":")[0]}:
                          </span>
                          {commit.split(":").slice(1).join(":")}
                        </>
                      ) : (
                        commit
                      )}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </EditorWindow>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
