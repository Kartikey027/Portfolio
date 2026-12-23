export default function StatusIndicator({ label = 'SYS.ONLINE', className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-[rgba(0,230,118,0.16)] bg-[#0d1210]/90 px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-[#8fa196] ${className}`}
      aria-label={`System status: ${label}`}
    >
      <span
        className="inline-flex h-1.5 w-1.5 rounded-full bg-[#00e676] ring-2 ring-[rgba(0,230,118,0.22)]"
        aria-hidden="true"
      />
      <span className="text-[#80cbc4]">{label}</span>
    </div>
  );
}
