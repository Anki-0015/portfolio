type SectionTitleProps = {
  jp: string
  title: string
}

export const SectionTitle = ({ jp, title }: SectionTitleProps) => {
  return (
    <header className="section-title">
      <h2>{title}</h2>
      <span className="section-jp" aria-hidden="true">{jp}</span>
    </header>
  )
}
