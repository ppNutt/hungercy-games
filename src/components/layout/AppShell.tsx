import type { ReactNode } from 'react'

const walkthroughUrl = `${import.meta.env.BASE_URL}walkthrough/page1/`

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <span className="font-semibold tracking-tight">Hackathon Starter</span>
          <a
            href={walkthroughUrl}
            className="text-sm font-medium underline underline-offset-4 hover:text-primary"
          >
            Walkthrough
          </a>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
      <footer className="border-t">
        <div className="mx-auto max-w-5xl px-4 py-3 text-sm text-muted-foreground">
          Static site · no login required ·{' '}
          <a href={walkthroughUrl} className="underline underline-offset-4">
            open walkthrough
          </a>
        </div>
      </footer>
    </div>
  )
}
