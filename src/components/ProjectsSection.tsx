import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, Maximize2, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFA] border-b border-zinc-200 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-blue-600 mb-2">
            03. Selected Engineering Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Applications engineered for real student workflows, combining structured database design, real-time APIs, and responsive frontends.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group bg-white border border-zinc-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-video w-full overflow-hidden bg-zinc-100 border-b border-zinc-200 relative">
                    {!hasFailed ? (
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-zinc-900 text-zinc-100">
                        <Layers className="w-8 h-8 text-blue-500 mb-2" aria-hidden="true" />
                        <p className="font-display text-lg font-bold">{project.title}</p>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-medium text-zinc-500 mb-2">
                      <span>{project.kicker}</span>
                      <span aria-hidden="true" className="mx-2 text-zinc-300">
                        ·
                      </span>
                      <span>{project.role}</span>
                    </p>

                    <h3 className="font-display text-2xl font-bold text-zinc-950 mb-3">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center px-2.5 py-1 rounded-md bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-800 whitespace-nowrap shrink-0"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 bg-zinc-50/70 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
                    <span>Architecture Overview</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1 py-1"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Architecture Overview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-zinc-200">
              <div>
                <p className="text-xs font-medium text-blue-600 mb-1">
                  {selectedProject.kicker}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-zinc-950"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close architecture overview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-zinc-500 mb-2">
                  Architecture &amp; Engineering Notes
                </h4>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  {selectedProject.architectureNote}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-zinc-500 mb-2.5">
                  Core Implementation Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-sm text-zinc-800 py-2 px-3.5 rounded-lg bg-zinc-50 border border-zinc-200/80"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-zinc-500 mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-xs font-medium text-zinc-900"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-950 cursor-pointer"
              >
                Close
              </button>

              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
