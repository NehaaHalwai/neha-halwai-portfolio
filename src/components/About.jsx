import { motion } from "framer-motion";
import EditorWindow from "./EditorWindow";
import SectionHeading from "./SectionHeading";
import { stats, traits } from "../data/content";

const kv = (k, v) => (
  <div className="flex gap-2">
    <span className="text-[var(--color-teal)]">"{k}"</span>
    <span className="text-[var(--color-muted)]">:</span>
    <span className="text-[var(--color-text)]">{v}</span>
  </div>
);

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="01 · about" title="Two live platforms, one obsession with clean code." />

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <EditorWindow tabs={["profile.json"]}>
            <div className="font-mono text-[12.5px] leading-loose">
              <div className="text-[var(--color-muted)]">{"{"}</div>
              <div className="pl-4">
                {kv("name", '"Neha Halwai"')}
                {kv("role", '"Full-Stack Developer"')}
                {kv("base", '"Pune, India"')}
                {kv("experience", '"1.5+ years"')}
                <div className="flex gap-2">
                  <span className="text-[var(--color-teal)]">"stack"</span>
                  <span className="text-[var(--color-muted)]">:</span>
                  <span className="text-[var(--color-text)]">[</span>
                </div>
                <div className="pl-4 text-[var(--color-text)]">
                  "React", "Next.js", "Node.js",
                  <br />
                  "Express", "MySQL", "MongoDB"
                </div>
                <div className="text-[var(--color-text)]">],</div>
                {kv("currentlyLearning", '"FastAPI + ML pipelines"')}
              </div>
              <div className="text-[var(--color-muted)]">{"}"}</div>
            </div>
          </EditorWindow>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-5"
        >
          <p className="text-[15px] leading-relaxed text-[var(--color-muted)]">
            I'm a full-stack developer who likes shipping things people
            actually depend on. At <span className="text-[var(--color-text)]">PHN Technology</span>,
            I've spent the last year and a half building two production
            platforms from the ground up — a learning management system used
            for real course delivery, and a multi-role content platform
            serving admins, instructors and students with different needs.
          </p>
          <p className="text-[15px] leading-relaxed text-[var(--color-muted)]">
            I care about the parts of the stack most people skip past —
            clean REST APIs, sane role-based access, and a codebase the next
            developer won't dread opening. Outside of client work, I taught
            myself FastAPI and a bit of computer vision to build a
            diagnostic ML tool from scratch, just to see if I could.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-5 text-center"
          >
            <div className="font-display text-2xl font-semibold text-gradient sm:text-3xl">
              {s.value}
            </div>
            <div className="mt-1.5 text-[12px] text-[var(--color-muted)]">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {traits.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-accent)]/40"
          >
            <div className="text-sm font-medium text-[var(--color-text)]">{t.title}</div>
            <div className="mt-1 text-[13px] leading-snug text-[var(--color-muted)]">{t.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
