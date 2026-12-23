import { Link, useLocation } from 'react-router-dom';
import RouteShell from '../components/layout/RouteShell';
import PageMeta from '../components/ui/PageMeta';

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <RouteShell
      code="404"
      path={pathname}
      title="Route Not Found"
      description="The requested path does not exist in KARTIKEY.SYS."
    >
      <PageMeta
        title="404 — Route Not Found"
        description="The requested route does not exist in KARTIKEY.SYS."
      />
      <Link
        to="/"
        className="inline-flex items-center rounded-md border border-[rgba(0,230,118,0.24)] bg-[rgba(0,230,118,0.06)] px-3 py-1.5 font-mono text-xs text-[#00e676] transition-colors hover:border-[rgba(0,230,118,0.45)] hover:bg-[rgba(0,230,118,0.12)]"
      >
        &larr; Return to /
      </Link>
    </RouteShell>
  );
}
