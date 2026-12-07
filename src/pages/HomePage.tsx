import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  CircleHelp,
  FileText,
  LockKeyhole,
  Plus,
  RotateCcw,
  Trophy,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState, type DragEvent } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { partyProfiles } from '@/data/sample'
import type {
  OutcomeStatus,
  PromiseTopic,
} from '@/types'

type MatchPhase = 'ready' | 'faceoff' | 'results'

const topicLabels: Record<PromiseTopic, string> = {
  education: 'Education',
  housing: 'Housing',
  health: 'Health',
  defence: 'Defence',
  climate: 'Climate',
  agriculture: 'Agriculture',
  environment: 'Environment',
  security: 'Public safety',
  governance: 'Parliament',
}

const statusCopy: Record<OutcomeStatus, { label: string; className: string }> = {
  completed: {
    label: 'Completed',
    className: 'border-emerald-800/20 bg-emerald-800/10 text-emerald-950',
  },
  underway: {
    label: 'Underway',
    className: 'border-amber-800/20 bg-amber-800/10 text-amber-950',
  },
  proposed: {
    label: 'Proposed',
    className: 'border-stone-400 bg-stone-100 text-stone-700',
  },
  'not-proceeding': {
    label: 'Not proceeding',
    className: 'border-rose-900/20 bg-rose-900/5 text-rose-900',
  },
}

const allRecords = partyProfiles.flatMap((party) =>
  party.outcomes.map((outcome) => ({ party, outcome })),
)

const deliveryBonus = (status: OutcomeStatus) => {
  if (status === 'completed') return 1
  if (status === 'underway') return 0.5
  return 0
}

const formatScore = (score: number) =>
  Number.isInteger(score) ? String(score) : score.toFixed(1)

const avatarPositions = [
  { left: '12%', top: '18%' },
  { left: '50%', top: '8%' },
  { left: '88%', top: '18%' },
  { left: '23%', top: '78%' },
  { left: '77%', top: '78%' },
]

export function HomePage() {
  const [selectedRecordIds, setSelectedRecordIds] = useState<string[]>([])
  const [phase, setPhase] = useState<MatchPhase>('ready')
  const [isChestHovered, setIsChestHovered] = useState(false)

  useEffect(() => {
    if (phase !== 'faceoff') return

    const timer = window.setTimeout(() => setPhase('results'), 2200)
    return () => window.clearTimeout(timer)
  }, [phase])

  const selectedRecords = useMemo(
    () => allRecords.filter(({ outcome }) => selectedRecordIds.includes(outcome.id)),
    [selectedRecordIds],
  )

  const selectedTopics = useMemo(
    () => [...new Set(selectedRecords.map(({ outcome }) => outcome.topic))],
    [selectedRecords],
  )

  const scores = useMemo(
    () =>
      partyProfiles
        .map((party) => {
          const matches = selectedTopics.flatMap((topic) => {
            const records = party.outcomes.filter(
              (outcome) => outcome.topic === topic,
            )
            if (records.length === 0) return []

            const bonus = Math.max(
              ...records.map((record) => deliveryBonus(record.status)),
            )
            return [{ topic, points: 1 + bonus }]
          })

          return {
            party,
            score: matches.reduce((total, match) => total + match.points, 0),
            matches,
          }
        })
        .sort((a, b) => b.score - a.score),
    [selectedTopics],
  )

  const topScore = scores[0]?.score ?? 0
  const winners = scores.filter(
    (result) => result.score === topScore && result.score > 0,
  )

  const toggleRecord = (recordId: string) => {
    if (phase === 'faceoff') return

    setPhase('ready')
    setSelectedRecordIds((current) =>
      current.includes(recordId)
        ? current.filter((id) => id !== recordId)
        : [...current, recordId],
    )
  }

  const addRecord = (recordId: string) => {
    if (phase === 'faceoff') return
    if (!allRecords.some(({ outcome }) => outcome.id === recordId)) return

    setPhase('ready')
    setSelectedRecordIds((current) =>
      current.includes(recordId) ? current : [...current, recordId],
    )
  }

  const removeRecord = (recordId: string) => {
    setPhase('ready')
    setSelectedRecordIds((current) =>
      current.filter((id) => id !== recordId),
    )
  }

  const handleDragOver = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
    setIsChestHovered(true)
  }

  const handleDragLeave = () => setIsChestHovered(false)

  const handleDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    setIsChestHovered(false)
    addRecord(event.dataTransfer.getData('text/plain'))
  }

  const reset = () => {
    setPhase('ready')
    setSelectedRecordIds([])
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-6xl space-y-10 pb-12"
    >
      <section className="border-b border-stone-300 pb-8 pt-2">
        <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-orange-900">
          <span className="h-px w-8 bg-orange-800" />
          Civic record · 48th Parliament
        </p>
        <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[0.98] tracking-tight text-stone-950 sm:text-6xl lg:text-7xl">
          Put your concerns
          <br />
          <span className="italic text-orange-900">in the chest.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
          Pick promises and public records that matter to you. The parties race
          to match those issues—then the evidence decides the podium.
        </p>
      </section>

      <section aria-labelledby="promise-title" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-900">
              Choose your concerns
            </p>
            <h2
              id="promise-title"
              className="mt-1 font-serif text-3xl font-medium tracking-tight text-stone-950"
            >
              Drag a card—or tap Add
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Ten source-linked records · duplicates count once per topic
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {allRecords.map(({ party, outcome }) => {
            const isSelected = selectedRecordIds.includes(outcome.id)
            const status = statusCopy[outcome.status]

            return (
              <article
                key={outcome.id}
                draggable={phase !== 'faceoff'}
                onDragStart={(event) => {
                  event.dataTransfer.setData('text/plain', outcome.id)
                  event.dataTransfer.effectAllowed = 'copy'
                }}
                className={`flex min-h-56 flex-col border bg-white p-4 transition-colors ${
                  isSelected
                    ? 'border-orange-900 ring-1 ring-orange-900'
                    : 'border-stone-300 hover:border-stone-500'
                } ${phase === 'faceoff' ? 'cursor-wait opacity-70' : 'cursor-grab active:cursor-grabbing'}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-stone-600">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: party.accent }}
                      aria-hidden="true"
                    />
                    {party.shortName}
                  </span>
                  <Badge
                    variant="outline"
                    className={`rounded-none text-xs ${status.className}`}
                  >
                    {status.label}
                  </Badge>
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-orange-900">
                  {topicLabels[outcome.topic]}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium leading-tight text-stone-950">
                  {outcome.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
                  {outcome.summary}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-200 pt-3">
                  <a
                    href={outcome.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-orange-900 underline decoration-orange-900/40 underline-offset-4 hover:decoration-orange-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    Source
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <Button
                    type="button"
                    size="sm"
                    variant={isSelected ? 'secondary' : 'outline'}
                    disabled={phase === 'faceoff'}
                    aria-label={`${isSelected ? 'Remove' : 'Add'} ${outcome.title} from ${party.shortName} ${isSelected ? 'from' : 'to'} the chest`}
                    onClick={() => toggleRecord(outcome.id)}
                  >
                    {isSelected ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <Plus aria-hidden="true" />
                    )}
                    {isSelected ? 'In chest' : 'Add'}
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section
        aria-labelledby="chest-title"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`mx-auto max-w-3xl border-2 border-dashed p-5 text-center transition-colors sm:p-8 ${
          isChestHovered
            ? 'border-orange-900 bg-orange-100'
            : 'border-stone-400 bg-[#f7f4ec]'
        }`}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-900">
          Your issue chest
        </p>
        <h2
          id="chest-title"
          className="mt-2 font-serif text-3xl font-medium text-stone-950"
        >
          Drop your picks here
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          {selectedRecords.length}{' '}
          {selectedRecords.length === 1 ? 'card' : 'cards'} ·{' '}
          {selectedTopics.length} distinct
          {selectedTopics.length === 1 ? ' concern' : ' concerns'}
        </p>

        <div
          className="mx-auto mt-6 flex min-h-20 max-w-2xl flex-wrap items-center justify-center gap-2"
          aria-live="polite"
          aria-label="Selected concern cards"
        >
          {selectedRecords.length === 0 ? (
            <p className="text-sm text-stone-500">
              Add at least one card to begin.
            </p>
          ) : (
            selectedRecords.map(({ party, outcome }) => (
              <span
                key={outcome.id}
                className="inline-flex items-center gap-2 border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800"
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: party.accent }}
                  aria-hidden="true"
                />
                {topicLabels[outcome.topic]}
                <button
                  type="button"
                  onClick={() => removeRecord(outcome.id)}
                  className="rounded-full p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-800"
                  aria-label={`Remove ${outcome.title} from chest`}
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </span>
            ))
          )}
        </div>

        <div aria-hidden="true" className="mx-auto mt-3 w-36">
          <div className="mx-auto h-4 w-32 border-2 border-b-0 border-amber-950 bg-amber-500" />
          <div className="relative grid h-16 place-items-center border-2 border-amber-950 bg-amber-700">
            <span className="absolute inset-y-0 left-5 w-1 border-x border-amber-950/60" />
            <span className="absolute inset-y-0 right-5 w-1 border-x border-amber-950/60" />
            <LockKeyhole className="size-6 text-amber-100" />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            type="button"
            size="lg"
            disabled={selectedRecords.length === 0 || phase === 'faceoff'}
            onClick={() => setPhase('faceoff')}
            className="min-w-44 bg-orange-900 text-white hover:bg-orange-950"
          >
            {phase === 'faceoff' ? 'The race is on…' : 'Start the match'}
          </Button>
          {selectedRecords.length > 0 && phase !== 'faceoff' && (
            <Button type="button" size="lg" variant="outline" onClick={reset}>
              <RotateCcw aria-hidden="true" />
              Clear chest
            </Button>
          )}
        </div>
      </section>

      {phase !== 'faceoff' && (
        <div
          role="region"
          aria-label="Quick drop zone for your issue chest"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`fixed inset-x-4 bottom-4 z-40 mx-auto hidden max-w-xl border-2 border-dashed p-3 text-center shadow-lg md:block ${
            isChestHovered
              ? 'border-orange-900 bg-orange-100'
              : 'border-stone-400 bg-[#f7f4ec]'
          }`}
        >
          <p className="text-sm font-bold text-stone-950">
            Drop into your issue chest
          </p>
          <p className="text-xs text-stone-600">
            {selectedRecords.length}{' '}
            {selectedRecords.length === 1 ? 'card' : 'cards'} ·{' '}
            {selectedTopics.length} distinct
            {selectedTopics.length === 1 ? ' concern' : ' concerns'}
          </p>
        </div>
      )}

      {phase !== 'ready' && (
        <section
          aria-labelledby="arena-title"
          className="overflow-hidden border border-stone-300 bg-stone-950 p-4 text-stone-50 sm:p-8"
        >
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
              The policy arena
            </p>
            <h2
              id="arena-title"
              className="mt-2 font-serif text-3xl font-medium sm:text-4xl"
            >
              {phase === 'faceoff' ? 'The concerns collide' : 'The dust settles'}
            </h2>
          </div>

          <div className="relative mx-auto mt-4 h-64 max-w-3xl overflow-hidden">
            {partyProfiles.map((party, index) => {
              const position = avatarPositions[index]

              return (
                <motion.div
                  key={party.id}
                  initial={false}
                  animate={
                    phase === 'faceoff'
                      ? { left: '50%', top: '50%', scale: 0.72 }
                      : { left: position.left, top: position.top, scale: 1 }
                  }
                  transition={{
                    duration: phase === 'faceoff' ? 1.25 : 0.35,
                    delay: phase === 'faceoff' ? index * 0.06 : 0,
                    ease: 'easeInOut',
                  }}
                  style={{
                    left: position.left,
                    top: position.top,
                    backgroundColor: party.accent,
                  }}
                  className="absolute z-10 grid size-14 place-items-center rounded-full border-2 border-white/80 font-bold text-white shadow-lg"
                  title={party.name}
                >
                  {party.shortName.slice(0, 2).toUpperCase()}
                </motion.div>
              )
            })}

            {phase === 'faceoff' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.25 }}
                animate={{ opacity: [0, 0.9, 0.72], scale: [0.25, 1.15, 1] }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-stone-300/70 blur-2xl"
                aria-hidden="true"
              />
            )}
            {phase === 'faceoff' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.25 }}
                className="absolute inset-x-0 bottom-2 z-30 text-center text-xs font-bold uppercase tracking-[0.2em] text-orange-200"
              >
                Five parties · your concerns · one evidence-based result
              </motion.p>
            )}
          </div>
        </section>
      )}

      {phase === 'results' && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          aria-labelledby="podium-title"
          aria-live="polite"
          className="space-y-5"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-300 pb-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-900">
                <Trophy className="size-4" aria-hidden="true" />
                The podium
              </p>
              <h2
                id="podium-title"
                className="mt-1 font-serif text-3xl font-medium tracking-tight text-stone-950 sm:text-4xl"
              >
                {winners.length > 1
                  ? `Joint best match: ${winners.map((winner) => winner.party.shortName).join(' & ')}`
                  : winners[0]
                    ? `${winners[0].party.shortName} is your best match`
                    : 'No records match these concerns yet'}
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Best fit in this source sample—not an endorsement or a
                definitive party rating.
              </p>
            </div>
            <Button type="button" variant="outline" onClick={reset}>
              <RotateCcw aria-hidden="true" />
              Try different concerns
            </Button>
          </div>

          <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {scores.map((result, index) => {
              const maxScore = selectedTopics.length * 2
              const barHeight = Math.max(
                40,
                Math.round((result.score / Math.max(maxScore, 1)) * 160),
              )
              const isWinner = result.score === topScore && topScore > 0

              return (
                <article
                  key={result.party.id}
                  className={`border p-4 ${
                    isWinner
                      ? 'border-orange-900 bg-orange-900 text-white'
                      : 'border-stone-300 bg-white text-stone-950'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif text-3xl ${
                        isWinner ? 'text-orange-200' : 'text-orange-900'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {isWinner && (
                      <Trophy
                        className="size-5 text-orange-200"
                        aria-label="Best match"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 font-semibold">{result.party.shortName}</h3>
                  <p
                    className={`mt-1 font-mono text-lg ${
                      isWinner ? 'text-orange-100' : 'text-stone-700'
                    }`}
                  >
                    {formatScore(result.score)} pts
                  </p>
                  <div
                    className={`mt-3 flex items-end ${
                      isWinner ? 'bg-white/15' : 'bg-stone-100'
                    }`}
                    style={{ height: 72 }}
                    aria-hidden="true"
                  >
                    <div
                      className="w-full bg-orange-500 transition-all"
                      style={{ height: `${Math.min(barHeight, 72)}px` }}
                    />
                  </div>
                  <ul className="mt-3 space-y-1 text-xs">
                    {result.matches.map((match) => (
                      <li
                        key={match.topic}
                        className={
                          isWinner ? 'text-orange-100' : 'text-stone-600'
                        }
                      >
                        {topicLabels[match.topic]} · {formatScore(match.points)}
                      </li>
                    ))}
                    {result.matches.length === 0 && (
                      <li
                        className={
                          isWinner ? 'text-orange-100' : 'text-stone-500'
                        }
                      >
                        No matching record
                      </li>
                    )}
                  </ul>
                </article>
              )
            })}
          </div>

          <p className="flex items-start gap-2 text-sm leading-relaxed text-stone-600">
            <CircleHelp className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              Scoring: each distinct selected topic with a source-backed record
              earns 1 point; add 1 for a completed outcome or 0.5 for work
              underway. Proposed or stopped items earn no delivery bonus.
              Topics without a record in this small sample do not score.
            </span>
          </p>
        </motion.section>
      )}

      <footer className="border-t border-stone-300 pt-5 text-sm leading-relaxed text-stone-600">
        <p className="flex items-start gap-2">
          <CircleHelp className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            This demo uses ten selected public records from the 48th Parliament.
            A proposal is not an achievement, and a missing topic is not proof
            that a party has no policy. Open the source on each card and make
            your own judgement.
          </span>
        </p>
      </footer>
    </motion.div>
  )
}
