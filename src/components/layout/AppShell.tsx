import type { ReactNode } from 'react'

const walkthroughUrl = `${import.meta.env.BASE_URL}walkthrough/page1/`

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <span className="font-serif text-lg font-semibold tracking-tight">
            The Voter&apos;s Receipt
          </span>
          <a
            href={walkthroughUrl}
            className="text-sm font-medium underline underline-offset-4 hover:text-primary"
          >
            Walkthrough
          </a>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-3 text-sm text-muted-foreground sm:px-6 lg:px-8">
          A static, source-linked civic snapshot ·{' '}
          <a href={walkthroughUrl} className="underline underline-offset-4">
            open walkthrough
          </a>
        </div>
      </footer>
    </div>
  )
}
