import { Link } from 'react-router-dom'
import useDocumentMeta from '../hooks/useDocumentMeta'

export function NotFound() {
  useDocumentMeta({
    title: '404 — Signal Lost | TRB VOL.03',
    description: 'The requested route does not exist in TRB VOL.03.',
  })
  return (
    <main className="editorial-container py-16 md:py-24 flex-1 flex items-center">
      <div className="border border-[var(--border-strong)] bg-carbon p-8 max-w-xl w-full">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-crimson mb-3">
          404 // ROUTE NOT FOUND
        </p>
        <h1 className="font-display text-5xl uppercase tracking-tight text-ivory mb-4">
          Signal Lost
        </h1>
        <p className="text-sm text-chrome mb-8">
          The requested path does not exist in TRB VOL.03.
        </p>
        <Link
          to="/"
          className="inline-block border border-[var(--border-strong)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ivory hover:border-crimson hover:text-crimson transition-colors"
        >
          Return to Index
        </Link>
      </div>
    </main>
  )
}

export default NotFound
