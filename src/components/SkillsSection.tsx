import { useState } from 'react';
import { Code2, Database, Layers, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  'web-app': Layers,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-zinc-200 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 mb-2">
              02. Engineering Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Practical experience spanning backend APIs, relational data modeling, and responsive web and mobile interfaces.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                selectedCategory === 'all'
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              All Stack
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  selectedCategory === category.id
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {category.label.replace(' Technologies', '').replace(' Development', '')}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <div
                key={category.id}
                className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 transition-transform duration-150 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3 className="font-display text-lg font-bold text-zinc-950">
                      {category.label}
                    </h3>
                    <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="text-sm text-zinc-600 mb-5 leading-relaxed">
                    {category.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1.5 rounded-md bg-white border border-zinc-200 text-xs sm:text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 hover:border-blue-600/50 hover:text-blue-700 transition-colors duration-150"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
