import { AppShell } from '@/components/layout/AppShell'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { HomePage } from '@/pages/HomePage'

function App() {
  return (
    <TooltipProvider>
      <AppShell>
        <HomePage />
      </AppShell>
      <Toaster position="top-center" />
    </TooltipProvider>
  )
}

export default App
