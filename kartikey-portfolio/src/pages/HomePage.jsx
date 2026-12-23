import { useState } from 'react';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import InteractiveTerminal from '../components/terminal/InteractiveTerminal';
import GlowButton from '../components/ui/GlowButton';
import PageMeta from '../components/ui/PageMeta';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import TechBadge from '../components/ui/TechBadge';
import { PROFILE } from '../data/profile';

export default function HomePage() {
  const [resumeNotice, setResumeNotice] = useState(false);
  const hasResume = Boolean(PROFILE.links.resume);

  return (
    <section className="space-y-10">
      <PageMeta
        title="Home"
        description="Kartikey Saxena — Java Backend Developer portfolio and interactive workspace."
      />
      {/* Workspace Eyebrow */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs tracking-[0.08em] text-[#80cbc4]">
          <span className="text-[#00e676]">[01]</span> /home &middot; interactive session
        </p>
        <p className="font-mono text-[11px] text-[#788b80]">
          tip: type <span className="text-[#84948a]">help</span> or press a quick command
        </p>
      </div>

      {/* Central Interactive Terminal */}
      <InteractiveTerminal />

      {/* Introduction & Actions Below Terminal */}
      <div className="grid gap-8 rounded-xl border border-[rgba(0,230,118,0.12)] bg-[#0d1210]/70 p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs tracking-[0.06em] text-[#00e676]">
              {PROFILE.role}
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#e8f0eb] sm:text-4xl">
              {PROFILE.name}
            </h1>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-[#84948a] sm:text-base">
            {PROFILE.intro}
          </p>

          <div className="flex flex-wrap gap-2 pt-1" aria-label="Primary technology stack">
            {PROFILE.primaryStack.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </div>
        </div>

        {/* CTAs & Social Links */}
        <div className="flex flex-col gap-3 lg:items-end">
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <GlowButton to="/projects" variant="primary">
              <span>Explore Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </GlowButton>

            {hasResume ? (
              <GlowButton
                href={PROFILE.links.resume}
                download
                variant="secondary"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </GlowButton>
            ) : (
              <GlowButton
                onClick={() => setResumeNotice((prev) => !prev)}
                variant="secondary"
                aria-expanded={resumeNotice}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </GlowButton>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 lg:justify-end">
            <GlowButton
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="px-3.5"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 text-[#788b80]" aria-hidden="true" />
            </GlowButton>

            <GlowButton
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="px-3.5"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 text-[#788b80]" aria-hidden="true" />
            </GlowButton>
          </div>

          {resumeNotice && !hasResume && (
            <p
              role="status"
              className="font-mono text-[11px] text-[#80cbc4] lg:text-right"
            >
              Resume PDF is not attached yet. Please check back soon or reach out via Contact.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
