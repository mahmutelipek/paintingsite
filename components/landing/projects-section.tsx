import { Card, CardContent } from "@/components/ui/card"
import { SECTION_IDS } from "@/lib/site"

const PLACEHOLDERS = [
  "Salon yenileme",
  "Dış cephe",
  "Ofis katı",
  "Dekoratif duvar",
] as const

export function ProjectsSection() {
  return (
    <section
      id={SECTION_IDS.projeler}
      className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-xl space-y-2">
          <div className="bg-card border-border/80 mb-2 inline-flex rounded-full border px-3 py-1">
            <span className="text-primary text-xs font-semibold uppercase tracking-wider">
              Projeler
            </span>
          </div>
          <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Öne çıkan projeler
          </h2>
          <p className="text-muted-foreground text-sm font-medium">
            Öncesi-sonrası etkisini gösteren son dönem uygulamalarımız.
          </p>
        </div>
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLACEHOLDERS.map((label) => (
            <Card
              key={label}
              className="h-fit border-border/80 overflow-hidden bg-muted/40 pt-0 pb-4"
            >
              <div className="bg-muted aspect-square w-full" aria-hidden />
              <CardContent className="flex flex-col gap-1 py-0">
                <p className="text-base font-medium">{label}</p>
                <p className="text-muted-foreground text-sm font-medium">
                  Örnek görsel alanı
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
