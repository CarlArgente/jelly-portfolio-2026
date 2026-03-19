import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioContent } from '@/data/portfolio-content.js'
import { SectionHeader } from './SectionHeader'

export function SkillsSection() {
  return (
    <section className="bg-soft-ivory/65 px-6 py-20 md:px-12 md:py-28" id="skills">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader eyebrow="Skills" title="Core competencies" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioContent.skills.map((skill) => (
            <Card
              key={skill.code}
              className="rounded-3xl border-stone bg-white py-0 shadow-botanical-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-botanical-md"
            >
              <CardHeader className="px-7 pt-7">
                <p className="text-xs tracking-[0.25em] uppercase text-sage">{skill.code}</p>
                <CardTitle className="font-display text-2xl leading-tight text-fg">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-7 pb-8 text-base leading-relaxed text-fg/75">
                {skill.detail}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
