import { useState } from 'react'
import Magnetic from '../components/motion/MagneticButton'
import ScrollReveal from '../components/motion/ScrollReveal'
import { PROFILE } from '../data/profile'
import useDocumentMeta from '../hooks/useDocumentMeta'

export function Contact() {
  useDocumentMeta({
    title: 'Contact — Tarun R | TRB VOL.03',
    description:
      'Direct engineering contact for Tarun R (TRB VOL.03) via email and GitHub.',
  })
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    if (!PROFILE.email) return
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="flex-1 bg-crimson text-ivory flex flex-col justify-between">
      <div className="editorial-container py-14 md:py-24 flex-1 flex flex-col justify-between gap-14">
        <ScrollReveal>
          <header>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-ivory/80 mb-4">
              CONTACT // CHANNELS
            </p>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tight leading-[0.88] text-ivory max-w-5xl">
              LET&apos;S BUILD SOMETHING DIFFERENT.
            </h1>
          </header>
        </ScrollReveal>

        <section
          aria-label="Direct links"
          className="border-t border-ivory/30 pt-8 md:pt-10"
        >
          <div className="swiss-grid items-start">
            <div className="col-span-4 md:col-span-3 lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ivory/85">
                {PROFILE.name} — {PROFILE.location}
              </p>
            </div>

            <div className="col-span-4 md:col-span-5 lg:col-span-8 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-4">
                <Magnetic>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 border border-ivory bg-obsidian px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ivory hover:bg-ivory hover:text-obsidian transition-colors focus-visible:outline-2 focus-visible:outline-ivory"
                  >
                    <span>GITHUB // {PROFILE.githubHandle}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>

                {PROFILE.resumeUrl ? (
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 border border-ivory px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ivory hover:bg-ivory hover:text-obsidian transition-colors focus-visible:outline-2 focus-visible:outline-ivory"
                  >
                    <span>RESUME</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm tracking-[0.08em] text-ivory underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ivory"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="border border-ivory px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ivory hover:bg-ivory hover:text-obsidian transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ivory"
                >
                  {copied ? 'COPIED' : 'COPY EMAIL'}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Contact
