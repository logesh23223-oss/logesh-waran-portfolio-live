import { useState } from 'react';
import { ArrowDownRight, FileText, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="intro" className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-zinc-200 bg-white no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-zinc-500 tracking-tight mb-4">
              <span>REVA University, Bengaluru</span>
              <span aria-hidden="true" className="mx-2 text-zinc-300">
                ·
              </span>
              <span>B.Tech CSE (AI &amp; ML)</span>
              <span aria-hidden="true" className="mx-2 text-zinc-300">
                ·
              </span>
              <span className="font-mono tabular-nums">Class of 2029</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-950 leading-[1.08] text-balance mb-4">
              {PROFILE.name}
            </h1>

            <p className="text-base sm:text-lg font-semibold text-blue-600 mb-5">
              {PROFILE.role}
            </p>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mb-8">
              {PROFILE.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('resume')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 text-sm font-semibold text-zinc-900 bg-white border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <FileText className="w-4 h-4 text-zinc-600" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full min-h-[280px] sm:min-h-[340px] lg:h-full rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-950 relative">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Software engineering desk with laptop running backend code and architecture notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col justify-between p-8 bg-zinc-950 text-zinc-100">
                  <Terminal className="w-8 h-8 text-blue-500" aria-hidden="true" />
                  <div>
                    <p className="font-display text-2xl font-bold text-white mb-2">
                      Systems, AI &amp; Databases
                    </p>
                    <p className="text-sm text-zinc-400">
                      FastAPI · PostgreSQL · React · Flutter
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">University</p>
            <p className="font-display text-base sm:text-lg font-semibold text-zinc-950">
              REVA University
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Bengaluru, India</p>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Academic Record</p>
            <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-zinc-950">
              SRN R25EA117
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Expected Graduation 2029</p>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">National Hackathon</p>
            <p className="font-display text-base sm:text-lg font-semibold text-zinc-950">
              SIH 2026 Participant
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Offline Multimodal AI</p>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">NPTEL Coursework</p>
            <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-zinc-950">
              94% Assignment Score
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Academic Excellence</p>
          </div>
        </div>
      </div>
    </section>
  );
}
