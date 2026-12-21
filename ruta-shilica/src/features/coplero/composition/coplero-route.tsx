import { CoplaModerationPanel } from '@/features/coplero/presentation/copla-moderation-panel'
import { coplaService } from '@/features/coplero/composition/copla-runtime'
import { CopleroPage } from '@/features/coplero/presentation/coplero-page'

export function CopleroRoute() {
  return <CopleroPage service={coplaService} />
}

export function CoplaModerationQueue() {
  return <CoplaModerationPanel service={coplaService} />
}
