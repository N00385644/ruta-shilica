import { CoplaService } from '@/features/coplero/application/copla-service'
import { SupabaseCoplaRepository } from '@/features/coplero/infrastructure/supabase-copla-repository'

export const coplaService = new CoplaService(new SupabaseCoplaRepository())
