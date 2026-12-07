import { motion } from 'framer-motion'
import { ArrowUpRight, Check, CircleHelp, FileText } from 'lucide-react'
import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { partyProfiles } from '@/data/sample'
import type { OutcomeStatus } from '@/types'

const statusCopy: Record<OutcomeStatus, { label: string; className: string }> = {
  completed: {
    label: 'Completed · counted',
    className: 'border-emerald-800/20 bg-emerald-800/10 text-emerald-950',
  },
  underway: {
    label: 'Underway · not counted',
    className: 'border-amber-800/20 bg-amber-800/10 text-amber-950',
  },
  proposed: {
    label: 'Proposed · not counted',
    className: 'border-stone-400 bg-stone-100 text-stone-700',
  },
  'not-proceeding': {
    label: 'Not proceeding · not counted',
    className: 'border-rose-900/20 bg-rose-900/5 text-rose-900',
  },
}

const rankedProfiles = partyProfiles
  .map((party) => ({
    ...party,
    score: party.outcomes.filter((outcome) => outcome.status === 'completed')
      .length,
  }))
  .sort((a, b) => b.score - a.score)

export function HomePage() {
  const [selectedPartyId, setSelectedPartyId] = useState('greens')
  const selectedParty = partyProfiles.find(
    (party) => party.id === selectedPartyId,
  )

  if (!selectedParty) return null

  const selectedScore = selectedParty.outcomes.filter(
    (outcome) => outcome.status === 'completed',
  ).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-6xl space-y-12 pb-12"
    >
      <section className="relative overflow-hidden border-b border-stone-300 pb-10 pt-2">
        <div className="absolute right-0 top-0 hidden select-none font-serif text-[13rem] leading-none text-orange-900/5 lg:block">
          02
        </div>
        <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-orange-900">
          <span className="h-px w-8 bg-orange-800" />
          Civic record · 48th Parliament
        </p>
        <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[0.98] tracking-tight text-stone-950 sm:text-6xl lg:text-7xl">
          Before you vote,
          <br />
          <span className="italic text-orange-900">check the receipt.</span>
        </h1>
        <div className="mt-7 flex max-w-3xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-stone-700">
            Five parties. Ten records. Follow the evidence from promise or
            proposal to what Parliament says happened.
          </p>
          <p className="shrink-0 text-xs font-medium uppercase tracking-wider text-stone-500">
            Snapshot · 7 Dec 2026
          </p>
        </div>
      </section>

      <section aria-labelledby="ranking-title" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-900">
              The podium
            </p>
            <h2
              id="ranking-title"
              className="mt-1 font-serif text-3xl font-medium tracking-tight text-stone-950"
            >
              Verified outcomes in this sample
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-stone-600">
            <CircleHelp className="size-4" aria-hidden="true" />
            <span>Two tracked records per party</span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {rankedProfiles.map((party, index) => {
            const isSelected = party.id === selectedPartyId
            const scorePercent = (party.score / party.outcomes.length) * 100

            return (
              <button
                key={party.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${party.name}, rank ${index + 1}, ${party.score} of ${party.outcomes.length} verified outcomes`}
                onClick={() => setSelectedPartyId(party.id)}
                className={`group flex min-h-44 flex-col justify-between border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800 ${
                  isSelected
                    ? 'border-stone-950 bg-stone-950 text-stone-50'
                    : 'border-stone-300 bg-white text-stone-950 hover:border-stone-500'
                }`}
              >
                <span className="flex items-center justify-between">
                  <span
                    className={`font-serif text-3xl ${
                      isSelected ? 'text-orange-200' : 'text-orange-900'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="size-3 rounded-full ring-4 ring-black/5"
                    style={{ backgroundColor: party.accent }}
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-6 block">
                  <span className="block text-base font-semibold leading-tight">
                    {party.shortName}
                  </span>
                  <span
                    className={`mt-1 block text-xs ${
                      isSelected ? 'text-stone-300' : 'text-stone-500'
                    }`}
                  >
                    {party.role}
                  </span>
                </span>
                <span className="mt-4 flex items-center justify-between gap-3">
                  <span
                    className={`text-xs ${
                      isSelected ? 'text-stone-300' : 'text-stone-500'
                    }`}
                  >
                    Verified
                  </span>
                  <span className="font-mono text-lg font-semibold">
                    {party.score}/{party.outcomes.length}
                  </span>
                </span>
                <span
                  className={`mt-2 h-1 w-full ${
                    isSelected ? 'bg-white/15' : 'bg-stone-100'
                  }`}
                  role="progressbar"
                  aria-label={`${party.shortName} verified outcomes`}
                  aria-valuemin={0}
                  aria-valuemax={party.outcomes.length}
                  aria-valuenow={party.score}
                >
                  <span
                    className="block h-full bg-orange-500"
                    style={{ width: `${scorePercent}%` }}
                  />
                </span>
              </button>
            )
          })}
        </div>
        <p className="max-w-4xl text-sm leading-relaxed text-stone-600">
          This is a deliberately small evidence sample, not a rating of party
          quality. A zero means no completed outcome was verified in these two
          records; it does not mean a party achieved nothing. Government and
          opposition parties also have different powers.
        </p>
      </section>

      <section aria-labelledby="receipt-title" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-300 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-900">
              The receipt
            </p>
            <h2
              id="receipt-title"
              className="mt-1 font-serif text-3xl font-medium tracking-tight text-stone-950"
            >
              {selectedParty.name}
            </h2>
            <p className="mt-1 text-sm text-stone-600">{selectedParty.role}</p>
          </div>
          <div className="border-l-2 border-orange-800 pl-4">
            <p className="font-mono text-2xl font-semibold text-stone-950">
              {selectedScore} / {selectedParty.outcomes.length}
            </p>
            <p className="text-xs uppercase tracking-wider text-stone-500">
              verified outcomes
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {selectedParty.outcomes.map((outcome, index) => {
            const status = statusCopy[outcome.status]

            return (
              <article
                key={outcome.id}
                className="flex flex-col border border-stone-300 bg-white p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                    <FileText className="size-4" aria-hidden="true" />
                    Record {index + 1} · {outcome.date}
                  </span>
                  {outcome.status === 'completed' && (
                    <Check
                      className="size-5 text-emerald-800"
                      aria-label="Counted as completed"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-tight text-stone-950">
                  {outcome.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-stone-700">
                  {outcome.summary}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
                  <Badge
                    variant="outline"
                    className={`rounded-none px-2 py-1 text-xs font-semibold ${status.className}`}
                  >
                    {status.label}
                  </Badge>
                  <a
                    href={outcome.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-orange-900 underline decoration-orange-900/40 underline-offset-4 hover:decoration-orange-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800"
                  >
                    {outcome.sourceLabel}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <footer className="border-t border-stone-300 pt-5 text-sm leading-relaxed text-stone-600">
        <p className="flex items-start gap-2">
          <CircleHelp className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Scoring rule: one point per completed, attributable outcome in the
            two linked records. Proposed bills and work still underway are
            shown, but not counted. This snapshot is not exhaustive; check each
            source and consider the parties&apos; different roles.
          </span>
        </p>
      </footer>
    </motion.div>
  )
}
