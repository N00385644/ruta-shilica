import type { Copla, CoplaDecision, CoplaReceipt, CoplaSubmission } from './copla'

export interface CoplaRepository {
  readonly mode: 'connected' | 'demo'
  listPublished(): Promise<Copla[]>
  listPending(): Promise<Copla[]>
  submit(input: CoplaSubmission): Promise<CoplaReceipt>
  moderate(id: string, decision: CoplaDecision): Promise<void>
}
