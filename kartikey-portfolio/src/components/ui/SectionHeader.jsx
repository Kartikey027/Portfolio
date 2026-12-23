export default function SectionHeader({ code, path, title, description }) {
  return (
    <header className="space-y-3 border-b border-[rgba(0,230,118,0.12)] pb-6">
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.08em] text-[#80cbc4]">
        <span className="text-[#00e676]">[{code}]</span>
        <span>{path}</span>
      </div>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-[#e8f0eb] sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-[#84948a] sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}
