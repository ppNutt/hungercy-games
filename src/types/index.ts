/** Shared app types. Add challenge-specific types here during the competition. */

export interface EnvironmentCheck {
  name: string
  ok: boolean
  detail?: string
}

export type OutcomeStatus =
  | 'completed'
  | 'underway'
  | 'proposed'
  | 'not-proceeding'

export type PromiseTopic =
  | 'education'
  | 'housing'
  | 'health'
  | 'defence'
  | 'climate'
  | 'agriculture'
  | 'environment'
  | 'security'
  | 'governance'

export interface PartyOutcome {
  id: string
  title: string
  date: string
  topic: PromiseTopic
  status: OutcomeStatus
  summary: string
  sourceLabel: string
  sourceUrl: string
}

export interface PartyProfile {
  id: string
  name: string
  shortName: string
  role: string
  accent: string
  outcomes: PartyOutcome[]
}
