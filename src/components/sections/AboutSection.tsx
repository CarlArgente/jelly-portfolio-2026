import { Brain, BriefcaseBusiness, GraduationCap, Handshake } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioContent } from '@/data/portfolio-content.js'
import { SectionHeader } from './SectionHeader'

const iconMap = [Brain, BriefcaseBusiness, GraduationCap, Handshake]

export function AboutSection() {
  const { about } = portfolioContent

  return (
    <section className="px-6 py-20 md:px-12 md:py-28" id="about">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader eyebrow="About" title={about.headline} />

        <blockquote className="max-w-3xl border-l border-sage/40 pl-6 font-display text-2xl leading-relaxed italic text-fg/90 md:text-3xl">
          {about.quote}
        </blockquote>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {about.values.map((value, index) => {
            const Icon = iconMap[index]
            return (
              <Card
                key={value.title}
                className="rounded-3xl border-stone bg-white/80 py-0 shadow-botanical-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-botanical-lg"
              >
                <CardHeader className="px-7 pt-7">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-soft-ivory text-sage">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <CardTitle className="font-display text-2xl text-fg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-7 pb-8 text-base leading-relaxed text-fg/80">
                  {value.detail}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
