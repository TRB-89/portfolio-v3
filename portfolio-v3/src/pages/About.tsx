import { useState } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/motion/ScrollReveal'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'
import useDocumentMeta from '../hooks/useDocumentMeta'

function PortraitSlot() {
  const [imgSrc, setImgSrc] = useState(PROFILE.portraitSlot.src)
  const [failedAll, setFailedAll] = useState(false)

  const handleError = () => {
    if (imgSrc !== PROFILE.portraitSlot.fallbackSrc && PROFILE.portraitSlot.fallbackSrc) {
      setImgSrc(PROFILE.portraitSlot.fallbackSrc)
    } else {
      setFailedAll(true)
    }
  }

  return (
    <div className="w-full aspect-[3/4] border border-[var(--border-hairline)] bg-[#050505] overflow-hidden">
      {!failedAll ? (
        <picture className="block h-full w-full">
          {PROFILE.portraitSlot.webpSrc && imgSrc !== PROFILE.portraitSlot.fallbackSrc ? (
            <source srcSet={PROFILE.portraitSlot.webpSrc} type="image/webp" />
          ) : null}
          <img
            src={imgSrc}
            alt={PROFILE.portraitAlt}
            style={{ objectPosition: PROFILE.portraitSlot.objectPosition }}
            onError={handleError}
            className="h-full w-full object-cover block"
          />
        </picture>
      ) : (
        <div
          role="img"
          aria-label={`${PROFILE.portraitAlt} — fallback frame`}
          className="h-full w-full flex flex-col justify-between p-6 bg-[#050505]"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-chrome">
            <span>PORTRAIT // SLOT</span>
            <span className="text-crimson">TRB</span>
          </div>
          <div className="border-t border-[var(--border-hairline)] pt-4">
            <p className="font-display text-4xl uppercase tracking-tight text-ivory/80">
              {PROFILE.name}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome mt-1">
              {PROFILE.location}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export function About() {
  useDocumentMeta({
    title: 'About — Tarun R. | TRB VOL.03',
    description:
      'Tarun R. — Computer Science and Business Systems student at Rajalakshmi Institute of Technology, Chennai, building intelligent systems across AI, cybersecurity, HPC, and fintech.',
  })

  return (
    <main className="flex-1 bg-obsidian text-ivory">
      {/* Header */}
      <header className="editorial-container pt-10 pb-10 md:pt-16 md:pb-14 border-b border-[var(--border-hairline)]">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-crimson mb-4">
            PROFILE // {PROFILE.name.toUpperCase()}
          </p>
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-[0.9] text-ivory max-w-4xl">
            BEHIND THE SYSTEMS.
          </h1>
        </ScrollReveal>
      </header>

      {/* Identity & Portrait */}
      <section className="editorial-container py-12 md:py-16 border-b border-[var(--border-hairline)]">
        <div className="swiss-grid items-start">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <PortraitSlot />
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-8 lg:pl-8 space-y-8">
            <p className="text-lg md:text-xl leading-relaxed text-ivory max-w-2xl border-l border-crimson pl-5">
              {PROFILE.bio}
            </p>

            <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.2em] text-chrome">
                  Engineer
                </dt>
                <dd className="sm:col-span-8 text-base text-ivory">{PROFILE.name}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.2em] text-chrome">
                  Location
                </dt>
                <dd className="sm:col-span-8 text-base text-ivory">{PROFILE.location}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.2em] text-chrome">
                  Interests
                </dt>
                <dd className="sm:col-span-8 text-base text-ivory">
                  {PROFILE.interests.join(' · ')}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.2em] text-chrome">
                  Channels
                </dt>
                <dd className="sm:col-span-8 flex flex-wrap items-center gap-4 text-sm font-mono">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-ivory underline underline-offset-4 hover:text-crimson transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-chrome hover:text-ivory transition-colors"
                  >
                    GitHub ({PROFILE.githubHandle}) ↗
                  </a>
                </dd>
              </div>
            </dl>

            {PROFILE.resumeUrl ? (
              <div>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block border border-[var(--border-strong)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-ivory hover:border-crimson hover:text-crimson transition-colors"
                >
                  Download Resume
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="editorial-container py-12 md:py-16 border-b border-[var(--border-hairline)]">
        <div className="swiss-grid">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-chrome">
              <span className="text-crimson">01</span> // TECHNICAL EXPERTISE
            </h2>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-8">
            <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {PROFILE.expertiseDomains.map((item) => (
                <li key={item.index} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-1 font-mono text-xs text-crimson">
                    {item.index}
                  </span>
                  <span className="sm:col-span-5 font-display text-2xl uppercase tracking-wide text-ivory">
                    {item.domain}
                  </span>
                  <span className="sm:col-span-6 text-sm text-chrome leading-relaxed">
                    {item.focus}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="editorial-container py-12 md:py-16 border-b border-[var(--border-hairline)]">
        <div className="swiss-grid">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-chrome">
              <span className="text-crimson">02</span> // EDUCATION
            </h2>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-8">
            <div className="border-l border-crimson pl-5">
              <p className="font-display text-3xl uppercase tracking-tight text-ivory">
                {PROFILE.education.degree}
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-chrome mt-2">
                {PROFILE.education.institution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="editorial-container py-12 md:py-16">
        <div className="swiss-grid">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-chrome">
              <span className="text-crimson">03</span> // SELECTED PROJECTS
            </h2>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-8">
            <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/project/${project.slug}`}
                    className="group py-4 flex items-baseline justify-between gap-4 hover:bg-carbon/60 px-2 -mx-2 transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-crimson">{project.index}</span>
                      <span className="font-display text-2xl uppercase tracking-wide text-ivory group-hover:text-crimson transition-colors">
                        {project.title}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-chrome">
                      {project.domain}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Verified Achievements (rendered only when populated) */}
      {PROFILE.achievements.length > 0 ? (
        <section className="editorial-container py-12 md:py-16 border-t border-[var(--border-hairline)]">
          <div className="swiss-grid">
            <div className="col-span-4 md:col-span-3 lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-chrome">
                <span className="text-crimson">04</span> // ACHIEVEMENTS
              </h2>
            </div>
            <div className="col-span-4 md:col-span-5 lg:col-span-8">
              <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {PROFILE.achievements.map((achievement) => (
                  <li key={achievement} className="py-4 text-base text-ivory">
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  )
}

export default About
