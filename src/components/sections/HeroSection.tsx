import { Button } from "@/components/ui/button";
import { portfolioContent } from "@/data/portfolio-content.js";
import jellyPortrait from "@/image/jelly_pic.jpg";

type HeroSectionProps = {
  isIntroActive: boolean;
};

export function HeroSection({ isIntroActive }: HeroSectionProps) {
  const { hero } = portfolioContent;

  return (
    <section
      className={`relative overflow-hidden px-6 pb-24 pt-20 transition-opacity duration-700 md:px-12 md:pb-30 md:pt-28 ${isIntroActive ? "opacity-100" : "opacity-0"}`}
      id="home"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-intro-stack">
          <h1
            className={`hero-intro-item font-display text-5xl leading-[0.96] text-fg sm:text-6xl md:text-7xl lg:text-8xl ${isIntroActive ? "is-active" : ""}`}
          >
            {hero.name}
          </h1>
          <p
            className={`hero-intro-item mt-2 text-base tracking-wide text-sage md:text-lg ${isIntroActive ? "is-active" : ""}`}
          >
            {hero.field}
          </p>
          <div
            className={`hero-intro-item mt-10 flex flex-wrap items-center gap-4 ${isIntroActive ? "is-active" : ""}`}
          >
            <Button
              className="h-12 rounded-full bg-fg px-7 text-xs tracking-[0.25em] uppercase text-bg hover:bg-fg/90"
              onClick={() =>
                document
                  .querySelector("#about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Portfolio
            </Button>
            <Button
              variant="outline"
              className="h-12 rounded-full border-sage/50 bg-transparent px-7 text-xs tracking-[0.25em] uppercase text-sage hover:bg-sage/10"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact Me
            </Button>
          </div>
        </div>

        <div
          className={`hero-visual-wrap relative mx-auto w-full max-w-md lg:max-w-none ${isIntroActive ? "is-active" : ""}`}
        >
          <div className="absolute -left-10 top-12 h-32 w-32 rounded-full bg-terracotta/20 blur-2xl" />
          <div className="absolute -right-6 bottom-10 h-28 w-28 rounded-full bg-sage/30 blur-2xl" />

          <div className="relative rounded-[2.25rem] bg-transparent p-4 -xl transition-transform duration-700 hover:-translate-y-1">
            <div className="overflow-hidden rounded-t-[2rem] rounded-b-[1.2rem] bg-transparent p-4">
              <img
                alt="Portrait of Jelly Latoy"
                className="h-auto max-h-[34rem] w-full rounded-t-[10.9rem] rounded-b-[1.1rem] object-contain object-center"
                src={jellyPortrait}
              />
            </div>

            <div className="relative z-10 mx-2 -mt-6 rounded-[1.5rem] border border-stone/40 bg-bg px-6 py-4 shadow-botanical-lg md:absolute md:bottom-8 md:left-8 md:right-8 md:mx-0 md:mt-0">
              <p className="font-display text-lg italic leading-tight text-fg/70 md:text-2xl">
                {hero.quote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
