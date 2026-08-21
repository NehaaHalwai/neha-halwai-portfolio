export default function EditorWindow({ tabs = [], activeTab = 0, children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-[var(--color-border-soft)] bg-[var(--color-surface-2)] px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        {tabs.length > 0 && (
          <div className="ml-3 flex gap-1 overflow-x-auto">
            {tabs.map((tab, i) => (
              <span
                key={tab}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[11px] ${
                  i === activeTab
                    ? "bg-[var(--color-surface)] text-[var(--color-text)]"
                    : "text-[var(--color-muted-2)]"
                }`}
              >
                {tab}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
