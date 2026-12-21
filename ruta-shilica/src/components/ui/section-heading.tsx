interface SectionHeadingProps {
  readonly eyebrow?: string
  readonly title: string
  readonly description?: string
  readonly id?: string
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2">
      {eyebrow ? <p className="rs-eyebrow m-0">{eyebrow}</p> : null}
      <h2 id={id} className="rs-section-title m-0">
        {title}
      </h2>
      {description ? <p className="rs-measure m-0 text-muted">{description}</p> : null}
    </div>
  )
}
