import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import GlowButton from '../components/ui/GlowButton';
import PageMeta from '../components/ui/PageMeta';
import SectionHeader from '../components/ui/SectionHeader';
import SurfaceCard from '../components/ui/SurfaceCard';
import TechBadge from '../components/ui/TechBadge';
import { PROJECTS, getProjectBySlug } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="space-y-8">
        <PageMeta
          title="Project Not Found"
          description="The requested project does not exist in KARTIKEY.SYS."
        />
        <SectionHeader
          code="404"
          path={`/projects/${slug}`}
          title="Project Not Found"
          description="No project entry matches this route slug."
        />
        <SurfaceCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-[#84948a]">
            missing_slug: <span className="text-[#80cbc4]">{slug}</span>
          </p>
          <GlowButton to="/projects" variant="secondary">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </GlowButton>
        </SurfaceCard>
      </section>
    );
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <section className="space-y-10">
      <PageMeta title={project.title} description={project.summary} />

      <div className="space-y-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#84948a] transition-colors hover:text-[#00e676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to /projects</span>
        </Link>

        <SectionHeader
          code={project.code}
          path={`/projects/${project.slug}`}
          title={project.title}
          description={project.summary}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        {/* Main Overview & Architecture Focus */}
        <div className="space-y-6">
          <SurfaceCard className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#00e676]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>OVERVIEW</span>
            </div>
            <p className="text-sm leading-relaxed text-[#e8f0eb] sm:text-base">
              {project.overview}
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-4">
            <h2 className="font-mono text-xs tracking-[0.06em] text-[#00e676]">
              ARCHITECTURE &amp; ENGINEERING FOCUS
            </h2>
            <ul className="space-y-3">
              {project.architectureFocus.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-lg border border-[rgba(0,230,118,0.1)] bg-[#080b0a]/75 px-4 py-3 text-sm text-[#84948a]"
                >
                  <span className="mt-0.5 font-mono text-xs text-[#00e676]" aria-hidden="true">
                    &gt;
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </SurfaceCard>
        </div>

        {/* Metadata & Stack Sidebar */}
        <aside className="space-y-6">
          <SurfaceCard className="space-y-5">
            <dl className="divide-y divide-[rgba(0,230,118,0.08)]">
              <div className="pb-3">
                <dt className="font-mono text-[11px] text-[#788b80]">category</dt>
                <dd className="mt-1 font-mono text-xs text-[#e8f0eb]">
                  {project.category}
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-mono text-[11px] text-[#788b80]">classification</dt>
                <dd className="mt-1 font-mono text-xs text-[#80cbc4]">
                  {project.status}
                </dd>
              </div>
              <div className="pt-3">
                <dt className="font-mono text-[11px] text-[#788b80]">route_slug</dt>
                <dd className="mt-1 font-mono text-xs text-[#84948a]">
                  /projects/{project.slug}
                </dd>
              </div>
            </dl>

            <div className="space-y-3 border-t border-[rgba(0,230,118,0.12)] pt-4">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[#80cbc4]">
                TECH_STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[rgba(0,230,118,0.12)] pt-4">
              {project.repoUrl ? (
                <GlowButton
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Source Code</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </GlowButton>
              ) : (
                <p className="font-mono text-[11px] text-[#788b80]">
                  Repository and live demo links will be published here.
                </p>
              )}
              {project.liveUrl && (
                <GlowButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </GlowButton>
              )}
            </div>
          </SurfaceCard>
        </aside>
      </div>

      {/* Next / Previous Case Study Navigation */}
      <nav
        aria-label="Project pagination"
        className="flex flex-col gap-3 border-t border-[rgba(0,230,118,0.12)] pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevProject ? (
          <GlowButton to={`/projects/${prevProject.slug}`} variant="ghost">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{prevProject.title}</span>
          </GlowButton>
        ) : (
          <div />
        )}

        {nextProject && (
          <GlowButton to={`/projects/${nextProject.slug}`} variant="secondary">
            <span>{nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </GlowButton>
        )}
      </nav>
    </section>
  );
}
