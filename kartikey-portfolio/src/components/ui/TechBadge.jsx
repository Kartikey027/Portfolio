export default function TechBadge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded border border-[rgba(0,230,118,0.16)] bg-[#0d1210] px-2.5 py-1 font-mono text-[11px] tracking-[0.03em] text-[#80cbc4] ${className}`}
    >
      {children}
    </span>
  );
}
