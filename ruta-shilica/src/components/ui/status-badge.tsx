import { Badge } from '@/components/ui/badge'
import type { PublicationStatus, VerificationStatus } from '@/lib/types'

const VERIFICATION: Record<
  VerificationStatus,
  { label: string; tone: 'success' | 'warning' | 'danger' | 'pending' }
> = {
  verified: { label: 'Verificado en campo', tone: 'success' },
  pending_review: { label: 'Sin verificar', tone: 'warning' },
  draft: { label: 'Borrador', tone: 'pending' },
  rejected: { label: 'Rechazado', tone: 'danger' },
}

const PUBLICATION: Record<PublicationStatus, string> = {
  published: 'Publicado',
  draft: 'No publicado',
  archived: 'Archivado',
}

export function VerificationBadge({ status }: { readonly status: VerificationStatus }) {
  const { label, tone } = VERIFICATION[status]
  return <Badge tone={tone}>{label}</Badge>
}

export function PublicationBadge({ status }: { readonly status: PublicationStatus }) {
  return <Badge tone={status === 'published' ? 'success' : 'neutral'}>{PUBLICATION[status]}</Badge>
}
