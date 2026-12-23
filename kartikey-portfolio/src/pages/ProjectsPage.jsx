import { useState } from 'react';
import ProjectCard from '../components/projects/ProjectCard';
import PageMeta from '../components/ui/PageMeta';
import SectionHeader from '../components/ui/SectionHeader';
import { PROJECTS } from '../data/projects';

const CATEGORIES = ['All', ...new Set(PROJECTS.map((project) => project.category))];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section className="space-y-10">
      <PageMeta
        title="Projects"
        description="Software engineering projects by Kartikey Saxena: E-Commerce Backend, DocBook, Blogify, Hostel Mess Complaint Register, and Caching Proxy CLI."
      />

      <SectionHeader
        code="03"
        path="/projects"
        title="Projects"
        description="Backend systems, web applications, and CLI tools built around practical engineering workflows."
      />

      {/* Category Filter */}
      <div
        className="flex flex-wrap items-center justify-between gap-4"
        role="region"
        aria-label="Project category filter"
      >
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isSelected}
                className={`min-h-[36px] rounded-md border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676] ${
                  isSelected
                    ? 'border-[rgba(0,230,118,0.45)] bg-[rgba(0,230,118,0.1)] text-[#00e676]'
                    : 'border-[rgba(0,230,118,0.14)] bg-[#0d1210] text-[#84948a] hover:border-[rgba(0,230,118,0.3)] hover:text-[#e8f0eb]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-[#788b80]">
          showing <span className="text-[#80cbc4]">{filteredProjects.length}</span> of{' '}
          {PROJECTS.length}
        </p>
      </div>

      {/* Responsive Project Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
