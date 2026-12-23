import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS, SITE_BRAND } from '../../data/navigation';
import Container from '../ui/Container';
import StatusIndicator from '../ui/StatusIndicator';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="relative z-10 border-t border-[rgba(0,230,118,0.12)] bg-[#080b0a]/90">
      <Container className="py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Left: System Identity & Active Route */}
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#e8f0eb]">
                KARTIKEY<span className="text-[#00e676]">.SYS</span>
              </span>
              <span className="text-[#788b80]" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] text-[#84948a]">
                {SITE_BRAND.owner}
              </span>
              <StatusIndicator label={SITE_BRAND.statusLabel} className="py-0.5" />
            </div>

            <p className="font-mono text-[11px] text-[#788b80]">
              route: <span className="text-[#80cbc4]">{pathname}</span> &middot;{' '}
              {SITE_BRAND.version} &middot; &copy; {CURRENT_YEAR}
            </p>
          </div>

          {/* Right: Quick Route Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `font-mono text-xs tracking-[0.04em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676] ${
                    isActive
                      ? 'text-[#00e676]'
                      : 'text-[#84948a] hover:text-[#e8f0eb]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
