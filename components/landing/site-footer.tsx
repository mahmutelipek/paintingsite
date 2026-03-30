import { Separator } from "@/components/ui/separator"
import { SECTION_IDS } from "@/lib/site"

export function SiteFooter() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_E164 ?? "").replace(
    /\D/g,
    ""
  )
  const waOk = waNum.length >= 10 && waNum.length <= 15
  const waHref = waOk ? `https://wa.me/${waNum}` : `#${SECTION_IDS.hero}`
  const mail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@orneksite.com"
  const year = new Date().getFullYear()

  return (
    <footer
      id={SECTION_IDS.iletisim}
      className="scroll-mt-20 border-t border-border/80 bg-muted/20 py-10 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-muted-foreground text-sm">
            © {year} Papera Paint. Tüm hakları saklıdır.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            <a
              href={`mailto:${mail}`}
              className="hover:text-primary transition-colors"
            >
              E-posta
            </a>
            <Separator
              orientation="vertical"
              className="hidden h-4 sm:block"
            />
            <a
              href={waHref}
              className="hover:text-primary transition-colors"
              {...(waOk
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              WhatsApp
            </a>
            <Separator orientation="vertical" className="hidden h-4 sm:block" />
            <span className="text-muted-foreground font-medium">KVKK</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
