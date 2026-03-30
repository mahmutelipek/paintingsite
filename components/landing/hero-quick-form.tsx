"use client"

import { FormEvent, useMemo, useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { EV_TIPLERI, ISTANBUL_ILCELER } from "@/lib/site"
import {
  buildQuickQuoteWhatsAppMessage,
  filterM2Input,
  filterPhoneInput,
  type QuoteCoreField,
  validateQuoteCoreFields,
} from "@/lib/quote-form"
import { quotePrefillToSearchParams, TEKLIF_AL_PATH } from "@/lib/teklif-al"
import { cn } from "@/lib/utils"

const waRaw = process.env.NEXT_PUBLIC_WHATSAPP_E164 ?? ""
const waDigits = waRaw.replace(/\D/g, "")

export function HeroQuickForm({ className }: { className?: string }) {
  const router = useRouter()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [district, setDistrict] = useState("")
  const [m2, setM2] = useState("")
  const [evTipi, setEvTipi] = useState("2+1")
  const [invalidFields, setInvalidFields] = useState<QuoteCoreField[]>([])
  const [envError, setEnvError] = useState(false)

  const missingWa = useMemo(
    () => waDigits.length < 10 || waDigits.length > 15,
    []
  )

  function clearFieldError(f: QuoteCoreField) {
    setEnvError(false)
    setInvalidFields((prev) => prev.filter((x) => x !== f))
  }

  function onSubmitQuick(e: FormEvent) {
    e.preventDefault()
    setEnvError(false)
    const payload = {
      name,
      phone,
      district,
      m2,
      evTipi,
    }
    const bad = validateQuoteCoreFields(payload)
    setInvalidFields(bad)
    if (bad.length > 0) return
    if (missingWa) {
      setEnvError(true)
      return
    }
    const text = buildQuickQuoteWhatsAppMessage(payload)
    window.open(
      `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    )
  }

  function goDetailedQuote() {
    const partialQs = quotePrefillToSearchParams({
      name,
      phone,
      district,
      m2,
      evTipi,
    })
    router.push(`${TEKLIF_AL_PATH}${partialQs}`)
  }

  const bad = new Set(invalidFields)

  return (
    <Card
      className={cn(
        "border-border/80 py-6 shadow-lg shadow-primary/5 lg:max-w-md xl:max-w-none",
        className
      )}
    >
      <CardHeader className="space-y-1 px-6 pb-6">
        <CardTitle className="font-heading text-xl font-semibold tracking-tight">
          Hızlı teklif
        </CardTitle>
        <CardDescription>
          Birkaç temel bilgiyle başlayın; net boya teklifinizi WhatsApp üzerinden
          hızlıca paylaşalım — uğraştırmadan, doğrudan ilerleyin.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-6 pb-0">
        <form className="flex flex-col gap-4" onSubmit={onSubmitQuick}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="hq-name">Ad Soyad</Label>
              <Input
                id="hq-name"
                name="name"
                placeholder="Adınız soyadınız"
                value={name}
                aria-invalid={bad.has("name")}
                onChange={(e) => {
                  clearFieldError("name")
                  setName(e.target.value)
                }}
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hq-phone">Telefon (WhatsApp)</Label>
              <Input
                id="hq-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="05xxxxxxxxx"
                value={phone}
                aria-invalid={bad.has("phone")}
                onChange={(e) => {
                  clearFieldError("phone")
                  setPhone(filterPhoneInput(e.target.value))
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hq-district">İstanbul ilçesi</Label>
            <Select
              name="district"
              value={district || null}
              onValueChange={(v) => {
                clearFieldError("district")
                setDistrict(v ?? "")
              }}
            >
              <SelectTrigger
                id="hq-district"
                aria-invalid={bad.has("district")}
                className={cn(bad.has("district") && "border-destructive")}
              >
                <SelectValue placeholder="İlçe seçin" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false} className="max-h-72">
                {ISTANBUL_ILCELER.map((ilce) => (
                  <SelectItem key={ilce} value={ilce}>
                    {ilce}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="hq-m2">Net m²</Label>
              <Input
                id="hq-m2"
                name="m2"
                inputMode="decimal"
                placeholder="örn. 85"
                value={m2}
                aria-invalid={bad.has("m2")}
                onChange={(e) => {
                  clearFieldError("m2")
                  setM2(filterM2Input(e.target.value))
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hq-ev">Ev tipi</Label>
              <Select
                name="evTipi"
                value={evTipi}
                onValueChange={(v) => {
                  clearFieldError("evTipi")
                  if (v) setEvTipi(v)
                }}
              >
                <SelectTrigger
                  id="hq-ev"
                  aria-invalid={bad.has("evTipi")}
                  className={cn(bad.has("evTipi") && "border-destructive")}
                >
                  <SelectValue placeholder="Ev tipi" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {EV_TIPLERI.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {envError ? (
            <p className="text-destructive text-sm" role="alert">
              WhatsApp için{" "}
              <code className="rounded bg-muted px-1 py-0.5">
                NEXT_PUBLIC_WHATSAPP_E164
              </code>{" "}
              tanımlı olmalıdır.
            </p>
          ) : null}

          <div className="flex flex-col gap-2">
            <Button type="submit" size="lg" className="w-full">
              Hızlı teklif al
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full"
              onClick={goDetailedQuote}
            >
              Detaylı teklif al
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
