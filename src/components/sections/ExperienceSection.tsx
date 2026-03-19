import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioContent } from '@/data/portfolio-content.js'
import { SectionHeader } from './SectionHeader'

export function ExperienceSection() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28" id="experience">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          eyebrow="Experience"
          title="Internship timeline across clinical, academic, and government settings"
          subtitle="500 Hours Total"
        />

        <div className="grid items-stretch gap-8 md:grid-cols-2">
          {portfolioContent.experience.map((item) => (
            <Card
              key={item.role}
              className="flex h-full flex-col rounded-3xl border-stone bg-white py-0 shadow-botanical-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-botanical-lg"
            >
              <CardHeader className="px-7 pt-7">
                <CardTitle className="font-display text-3xl leading-tight text-fg">{item.role}</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-fg/70">
                  {item.org} | {item.location}
                </p>
              </CardHeader>
              <CardContent className="mt-auto space-y-5 px-7 pb-8">
                <p className="text-sm tracking-wider uppercase text-sage">
                  {item.range} - {item.hours}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="rounded-full border-sage/50 bg-sage/5 px-3 py-1 text-[11px] tracking-widest uppercase text-sage">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
