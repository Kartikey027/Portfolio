export default function SurfaceCard({ children, className = '', interactive = false }) {
  return (
    <div
      className={`min-w-0 rounded-xl border border-[rgba(0,230,118,0.14)] bg-[#0d1210]/85 p-6 ${
        interactive
          ? 'transition-all duration-200 hover:border-[rgba(0,230,118,0.36)] hover:bg-[#101714] hover:shadow-[0_0_24px_-10px_rgba(0,230,118,0.2)]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
