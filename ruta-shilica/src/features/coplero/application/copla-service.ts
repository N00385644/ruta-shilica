import { coplaSubmissionSchema } from '@/features/coplero/domain/copla'
import type { Copla, CoplaDecision, CoplaReceipt } from '@/features/coplero/domain/copla'
import type { CoplaRepository } from '@/features/coplero/domain/copla-repository'

export class CoplaService {
  private readonly repository: CoplaRepository

  constructor(repository: CoplaRepository) {
    this.repository = repository
  }

  get mode(): CoplaRepository['mode'] {
    return this.repository.mode
  }

  listPublished(): Promise<Copla[]> {
    return this.repository.listPublished()
  }

  listPending(): Promise<Copla[]> {
    return this.repository.listPending()
  }

  async submit(input: unknown): Promise<CoplaReceipt> {
    const parsed = coplaSubmissionSchema.safeParse(input)
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? 'Revisa la copla antes de enviarla.')
    }

    return this.repository.submit(parsed.data)
  }

  moderate(id: string, decision: CoplaDecision): Promise<void> {
    return this.repository.moderate(id, decision)
  }
}
