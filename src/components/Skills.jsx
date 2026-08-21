import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
  SiPython,
  SiRedux,
  SiFastapi,
  SiJsonwebtokens,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiMongoose,
  SiTensorflow,
  SiScikitlearn,
  SiOpencv,
  SiMediapipe,
  SiHtml5,
  SiCss,
  SiOpenjdk,
} from "react-icons/si";
import SectionHeading from "./SectionHeading";
import { coreSkills, secondarySkills } from "../data/content";

const ICONS = {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
  SiPython,
  SiRedux,
  SiFastapi,
  SiJsonwebtokens,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiMongoose,
  SiTensorflow,
  SiScikitlearn,
  SiOpencv,
  SiMediapipe,
  SiHtml5,
  SiCss,
  SiOpenjdk,
};

function CoreTile({ skill, i }) {
  const Icon = ICONS[skill.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
      whileHover={{ y: -8, scale: 1.04 }}
      className="group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-4 py-8 transition-colors duration-300 hover:border-[var(--color-border)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
        style={{ background: `radial-gradient(circle at 50% 30%, ${skill.color}, transparent 70%)` }}
      />
      <Icon
        size={38}
        style={{ color: skill.color }}
        className="relative transition-transform duration-300 group-hover:scale-110"
      />
      <span className="relative font-mono text-[12.5px] text-[var(--color-muted)] transition-colors group-hover:text-[var(--color-text)]">
        {skill.name}
      </span>
    </motion.div>
  );
}

function SecondaryChip({ skill, i }) {
  const Icon = ICONS[skill.icon];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: i * 0.025, ease: "easeOut" }}
      whileHover={{ y: -3, borderColor: skill.color }}
      className="flex items-center gap-2 rounded-full border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-3.5 py-2 transition-colors"
    >
      <Icon size={15} style={{ color: skill.color }} />
      <span className="font-mono text-[12px] text-[var(--color-muted)]">{skill.name}</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="02 · skills" title="What's in the toolbox." />

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-4 max-w-xl text-[14px] text-[var(--color-muted)]"
      >
        The core stack I reach for daily, plus everything else I'm
        comfortable dropping into a project.
      </motion.p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
        {coreSkills.map((skill, i) => (
          <CoreTile key={skill.name} skill={skill} i={i} />
        ))}
      </div>

      <div className="mt-8 flex items-center gap-3">
        <span className="h-px flex-1 bg-[var(--color-border-soft)]" />
        <span className="font-mono text-[11px] text-[var(--color-muted-2)]">
          also comfortable with
        </span>
        <span className="h-px flex-1 bg-[var(--color-border-soft)]" />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        {secondarySkills.map((skill, i) => (
          <SecondaryChip key={skill.name} skill={skill} i={i} />
        ))}
      </div>
    </section>
  );
}
