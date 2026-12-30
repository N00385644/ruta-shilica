import { DocumentaryPhotoCard } from '@/components/ui/documentary-photo-card'
import { PHOTOS } from '@/lib/photos'

const COPLAS = [
  {
    id: 'carnaval',
    text: 'Qué bonito es el carnaval,\npa’l que lo sabe gozar;\npara el rico, para el pobre,\npara todos por igual.',
  },
  {
    id: 'pajarito',
    text: 'Quisiera ser pajarito\ncon patitas de algodón,\npara posarme en tu pecho\ny hablar con tu corazón.',
  },
  {
    id: 'claveles',
    text: 'En enero no hay claveles\nporque los marchita el hielo;\nen tu cara los hay siempre\nporque lo permite el cielo.',
  },
  {
    id: 'cajamarca',
    text: 'De Cajamarca soy, señores,\nno niego mi población;\ny al estar con mis hermanos,\nse alegra mi corazón.',
  },
  {
    id: 'barrios',
    text: 'Quiero cantar una copla\nde carnaval jaranero,\ndedicada a los barrios\ncomo homenaje sincero.',
  },
  {
    id: 'carnavalear',
    text: 'Basta ya de tanto insulto,\ndejemos de pelear;\nen lugar de estar gritando,\nvamos a carnavalear.',
  },
] as const

export function SelectedCarnivalCoplas() {
  return (
    <div className="flex flex-col gap-4">
      <DocumentaryPhotoCard photo={PHOTOS.celendinNiebla} imageClassName="aspect-[16/9]" />
      <p className="rs-eyebrow m-0">Coplas cajamarquinas</p>
      <p className="m-0 text-sm text-muted">
        Versos tradicionales del carnaval cajamarquino reunidos para celebrar en comunidad.
      </p>
      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
        {COPLAS.map((copla) => (
          <li key={copla.id}>
            <article className="h-full rounded-[var(--radius-card)] border border-line bg-surface p-5">
              <p className="m-0 whitespace-pre-line text-base leading-relaxed text-ink">
                {copla.text}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}
