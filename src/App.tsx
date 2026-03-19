import { useEffect, useState } from 'react'
import { ArrowUp, Menu, Sparkles, X } from 'lucide-react'

import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { CredentialsSection } from '@/components/sections/CredentialsSection'
import { EducationSection } from '@/components/sections/EducationSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ReferencesSection } from '@/components/sections/ReferencesSection'
import { SkillsSection } from '@/components/sections/SkillsSection'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isHeroIntroActive, setIsHeroIntroActive] = useState(false)

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ]

  useEffect(() => {
    const minimumPreloadMs = 2000
    const startTime = Date.now()
    let releaseTimer: number | null = null

    const releasePreloader = () => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(minimumPreloadMs - elapsed, 0)
      releaseTimer = window.setTimeout(() => setIsLoading(false), remaining)
    }

    const onLoaded = () => {
      releasePreloader()
    }

    if (document.readyState === 'complete') {
      releasePreloader()
    } else {
      window.addEventListener('load', onLoaded, { once: true })
    }

    const safetyTimeout = window.setTimeout(() => setIsLoading(false), 4500)

    return () => {
      window.removeEventListener('load', onLoaded)
      if (releaseTimer) {
        window.clearTimeout(releaseTimer)
      }
      window.clearTimeout(safetyTimeout)
    }
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section:not(#home)'))

    sections.forEach((section, index) => {
      section.classList.add('reveal-section')
      section.style.transitionDelay = `${Math.min(index * 80, 260)}ms`
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isLoading) {
      const timer = window.setTimeout(() => setIsHeroIntroActive(true), 90)
      return () => window.clearTimeout(timer)
    }

    setIsHeroIntroActive(false)
    return undefined
  }, [isLoading])

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToHero = () => {
    document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-fg">
      <div
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.015]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="pointer-events-none absolute left-[-18rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-sage/15 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10rem] top-[22rem] h-[25rem] w-[25rem] rounded-full bg-clay/35 blur-3xl" />

      {isLoading ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/95 backdrop-blur-sm">
          <div aria-label="Loading portfolio" className="preloader-scene" role="status">
            <div className="preloader-halo preloader-halo-outer" />
            <div className="preloader-halo preloader-halo-inner" />
            <div className="preloader-petal-ring preloader-petal-ring-a">
              <span className="preloader-petal" />
              <span className="preloader-petal" />
              <span className="preloader-petal" />
              <span className="preloader-petal" />
            </div>
            <div className="preloader-petal-ring preloader-petal-ring-b">
              <span className="preloader-petal" />
              <span className="preloader-petal" />
              <span className="preloader-petal" />
              <span className="preloader-petal" />
            </div>
            <div className="preloader-center">
              <Sparkles size={22} strokeWidth={1.8} />
            </div>
            <span className="preloader-dot preloader-dot-a" />
            <span className="preloader-dot preloader-dot-b" />
            <span className="preloader-dot preloader-dot-c" />
            <p className="preloader-copy">Preparing your portfolio experience</p>
          </div>
        </div>
      ) : null}

      <header className="fixed left-0 right-0 top-0 z-[60] border-b border-stone/80 bg-bg/95 shadow-botanical-sm backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-10">
          <a className="flex items-center gap-2 font-display text-xl text-fg" href="#home">
            <Sparkles size={18} strokeWidth={1.5} className="text-terracotta" />
            Jelly
          </a>
          <nav className="hidden items-center gap-5 text-xs tracking-[0.2em] uppercase text-fg/70 md:flex">
            {navLinks.map((item) => (
              <a key={item.href} className="transition-colors hover:text-fg" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            aria-controls="mobile-nav"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone/90 bg-white/70 text-fg shadow-botanical-sm transition hover:bg-white md:hidden"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            type="button"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <div
          className={`md:hidden ${isMobileMenuOpen ? 'pointer-events-auto max-h-96 border-t border-stone/70 opacity-100' : 'pointer-events-none max-h-0 opacity-0'} overflow-hidden bg-bg/95 transition-all duration-300`}
          id="mobile-nav"
        >
          <nav className="flex flex-col px-6 py-4 text-xs tracking-[0.2em] uppercase text-fg/80">
            {navLinks.map((item) => (
              <a
                key={item.href}
                className="rounded-xl px-3 py-3 transition-colors hover:bg-white/70 hover:text-fg"
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-[11] pt-16">
        <HeroSection isIntroActive={isHeroIntroActive} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <CredentialsSection />
        <EducationSection />
        <ReferencesSection />
        <ContactSection />
      </main>

      <footer className="relative z-[11] border-t border-stone/70 bg-bg/90 px-6 py-10 md:px-12">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl text-fg">Jelly</p>
            <p className="mt-2 text-sm text-fg/70">Registered Psychometrician | Open for opportunities and collaborations</p>
          </div>
        </div>
      </footer>

      <button
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-fg text-bg shadow-botanical-lg transition-all hover:-translate-y-1 hover:bg-terracotta ${showScrollTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'}`}
        onClick={scrollToHero}
        type="button"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  )
}

export default App
