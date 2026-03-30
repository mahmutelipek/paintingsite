import Link from "next/link"

import { buttonVariants } from "@/lib/button-variants"
import { SECTION_IDS } from "@/lib/site"
import { TEKLIF_AL_PATH } from "@/lib/teklif-al"
import { cn } from "@/lib/utils"

export function CtaSection() {
  const waNum = (process.env.NEXT_PUBLIC_WHATSAPP_E164 ?? "").replace(
    /\D/g,
    ""
  )

  return (
    <section
      id={SECTION_IDS.cta}
      className="scroll-mt-20 py-10 sm:scroll-mt-24 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="bg-primary text-primary-foreground rounded-3xl px-6 py-10 sm:px-10 sm:py-12">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl max-w-2xl">
            Teklifini 15 dakikada WhatsApp&apos;tan al
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
            Formu doldurun; veriler WhatsApp veya sistem paneline düşer, net rakam
            paylaşılır.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={TEKLIF_AL_PATH}
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "w-full justify-center sm:w-auto bg-background text-foreground hover:bg-background/90"
              )}
            >
              Teklif Al
            </Link>
            {waNum ? (
              <a
                href={`https://wa.me/${waNum}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-center border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
