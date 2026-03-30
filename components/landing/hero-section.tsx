import { SECTION_IDS } from "@/lib/site"

import { HeroQuickForm } from "./hero-quick-form"

export function HeroSection() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="scroll-mt-20 border-b border-border/60 bg-background py-12 sm:scroll-mt-24 sm:py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_min(32rem,100%)] lg:items-center lg:gap-12 xl:gap-16">
        <div className="flex flex-col gap-5">
          <div className="bg-card border-border/80 inline-flex w-fit rounded-full border px-3 py-1">
            <span className="text-primary text-xs font-semibold uppercase tracking-wider">
              15 dk • WhatsApp ile net fiyat
            </span>
          </div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] leading-[1.08]">
            İstanbul&apos;da boya işini standarta bağladık.
          </h1>
          <p className="text-muted-foreground max-w-xl text-base leading-relaxed sm:text-lg">
            Usta arama, fiyat pazarlığı, bitmeyen tadilat yok. Bilgileri gir,
            15 dakikada WhatsApp üzerinden net fiyatını al.
          </p>
        </div>

        <HeroQuickForm className="w-full justify-self-stretch lg:justify-self-end" />
      </div>
    </section>
  )
}
