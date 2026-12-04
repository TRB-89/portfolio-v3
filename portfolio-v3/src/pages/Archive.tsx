import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/motion/ScrollReveal'
import { PROJECTS } from '../data/projects'
import useDocumentMeta from '../hooks/useDocumentMeta'

const ALL_CATEGORY = 'ALL'

export function Archive() {
  useDocumentMeta({
    title: 'The Index — Selected Systems | TRB VOL.03',
    description:
      'Complete index of 7 engineering systems by Tarun R: VORTEX, PXT, PARALLAX, AURA, CPI//X, ONE PLANET, and MEDREMIND.',
  })
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY)

  const categories = useMemo(() => {
    const uniqueDomains = Array.from(new Set(PROJECTS.map((project) => project.domain)))
    return [ALL_CATEGORY, ...uniqueDomains]
  }, [])

  const filteredProjects = useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) return PROJECTS
    return PROJECTS.filter((project) => project.domain === selectedCategory)
  }, [selectedCategory])

  return (
    <main className="flex-1 bg-obsidian text-ivory">
      <header className="editorial-container pt-10 pb-8 md:pt-16 md:pb-12 border-b border-[var(--border-hairline)]">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-crimson">
            ARCHIVE // {PROJECTS.length.toString().padStart(2, '0')} SYSTEMS
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-chrome">
            SHOWING {filteredProjects.length.toString().padStart(2, '0')}
          </p>
        </div>

        <ScrollReveal>
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-[0.9] text-ivory">
            THE INDEX
          </h1>
        </ScrollReveal>
      </header>

      {/* Accessible Category Filters */}
      <section
        aria-label="Filter projects by category"
        className="editorial-container py-5 border-b border-[var(--border-hairline)]"
      >
        <div role="group" aria-label="Project categories" className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isSelected = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={[
                  'px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] border transition-colors cursor-pointer',
                  isSelected
                    ? 'border-crimson bg-crimson text-ivory'
                    : 'border-[var(--border-hairline)] bg-obsidian text-chrome hover:border-ivory hover:text-ivory',
                ].join(' ')}
              >
                {category}
              </button>
            )
          })}
        </div>
      </section>

      {/* Typography-driven project list */}
      <section aria-label="Project list" className="editorial-container py-6 md:py-10">
        <ul className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
          {filteredProjects.map((project) => (
            <li key={project.id}>
              <Link
                to={`/project/${project.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 items-baseline gap-3 py-6 md:py-8 hover:bg-carbon/60 transition-colors px-2 -mx-2"
              >
                <span className="font-mono text-xs text-crimson md:col-span-1">
                  {project.index}
                </span>

                <span className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-none text-ivory group-hover:text-crimson group-hover:translate-x-1.5 transition-all md:col-span-5">
                  {project.title}
                </span>

                <span className="font-mono text-xs uppercase tracking-[0.18em] text-chrome md:col-span-4">
                  {project.domain}
                </span>

                <span className="font-mono text-xs uppercase tracking-[0.18em] text-chrome group-hover:text-ivory transition-colors md:col-span-2 md:text-right">
                  {project.caseStudy?.status ?? 'CASE STUDY →'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default Archive
