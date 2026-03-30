"use client"

import { FormEvent, useEffect, useMemo, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ImagePlusIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  filterM2Input,
  filterPhoneInput,
  type QuoteCoreField,
  validateQuoteCoreFields,
} from "@/lib/quote-form"
import { EV_TIPLERI, ISTANBUL_ILCELER } from "@/lib/site"
import { parseQuotePrefill } from "@/lib/teklif-al"
import { cn } from "@/lib/utils"

const waRaw = process.env.NEXT_PUBLIC_WHATSAPP_E164 ?? ""
const waDigits = waRaw.replace(/\D/g, "")

const MAX_PHOTOS = 5
const MAX_MB_EACH = 8

function todayISODateLocal() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

function buildWhatsAppDetailedMessage(payload: {
  name: string
  phone: string
  district: string
  m2: string
  evTipi: string
  address: string
  preferredDate: string
  notes: string
  photoCount: number
}) {
  const lines = [
    "*Detaylı teklif — Papera Paint*",
    `Ad Soyad: ${payload.name}`,
    `Telefon: ${payload.phone}`,
    `İlçe: ${payload.district}`,
    `Net m²: ${payload.m2}`,
    `Ev tipi: ${payload.evTipi}`,
    `Adres / konum: ${payload.address || "-"}`,
    `Tercih edilen tarih: ${payload.preferredDate || "-"}`,
    `Notlar: ${payload.notes || "-"}`,
    payload.photoCount > 0
      ? `Fotoğraf: ${payload.photoCount} dosya seçildi — lütfen görselleri bu WhatsApp sohbetinde de paylaşın.`
      : "Fotoğraf: gönderilmedi (isterseniz sohbette ekleyin).",
  ]
  return lines.join("\n")
}

export function QuoteRequestForm() {
  const searchParams = useSearchParams()
  const spKey = searchParams.toString()
  const minDate = useMemo(() => todayISODateLocal(), [])

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [district, setDistrict] = useState("")
  const [m2, setM2] = useState("")
  const [evTipi, setEvTipi] = useState("")
  const [address, setAddress] = useState("")
  const [preferredDate, setPreferredDate] = useState("")
  const [notes, setNotes] = useState("")
  const [photos, setPhotos] = useState<File[]>([])
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [invalidFields, setInvalidFields] = useState<QuoteCoreField[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  function touchField(f: QuoteCoreField) {
    setSubmitError(null)
    setInvalidFields((prev) => prev.filter((x) => x !== f))
  }

  useEffect(() => {
    const p = parseQuotePrefill(new URLSearchParams(spKey))
    setName(p.name)
    setPhone(filterPhoneInput(p.phone))
    setDistrict(
      p.district && ISTANBUL_ILCELER.includes(p.district as (typeof ISTANBUL_ILCELER)[number])
        ? p.district
        : ""
    )
    setM2(filterM2Input(p.m2))
    setEvTipi(
      p.evTipi && EV_TIPLERI.includes(p.evTipi as (typeof EV_TIPLERI)[number])
        ? p.evTipi
        : ""
    )
  }, [spKey])

  useEffect(() => {
    const urls = photos.map((f) => URL.createObjectURL(f))
    setPreviewUrls(urls)
    return () => urls.forEach((u) => URL.revokeObjectURL(u))
  }, [photos])

  const missingEnv = useMemo(
    () => waDigits.length < 10 || waDigits.length > 15,
    []
  )

  function onFilesChange(e: React.ChangeEvent<HTMLInputElement>) {
    const list = e.target.files
    if (!list?.length) return
    const next: File[] = [...photos]
    for (const file of Array.from(list)) {
      if (!file.type.startsWith("image/")) continue
      if (file.size > MAX_MB_EACH * 1024 * 1024) continue
      if (next.length >= MAX_PHOTOS) break
      next.push(file)
    }
    setPhotos(next)
    e.target.value = ""
  }

  function removePhoto(index: number) {
    setPhotos((prev) => prev.filter((_, i) => i !== index))
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitError(null)
    const core = { name, phone, district, m2, evTipi }
    const bad = validateQuoteCoreFields(core)
    setInvalidFields(bad)
    if (bad.length > 0) {
      setSubmitError(
        "Zorunlu alanları doldurun: ad soyad, telefon (en az 10 rakam), ilçe, net m², ev tipi."
      )
      return
    }
    if (missingEnv) {
      setSubmitError(
        "Gönderim için ortamda geçerli bir NEXT_PUBLIC_WHATSAPP_E164 (örn. 905551234567) tanımlanmalıdır."
      )
      return
    }
    const text = buildWhatsAppDetailedMessage({
      name: name.trim(),
      phone: filterPhoneInput(phone),
      district,
      m2: filterM2Input(m2),
      evTipi,
      address: address.trim(),
      preferredDate,
      notes: notes.trim(),
      photoCount: photos.length,
    })
    const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const bad = new Set(invalidFields)

  return (
    <form className="flex flex-col gap-6" onSubmit={onSubmit}>
      <p className="text-muted-foreground text-sm leading-relaxed">
        Ad soyad, telefon, ilçe, net m² ve ev tipi zorunludur. Adres, tarih,
        notlar ve fotoğraflar opsiyoneldir.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="qf-name">Ad Soyad</Label>
          <Input
            id="qf-name"
            name="name"
            placeholder="Adınız soyadınız"
            value={name}
            aria-invalid={bad.has("name")}
            onChange={(e) => {
              touchField("name")
              setName(e.target.value)
            }}
            autoComplete="name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="qf-phone">Telefon (WhatsApp)</Label>
          <Input
            id="qf-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="05xxxxxxxxx"
            value={phone}
            aria-invalid={bad.has("phone")}
            onChange={(e) => {
              touchField("phone")
              setPhone(filterPhoneInput(e.target.value))
            }}
            autoComplete="tel"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="qf-district">İstanbul ilçesi</Label>
        <Select
          name="district"
          value={district || null}
          onValueChange={(v) => {
            touchField("district")
            setDistrict(v ?? "")
          }}
        >
          <SelectTrigger
            id="qf-district"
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
          <Label htmlFor="qf-m2">Net m²</Label>
          <Input
            id="qf-m2"
            name="m2"
            inputMode="decimal"
            placeholder="örn. 85"
            value={m2}
            aria-invalid={bad.has("m2")}
            onChange={(e) => {
              touchField("m2")
              setM2(filterM2Input(e.target.value))
            }}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="qf-ev">Ev tipi</Label>
          <Select
            name="evTipi"
            value={evTipi || null}
            onValueChange={(v) => {
              touchField("evTipi")
              setEvTipi(v ?? "")
            }}
          >
            <SelectTrigger
              id="qf-ev"
              aria-invalid={bad.has("evTipi")}
              className={cn(bad.has("evTipi") && "border-destructive")}
            >
              <SelectValue placeholder="Ev tipi seçin" />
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

      <div className="space-y-2">
        <Label htmlFor="qf-address">Adres / mahalle (opsiyonel)</Label>
        <Textarea
          id="qf-address"
          name="address"
          placeholder="Sokak, bina, kat bilgisi…"
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="qf-date">Tercih edilen tarih (opsiyonel)</Label>
        <Input
          id="qf-date"
          name="preferredDate"
          type="date"
          min={minDate}
          value={preferredDate}
          onChange={(e) => setPreferredDate(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="qf-notes">Ek notlar (opsiyonel)</Label>
        <Textarea
          id="qf-notes"
          name="notes"
          placeholder="Renk tercihi, mevcut durum, özel istekler…"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Fotoğraflar (opsiyonel, en fazla {MAX_PHOTOS})</Label>
        <p className="text-muted-foreground text-xs">
          JPG, PNG vb. Her dosya en fazla {MAX_MB_EACH} MB. Mesajda adet
          yazılır; dosyaları WhatsApp sohbetinde ayrıca paylaşın.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={onFilesChange}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-input bg-muted/30 hover:bg-muted/50 flex min-h-32 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-6 text-center text-sm transition-colors"
          )}
        >
          <ImagePlusIcon className="text-muted-foreground size-8" />
          <span className="font-medium">Görsel ekle</span>
          <span className="text-muted-foreground text-xs">
            {photos.length} / {MAX_PHOTOS} seçili
          </span>
        </button>
        {previewUrls.length > 0 ? (
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {previewUrls.map((src, i) => (
              <li
                key={src}
                className="border-border/80 bg-muted/20 relative aspect-square overflow-hidden rounded-lg border"
              >
                <img
                  src={src}
                  alt={photos[i]?.name ?? `Önizleme ${i + 1}`}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(i)}
                  className="bg-background/90 text-foreground absolute top-1 right-1 flex size-7 items-center justify-center rounded-md shadow-sm ring-1 ring-foreground/10"
                  aria-label="Kaldır"
                >
                  <XIcon className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {submitError ? (
        <p className="text-destructive text-sm" role="alert">
          {submitError}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full">
        Teklif için gönder
      </Button>
    </form>
  )
}
