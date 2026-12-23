import { Link } from 'react-router-dom';

export default function RouteShell({ code, path, title, description, children }) {
  return (
    <section className="space-y-6">
      <div className="space-y-3 border-b border-[rgba(0,230,118,0.12)] pb-6">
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
      </div>

      <div className="rounded-lg border border-[rgba(0,230,118,0.14)] bg-[#0d1210]/80 p-6">
        {children || (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-[#84948a]">
              module_status: <span className="text-[#00e676]">LAYOUT_READY</span> &middot; awaiting page implementation
            </p>
            <Link
              to="/projects"
              className="inline-flex w-fit items-center rounded-md border border-[rgba(0,230,118,0.24)] bg-[rgba(0,230,118,0.06)] px-3 py-1.5 font-mono text-xs text-[#00e676] transition-colors hover:border-[rgba(0,230,118,0.45)] hover:bg-[rgba(0,230,118,0.12)]"
            >
              /projects &rarr;
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
