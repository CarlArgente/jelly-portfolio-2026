type SectionHeaderProps = {
  eyebrow: string
  title: string
  subtitle?: string
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-10 md:mb-14">
      <p className="mb-3 tracking-[0.28em] text-xs uppercase text-sage">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight text-fg md:text-6xl">{title}</h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg/75">{subtitle}</p>
      ) : null}
    </header>
  )
}
