import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SECTION_IDS } from "@/lib/site"

const SERVICES = [
  {
    title: "Tozsuz iç mekan boyama",
    body: "Mobilya koruma, yüzey hazırlığı ve premium boya ile temiz teslim.",
    tag: "İç",
  },
  {
    title: "Dış cephe koruma ve yenileme",
    body: "Hava koşullarına dayanıklı sistemlerle uzun ömürlü dış cephe.",
    tag: "Dış",
  },
  {
    title: "Dekoratif efekt ve doku",
    body: "Renk danışmanlığı, efekt boya ve özel doku uygulamaları.",
    tag: "Dekor",
  },
] as const

export function ServicesSection() {
  return (
    <section
      id={SECTION_IDS.hizmetler}
      className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-0 px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <div className="bg-card border-border/80 mb-2 inline-flex rounded-full border px-3 py-1">
            <span className="text-primary text-xs font-semibold uppercase tracking-wider">
              Hizmetler
            </span>
          </div>
          <h2 className="font-heading mt-4 mb-4 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            İhtiyacınıza uygun profesyonel boya çözümleri
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:items-stretch">
          {SERVICES.map((s) => (
            <Card key={s.title} className="h-full gap-2 border-border/80 bg-muted/20">
              <CardHeader className="pb-0">
                <span className="bg-secondary text-secondary-foreground inline-flex w-fit items-center justify-center rounded-full px-2.5 py-0.5 text-sm font-medium leading-none">
                  {s.tag}
                </span>
                <CardTitle className="mt-2 font-heading text-lg leading-snug">
                  {s.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {s.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
