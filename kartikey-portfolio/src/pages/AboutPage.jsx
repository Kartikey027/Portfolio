import { ArrowRight, BookOpen, Cpu, GraduationCap, Terminal } from 'lucide-react';
import GlowButton from '../components/ui/GlowButton';
import PageMeta from '../components/ui/PageMeta';
import SectionHeader from '../components/ui/SectionHeader';
import StatusIndicator from '../components/ui/StatusIndicator';
import SurfaceCard from '../components/ui/SurfaceCard';
import TechBadge from '../components/ui/TechBadge';
import { PROFILE } from '../data/profile';

export default function AboutPage() {
  return (
    <section className="space-y-10">
      <PageMeta
        title="About"
        description="Developer profile, education, technical interests, and backend engineering focus of Kartikey Saxena."
      />

      <SectionHeader
        code="02"
        path="/about"
        title="About"
        description="Developer profile, technical interests, and engineering specifications."
      />

      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        {/* Left Column: Intro, Education, Technical Interests */}
        <div className="space-y-6">
          {/* Introduction */}
          <SurfaceCard className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#00e676]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>01 // INTRODUCTION</span>
            </div>
            <p className="text-sm leading-relaxed text-[#e8f0eb] sm:text-base">
              {PROFILE.aboutSummary}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <GlowButton to="/projects" variant="primary">
                <span>View Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </GlowButton>
              <GlowButton to="/contact" variant="secondary">
                <span>Contact</span>
              </GlowButton>
            </div>
          </SurfaceCard>

          {/* Education */}
          <SurfaceCard className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#00e676]">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>02 // EDUCATION</span>
            </div>

            <div className="space-y-4">
              {PROFILE.education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-lg border border-[rgba(0,230,118,0.12)] bg-[#080b0a]/80 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h2 className="font-display text-base font-semibold text-[#e8f0eb]">
                        {edu.degree}
                      </h2>
                      <p className="text-sm text-[#80cbc4]">{edu.institution}</p>
                    </div>
                    <span className="rounded border border-[rgba(0,230,118,0.16)] bg-[#0d1210] px-2.5 py-1 font-mono text-[11px] text-[#84948a]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#84948a]">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          {/* Technical Interests */}
          <SurfaceCard className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#00e676]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>03 // TECHNICAL INTERESTS</span>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2">
              {PROFILE.technicalInterests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-start gap-2.5 rounded-lg border border-[rgba(0,230,118,0.1)] bg-[#080b0a]/70 px-3.5 py-3 text-sm text-[#e8f0eb]"
                >
                  <span className="mt-0.5 font-mono text-xs text-[#00e676]" aria-hidden="true">
                    &gt;
                  </span>
                  <span className="leading-snug text-[#84948a]">{interest}</span>
                </li>
              ))}
            </ul>
          </SurfaceCard>
        </div>

        {/* Right Column: Structured Developer Profile Panel */}
        <aside aria-label="Structured Developer Profile">
          <SurfaceCard className="space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-[rgba(0,230,118,0.12)] pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#e8f0eb]">
                <BookOpen className="h-3.5 w-3.5 text-[#00e676]" aria-hidden="true" />
                <span>developer.profile</span>
              </div>
              <StatusIndicator label="ACTIVE" className="py-0.5" />
            </div>

            <dl className="divide-y divide-[rgba(0,230,118,0.08)]">
              {PROFILE.developerSpecs.map((spec) => (
                <div key={spec.key} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[11px] tracking-[0.04em] text-[#788b80]">
                    {spec.key}
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-[#e8f0eb] sm:text-[13px]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="space-y-3 border-t border-[rgba(0,230,118,0.12)] pt-4">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[#80cbc4]">
                PRIMARY_STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.primaryStack.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>
            </div>
          </SurfaceCard>
        </aside>
      </div>
    </section>
  );
}
