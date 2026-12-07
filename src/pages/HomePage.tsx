import { motion } from 'framer-motion'
import { CheckCircle2, Info, Rocket } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { sampleItems } from '@/data/sample'

export function HomePage() {
  const [progress, setProgress] = useState(40)
  const [note, setNote] = useLocalStorage('starter-note', '')

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <section className="space-y-2">
        <Badge variant="secondary">
          <CheckCircle2 data-testid="env-ok" /> Environment check
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Development environment is working
        </h1>
        <p className="text-muted-foreground">
          Neutral placeholder homepage. React, Vite, TypeScript, Tailwind CSS,
          shadcn/ui, Lucide and Framer Motion are all wired up. Replace this
          page during the competition.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buttons, dialog &amp; toast</CardTitle>
            <CardDescription>Interactive component smoke check</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Button onClick={() => toast.success('Toast notifications work')}>
              <Rocket /> Show toast
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog works</DialogTitle>
                  <DialogDescription>
                    Modal dialogs render correctly.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Tooltip demo">
                  <Info />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Tooltips work</TooltipContent>
            </Tooltip>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inputs &amp; LocalStorage</CardTitle>
            <CardDescription>
              This note persists across page reloads
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="note">Persistent note</Label>
              <Input
                id="note"
                value={note}
                placeholder="Type something, then reload"
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
            <Select defaultValue="1">
              <SelectTrigger className="w-full" aria-label="Sample select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sampleItems.map((item) => (
                  <SelectItem key={item.id} value={String(item.id)}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
            <CardDescription>Tab navigation smoke check</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="one">
              <TabsList>
                <TabsTrigger value="one">Tab one</TabsTrigger>
                <TabsTrigger value="two">Tab two</TabsTrigger>
              </TabsList>
              <TabsContent value="one" className="text-sm text-muted-foreground">
                First tab content.
              </TabsContent>
              <TabsContent value="two" className="text-sm text-muted-foreground">
                Second tab content.
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progress &amp; loading</CardTitle>
            <CardDescription>Progress bar and spinner</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={progress} aria-label="Sample progress" />
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setProgress((p) => (p >= 100 ? 0 : p + 20))}
              >
                Advance progress
              </Button>
              <Spinner data-testid="spinner" />
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
