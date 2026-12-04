import { Printer } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export default function ResumeSection() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 no-print">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 mb-2">
              04. Curriculum Vitae
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Resume
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Structured overview of academic credentials, technical competencies, project engineering, and distinctions.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 self-start sm:self-auto"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Download / Print Resume</span>
          </button>
        </div>

        {/* Printable Document Container */}
        <article className="print-only-container bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 sm:p-10 lg:p-12">
          {/* Resume Header */}
          <header className="pb-6 border-b border-zinc-300 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                {PROFILE.name}
              </h3>
              <p className="text-sm sm:text-base font-medium text-blue-600 mt-1">
                {PROFILE.role}
              </p>
            </div>
            <div className="text-xs sm:text-sm text-zinc-600 space-y-1 sm:text-right">
              <p>{PROFILE.location}</p>
              <p>
                <a href={`mailto:${PROFILE.email}`} className="hover:text-zinc-950 underline-offset-2 hover:underline">
                  {PROFILE.email}
                </a>
              </p>
              <p className="font-mono text-xs text-zinc-500">
                github.com/logesh23223-oss
              </p>
            </div>
          </header>

          <div className="divide-y divide-zinc-200">
            {/* Profile Summary */}
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  Profile Summary
                </h4>
              </div>
              <div className="md:col-span-9">
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {PROFILE.tagline}
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  Education
                </h4>
              </div>
              <div className="md:col-span-9">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <p className="text-sm font-semibold text-zinc-950">
                    {EDUCATION.degree}
                  </p>
                  <span className="font-mono tabular-nums text-xs text-zinc-600 shrink-0">
                    Expected {EDUCATION.expectedGraduation}
                  </span>
                </div>
                <p className="text-sm text-zinc-600 mt-1">
                  <span>{EDUCATION.institution}</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-300">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-xs">SRN: {EDUCATION.srn}</span>
                </p>
              </div>
            </div>

            {/* Technical Expertise */}
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  Technical Expertise
                </h4>
              </div>
              <div className="md:col-span-9 space-y-2.5">
                {SKILL_CATEGORIES.map((category) => (
                  <div key={category.id} className="text-sm">
                    <span className="font-semibold text-zinc-950">{category.label}: </span>
                    <span className="text-zinc-700">{category.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Experience */}
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  Project Experience
                </h4>
              </div>
              <div className="md:col-span-9 space-y-5">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <p className="text-sm font-semibold text-zinc-950">
                        {project.title}
                        <span className="font-normal text-zinc-500"> — {project.role}</span>
                      </p>
                      <span className="text-xs text-zinc-500">
                        {project.techStack.join(' · ')}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-700 leading-relaxed mt-1.5">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  Certifications
                </h4>
              </div>
              <div className="md:col-span-9">
                <ul className="space-y-1.5 text-sm text-zinc-700">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.title}>
                      <span className="font-semibold text-zinc-950">{cert.title}</span>
                      <span className="text-zinc-600"> — {cert.focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key Achievements */}
            <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  Key Achievements
                </h4>
              </div>
              <div className="md:col-span-9 space-y-3">
                {ACHIEVEMENTS.map((achievement) => (
                  <div key={achievement.title} className="text-sm">
                    <p className="font-semibold text-zinc-950">
                      {achievement.title}{' '}
                      <span className="font-mono tabular-nums text-xs font-medium text-blue-600">
                        ({achievement.metric})
                      </span>
                    </p>
                    <p className="text-zinc-700 leading-relaxed mt-0.5">
                      {achievement.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
