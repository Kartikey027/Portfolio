import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Terminal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, SITE_BRAND } from '../../data/navigation';
import Container from '../ui/Container';
import StatusIndicator from '../ui/StatusIndicator';

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState(null);
  const { pathname } = useLocation();
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(0,230,118,0.12)] bg-[#080b0a]/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 rounded-md py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00e676]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[rgba(0,230,118,0.22)] bg-[#0d1210] text-[#00e676] transition-colors duration-200 group-hover:border-[rgba(0,230,118,0.45)] group-hover:bg-[rgba(0,230,118,0.08)]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-[0.12em] text-[#e8f0eb]">
              KARTIKEY<span className="text-[#00e676]">.SYS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-1.5 rounded-md px-3 py-2 font-mono text-xs tracking-[0.06em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676] ${
                    isActive
                      ? 'text-[#00e676]'
                      : 'text-[#84948a] hover:bg-[rgba(0,230,118,0.05)] hover:text-[#e8f0eb]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="text-[10px] text-[#788b80]">{item.code}</span>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-x-2 -bottom-[17px] h-[2px] rounded-full bg-[#00e676]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Status + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <StatusIndicator
              label={SITE_BRAND.statusLabel}
              className="hidden sm:inline-flex"
            />

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[rgba(0,230,118,0.18)] bg-[#0d1210] text-[#e8f0eb] transition-colors duration-200 hover:border-[rgba(0,230,118,0.4)] hover:text-[#00e676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[rgba(0,230,118,0.12)] bg-[#0a0e0c]/95 backdrop-blur-md md:hidden"
          >
            <Container className="py-4">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center justify-between rounded-md border px-3.5 py-2.5 font-mono text-xs tracking-[0.06em] transition-colors duration-200 ${
                        isActive
                          ? 'border-[rgba(0,230,118,0.34)] bg-[rgba(0,230,118,0.08)] text-[#00e676]'
                          : 'border-transparent text-[#84948a] hover:border-[rgba(0,230,118,0.14)] hover:bg-[#0d1210] hover:text-[#e8f0eb]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-2.5">
                          <span className="text-[10px] text-[#788b80]">{item.code}</span>
                          <span>{item.label}</span>
                        </span>
                        <span
                          className={`text-[10px] ${
                            isActive ? 'text-[#00e676]' : 'text-[#788b80]'
                          }`}
                        >
                          {item.path}
                        </span>
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 flex items-center justify-between border-t border-[rgba(0,230,118,0.1)] pt-3.5">
                <StatusIndicator label={SITE_BRAND.statusLabel} />
                <span className="font-mono text-[11px] text-[#788b80]">
                  route: {pathname}
                </span>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
