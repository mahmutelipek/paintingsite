import { Suspense } from "react"

import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { QuoteRequestForm } from "@/components/quote/quote-request-form"

export default function TeklifAlPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 border-b border-border/60 bg-background">
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Teklif Al
          </h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">
            Ad soyad, telefon, ilçe, net m² ve ev tipi zorunludur. Diğer alanlar
            opsiyoneldir. Gönderim WhatsApp üzerinden açılır.
          </p>
          <div className="mt-8">
            <Suspense
              fallback={
                <p className="text-muted-foreground text-sm">Form yükleniyor…</p>
              }
            >
              <QuoteRequestForm />
            </Suspense>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
