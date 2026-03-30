import {
  BanknotesIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline"

import { Card, CardContent } from "@/components/ui/card"
import { SECTION_IDS } from "@/lib/site"

const ITEMS = [
  {
    title: "Sabit fiyat",
    body: "Sitede konuşulan rakam. İş bitiminde “ekstra masraf” kalıbı yok.",
    Icon: BanknotesIcon,
  },
  {
    title: "Zamanında teslim",
    body: "Başlangıç günü ve saat taahhüdü net; plana uygun çıkış.",
    Icon: ClockIcon,
  },
  {
    title: "Kaliteli malzeme",
    body: "Merdiven altı boya yok; Jotun, Filli Boya vb. bilinen markalar.",
    Icon: ShieldCheckIcon,
  },
] as const

export function PromisesSection() {
  return (
    <section
      id={SECTION_IDS.vaatler}
      className="scroll-mt-20 bg-muted/30 py-14 sm:scroll-mt-24 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {ITEMS.map((item) => (
            <Card
              key={item.title}
              className="h-fit border-border/70 bg-card py-0 shadow-none"
            >
              <CardContent className="pb-4 pt-4">
                <div className="bg-primary/10 text-primary mb-4 inline-flex size-11 items-center justify-center rounded-xl">
                  <item.Icon className="size-6" aria-hidden />
                </div>
                <p className="font-heading text-lg font-bold">{item.title}</p>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {item.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
