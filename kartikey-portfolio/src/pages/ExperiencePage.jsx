import { ArrowRight, Award, Briefcase, Calendar } from 'lucide-react';
import GlowButton from '../components/ui/GlowButton';
import PageMeta from '../components/ui/PageMeta';
import SectionHeader from '../components/ui/SectionHeader';
import SurfaceCard from '../components/ui/SurfaceCard';
import TechBadge from '../components/ui/TechBadge';
import { ACHIEVEMENTS, EXPERIENCE_ENTRIES } from '../data/experience';

export default function ExperiencePage() {
  return (
    <section className="space-y-10">
      <PageMeta
        title="Experience"
        description="Verified professional experience and achievements timeline for Kartikey Saxena."
      />

      <SectionHeader
        code="04"
        path="/experience"
        title="Experience"
        description="Professional experience and achievements timeline. Only verified roles and dates are listed."
      />

      {/* Experience Timeline */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#00e676]">
          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
          <span>01 // PROFESSIONAL TIMELINE</span>
        </div>

        {EXPERIENCE_ENTRIES.length > 0 ? (
          <div className="relative space-y-6 border-l border-[rgba(0,230,118,0.22)] pl-6 sm:pl-8">
            {EXPERIENCE_ENTRIES.map((entry) => (
              <div key={entry.id} className="relative">
                <span
                  className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border border-[#00e676] bg-[#080b0a] sm:-left-[37px]"
                  aria-hidden="true"
                />
                <SurfaceCard className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-[#e8f0eb]">
                        {entry.role}
                      </h2>
                      <p className="text-sm text-[#80cbc4]">{entry.organization}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded border border-[rgba(0,230,118,0.16)] bg-[#080b0a] px-2.5 py-1 font-mono text-[11px] text-[#84948a]">
                      <Calendar className="h-3 w-3 text-[#00e676]" aria-hidden="true" />
                      <span>{entry.period}</span>
                    </span>
                  </div>

                  {entry.summary && (
                    <p className="text-sm leading-relaxed text-[#84948a]">
                      {entry.summary}
                    </p>
                  )}

                  {entry.highlights?.length > 0 && (
                    <ul className="space-y-2">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[#84948a]"
                        >
                          <span className="mt-0.5 font-mono text-xs text-[#00e676]">
                            &gt;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.stack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {entry.stack.map((tech) => (
                        <TechBadge key={tech} className="px-2 py-0.5 text-[10px]">
                          {tech}
                        </TechBadge>
                      ))}
                    </div>
                  )}
                </SurfaceCard>
              </div>
            ))}
          </div>
        ) : (
          <SurfaceCard className="space-y-4">
            <p className="font-mono text-xs text-[#80cbc4]">
              timeline_status: <span className="text-[#00e676]">VERIFIED_ONLY</span>
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-[#84948a]">
              Verified professional experience entries will appear here once
              added.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <GlowButton to="/projects" variant="primary">
                <span>Explore Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </GlowButton>
              <GlowButton to="/contact" variant="secondary">
                <span>Get in Touch</span>
              </GlowButton>
            </div>
          </SurfaceCard>
        )}
      </div>

      {/* Achievements */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#00e676]">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          <span>02 // ACHIEVEMENTS</span>
        </div>

        {ACHIEVEMENTS.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {ACHIEVEMENTS.map((achievement) => (
              <SurfaceCard key={achievement.id} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-semibold text-[#e8f0eb]">
                    {achievement.title}
                  </h2>
                  <span className="font-mono text-[11px] text-[#80cbc4]">
                    {achievement.date}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#84948a]">
                  {achievement.description}
                </p>
              </SurfaceCard>
            ))}
          </div>
        ) : (
          <SurfaceCard>
            <p className="font-mono text-xs text-[#84948a]">
              Verified achievements and milestones will appear here once added.
            </p>
          </SurfaceCard>
        )}
      </div>
    </section>
  );
}
