import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-zinc-200 py-8 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500">
        <p>
          &copy; <span className="tabular-nums">{currentYear}</span> {PROFILE.name}. Built in Bengaluru, India.
        </p>

        <div className="flex items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-zinc-950 transition-colors whitespace-nowrap"
          >
            Email
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
