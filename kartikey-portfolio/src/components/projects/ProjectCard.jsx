import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import SurfaceCard from '../ui/SurfaceCard';
import TechBadge from '../ui/TechBadge';

export default function ProjectCard({ project }) {
  return (
    <SurfaceCard interactive className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-[0.06em] text-[#00e676]">
            {project.code}
          </span>
          <span className="rounded border border-[rgba(0,230,118,0.14)] bg-[#080b0a] px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-[#84948a]">
            {project.category}
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold tracking-tight text-[#e8f0eb]">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-[#00e676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
            >
              {project.title}
            </Link>
          </h2>
          <p className="text-sm leading-relaxed text-[#84948a]">{project.summary}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <TechBadge key={tech} className="px-2 py-0.5 text-[10px]">
              {tech}
            </TechBadge>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[rgba(0,230,118,0.1)] pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs text-[#00e676] transition-colors hover:text-[#1ef08a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
        >
          <span>Inspect Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source repository`}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#8fa196] transition-colors hover:text-[#e8f0eb]"
          >
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Repo</span>
          </a>
        ) : (
          <span className="min-w-0 truncate font-mono text-[11px] text-[#788b80]">
            /{project.slug}
          </span>
        )}
      </div>
    </SurfaceCard>
  );
}
