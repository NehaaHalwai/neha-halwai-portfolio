export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-soft)] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-[12px] text-[var(--color-muted-2)] sm:flex-row">
        <span>© {new Date().getFullYear()} Neha Halwai — built with React & Framer Motion</span>
        <a href="#top" className="hover:text-[var(--color-text)]">
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
