import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioContent } from '@/data/portfolio-content.js'
import { SectionHeader } from './SectionHeader'

export function ReferencesSection() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28" id="references">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader eyebrow="References" title="Professional references" />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioContent.references.map((item) => (
            <Card key={item.name} className="rounded-3xl border-stone bg-white py-0 shadow-botanical-sm">
              <CardHeader className="px-7 pt-7">
                <CardTitle className="font-display text-3xl text-fg">{item.name}</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-fg/75">{item.role}</p>
              </CardHeader>
              <CardContent className="px-7 pb-8 text-sm tracking-[0.2em] uppercase text-sage">
                {item.phone}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
