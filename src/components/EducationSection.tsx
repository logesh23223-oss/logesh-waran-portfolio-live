import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFA] border-b border-zinc-200 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-blue-600 mb-2">
            01. Academic Background &amp; Recognition
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
            Education &amp; Achievements
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Grounded in computer science fundamentals, artificial intelligence coursework, and applied hackathon prototyping.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Primary Degree Card */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 transition-transform duration-150 hover:-translate-y-0.5">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-zinc-500 mb-1.5">
                  Undergraduate Degree
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 leading-snug text-balance">
                  {EDUCATION.degree}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-zinc-900" aria-hidden="true" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-700 pb-6 border-b border-zinc-200">
              <span className="font-semibold text-zinc-950">{EDUCATION.institution}</span>
              <span aria-hidden="true" className="text-zinc-300">
                ·
              </span>
              <span className="font-mono tabular-nums text-xs sm:text-sm text-zinc-600">
                Expected Graduation: {EDUCATION.expectedGraduation}
              </span>
              <span aria-hidden="true" className="text-zinc-300">
                ·
              </span>
              <span className="font-mono tabular-nums text-xs sm:text-sm text-zinc-600">
                SRN: {EDUCATION.srn}
              </span>
            </div>

            <div className="pt-6">
              <p className="text-xs font-medium text-zinc-500 mb-3">
                Core Academic Focus
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EDUCATION.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="py-2.5 px-3.5 rounded-lg bg-zinc-50 border border-zinc-200/80 text-sm font-medium text-zinc-800"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 transition-transform duration-150 hover:-translate-y-0.5">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-zinc-500 mb-1.5">
                  Continuous Learning
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-950">
                  Certifications &amp; Learning
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-zinc-900" aria-hidden="true" />
              </div>
            </div>

            <ul className="divide-y divide-zinc-200">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium text-blue-600 mb-0.5">
                    {cert.provider}
                  </p>
                  <p className="text-sm font-semibold text-zinc-950">
                    {cert.title}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
                    {cert.focus}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Key Achievements Row */}
        <div className="mt-6 lg:mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                  <Award className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                  <span>{item.context}</span>
                  <span aria-hidden="true" className="text-zinc-300">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-zinc-900 font-semibold">
                    {item.metric}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-950 mb-2">
                {item.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
