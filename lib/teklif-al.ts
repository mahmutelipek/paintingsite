/** Detaylı teklif sayfası rotası */
export const TEKLIF_AL_PATH = "/teklif-al" as const

export type QuotePrefill = {
  name: string
  phone: string
  district: string
  m2: string
  evTipi: string
}

export function quotePrefillToSearchParams(p: Partial<QuotePrefill>): string {
  const params = new URLSearchParams()
  const entries: [keyof QuotePrefill, string][] = [
    ["name", p.name ?? ""],
    ["phone", p.phone ?? ""],
    ["district", p.district ?? ""],
    ["m2", p.m2 ?? ""],
    ["evTipi", p.evTipi ?? ""],
  ]
  for (const [key, val] of entries) {
    if (val.trim()) params.set(key, val.trim())
  }
  const qs = params.toString()
  return qs ? `?${qs}` : ""
}

export function parseQuotePrefill(
  searchParams: URLSearchParams
): QuotePrefill {
  return {
    name: searchParams.get("name")?.trim() ?? "",
    phone: searchParams.get("phone")?.trim() ?? "",
    district: searchParams.get("district")?.trim() ?? "",
    m2: searchParams.get("m2")?.trim() ?? "",
    evTipi: searchParams.get("evTipi")?.trim() ?? "",
  }
}
