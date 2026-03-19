import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioContent } from '@/data/portfolio-content.js'
import { SectionHeader } from './SectionHeader'

export function CredentialsSection() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28" id="credentials">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader eyebrow="Licenses and Certifications" title="Verified professional credentials" />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioContent.licenses.map((item) => (
            <Card
              key={item.name}
              className="rounded-3xl border-stone bg-white py-0 shadow-botanical-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-botanical-md"
            >
              <CardHeader className="px-7 pt-7">
                <CardTitle className="font-display text-3xl leading-tight text-fg">{item.name}</CardTitle>
                <p className="mt-3 text-sm leading-relaxed text-fg/75">{item.issuer}</p>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-4 px-7 pb-8">
                <Badge className="rounded-full bg-fg px-4 py-1 text-[11px] tracking-[0.2em] uppercase text-bg">
                  {item.badge}
                </Badge>
                {item.date ? <p className="text-sm text-fg/70">{item.date}</p> : null}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
