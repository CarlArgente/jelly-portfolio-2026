import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioContent } from '@/data/portfolio-content.js'
import { SectionHeader } from './SectionHeader'

export function ContactSection() {
  const { contact } = portfolioContent

  return (
    <section className="px-6 pb-28 pt-20 md:px-12 md:pb-32 md:pt-28" id="contact">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader eyebrow="Contact" title={contact.heading} subtitle={contact.description} />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-3xl border-stone bg-white/80 py-0 shadow-botanical-md backdrop-blur-sm">
            <CardHeader className="px-7 pt-7">
              <CardTitle className="font-display text-3xl text-fg">Reach me directly</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 px-7 pb-8">
              <div className="flex items-start gap-3 text-fg/80">
                <Phone className="mt-1 text-sage" size={18} strokeWidth={1.5} />
                <p>{contact.phone}</p>
              </div>
              <div className="flex items-start gap-3 text-fg/80">
                <Mail className="mt-1 text-sage" size={18} strokeWidth={1.5} />
                <p>{contact.email}</p>
              </div>
              <div className="flex items-start gap-3 text-fg/80">
                <MapPin className="mt-1 text-sage" size={18} strokeWidth={1.5} />
                <p>{contact.location}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-stone bg-white py-0 shadow-botanical-md">
            <CardHeader className="px-7 pt-7">
              <CardTitle className="font-display text-3xl text-fg">Let&apos;s Work Together</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 px-7 pb-8">
              <p className="max-w-xl text-base leading-relaxed text-fg/75">
                Open to opportunities and collaborations. Reach out and let&apos;s build something great.
              </p>
              <a
                className="inline-flex h-12 items-center justify-center rounded-full bg-fg px-8 text-xs tracking-[0.25em] uppercase text-bg transition hover:bg-terracotta"
                href={contact.resumeUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                View Resume
              </a>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  className="h-10 rounded-full border border-stone bg-white px-4 text-xs tracking-[0.2em] uppercase text-fg hover:bg-soft-ivory"
                  onClick={() => window.open(contact.social.linkedin, '_blank', 'noopener,noreferrer')}
                  variant="outline"
                >
                  <Linkedin size={15} /> LinkedIn
                </Button>
                <Button
                  className="h-10 rounded-full border border-stone bg-white px-4 text-xs tracking-[0.2em] uppercase text-fg hover:bg-soft-ivory"
                  onClick={() => window.open(contact.social.instagram, '_blank', 'noopener,noreferrer')}
                  variant="outline"
                >
                  <Instagram size={15} /> Instagram
                </Button>
                <Button
                  className="h-10 rounded-full border border-stone bg-white px-4 text-xs tracking-[0.2em] uppercase text-fg hover:bg-soft-ivory"
                  onClick={() => window.open(contact.social.facebook, '_blank', 'noopener,noreferrer')}
                  variant="outline"
                >
                  <Facebook size={15} /> Facebook
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
