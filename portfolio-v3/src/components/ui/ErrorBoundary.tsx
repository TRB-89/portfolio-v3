import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application boundary caught an error:', error, errorInfo)
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-obsidian text-ivory flex items-center">
          <div className="editorial-container py-16">
            <div className="border border-[var(--border-strong)] bg-carbon p-8 max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson mb-3">
                SYSTEM // FAULT
              </p>
              <h1 className="font-display text-4xl uppercase tracking-tight text-ivory mb-4">
                Runtime Exception
              </h1>
              <p className="text-sm text-chrome mb-6">{this.state.message}</p>
              <a
                href="/"
                className="inline-block border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-widest text-ivory hover:border-crimson hover:text-crimson transition-colors"
              >
                Return to Index
              </a>
            </div>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
