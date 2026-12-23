import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'border border-[#00e676] bg-[#00e676] text-[#080b0a] font-semibold hover:bg-[#1ef08a] hover:shadow-[0_0_24px_-6px_rgba(0,230,118,0.45)]',
  secondary:
    'border border-[rgba(0,230,118,0.28)] bg-[#0d1210] text-[#e8f0eb] hover:border-[rgba(0,230,118,0.55)] hover:bg-[rgba(0,230,118,0.08)] hover:text-[#00e676]',
  ghost:
    'border border-[rgba(0,230,118,0.14)] bg-transparent text-[#84948a] hover:border-[rgba(0,230,118,0.34)] hover:bg-[#0d1210] hover:text-[#e8f0eb]',
};

export default function GlowButton({
  to,
  href,
  onClick,
  variant = 'primary',
  children,
  className = '',
  ...props
}) {
  const baseClass = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-4 py-2.5 font-mono text-xs tracking-[0.04em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676] ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClass} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClass} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass} {...props}>
      {children}
    </button>
  );
}
