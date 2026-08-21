import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={align === "center" ? "text-center" : ""}
    >
      <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--color-accent)]">
        <span className="h-px w-6 bg-[var(--color-accent)]" />
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--color-text)] sm:text-4xl">
        {title}
      </h2>
    </motion.div>
  );
}
