import type { QuotePrefill } from "@/lib/teklif-al"

/** WhatsApp / TR için: yalnızca rakamlar, en fazla 15 hane */
export function filterPhoneInput(raw: string): string {
  return raw.replace(/\D/g, "").slice(0, 15)
}

/** Net m²: rakam ve tek ondalık ayırıcı (. veya , → .) */
export function filterM2Input(raw: string): string {
  let t = raw.replace(/,/g, ".")
  t = t.replace(/[^\d.]/g, "")
  const i = t.indexOf(".")
  if (i === -1) return t
  const head = t.slice(0, i + 1)
  const tail = t.slice(i + 1).replace(/\./g, "")
  return head + tail
}

export type QuoteCoreField = keyof Pick<
  QuotePrefill,
  "name" | "phone" | "district" | "m2" | "evTipi"
>

const PHONE_MIN_DIGITS = 10

export function validateQuoteCoreFields(p: QuotePrefill): QuoteCoreField[] {
  const bad: QuoteCoreField[] = []
  if (!p.name.trim()) bad.push("name")
  const digits = filterPhoneInput(p.phone)
  if (digits.length < PHONE_MIN_DIGITS) bad.push("phone")
  if (!p.district.trim()) bad.push("district")
  const m = filterM2Input(p.m2).trim()
  if (!m || !/\d/.test(m)) bad.push("m2")
  if (!p.evTipi.trim()) bad.push("evTipi")
  return bad
}

export function buildQuickQuoteWhatsAppMessage(p: QuotePrefill): string {
  const lines = [
    "*Hızlı teklif — Papera Paint*",
    `Ad Soyad: ${p.name.trim()}`,
    `Telefon: ${filterPhoneInput(p.phone)}`,
    `İlçe: ${p.district}`,
    `Net m²: ${filterM2Input(p.m2)}`,
    `Ev tipi: ${p.evTipi}`,
  ]
  return lines.join("\n")
}
