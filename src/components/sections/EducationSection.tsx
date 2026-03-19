import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioContent } from '@/data/portfolio-content.js'
import { SectionHeader } from './SectionHeader'

export function EducationSection() {
  return (
    <section className="bg-soft-ivory/65 px-6 py-20 md:px-12 md:py-28" id="education">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader eyebrow="Education" title="Academic background" />

        <div className="space-y-5">
          {portfolioContent.education.map((item) => (
            <Card key={item.school} className="rounded-3xl border-stone bg-white py-0 shadow-botanical-sm">
              <CardHeader className="px-7 pt-7 md:flex md:flex-row md:items-start md:justify-between">
                <div>
                  <CardTitle className="font-display text-3xl text-fg">{item.degree}</CardTitle>
                  <p className="mt-2 text-sm text-fg/75">{item.school}</p>
                </div>
                <p className="mt-3 text-sm tracking-[0.18em] uppercase text-sage md:mt-0">{item.range}</p>
              </CardHeader>
              <CardContent className="px-7 pb-8 text-fg/75" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
