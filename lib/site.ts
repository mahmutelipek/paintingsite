/** Anchor id'leri — header linkleri ile birebir aynı olmalı */
export const SECTION_IDS = {
  hero: "hero",
  vaatler: "vaatler",
  hizmetler: "hizmetler",
  surec: "surec",
  projeler: "projeler",
  sss: "sss",
  cta: "cta",
  iletisim: "iletisim",
} as const

/** Sıra ve metinler sayfa bölümleriyle eşleşir */
export const NAV_LINKS = [
  { href: `#${SECTION_IDS.hizmetler}`, label: "Hizmetler" },
  { href: `#${SECTION_IDS.surec}`, label: "Süreç" },
  { href: `#${SECTION_IDS.projeler}`, label: "Projeler" },
] as const

/** İstanbul'un tüm ilçeleri (alfabetik) */
export const ISTANBUL_ILCELER = [
  "Adalar",
  "Arnavutköy",
  "Ataşehir",
  "Avcılar",
  "Bağcılar",
  "Bahçelievler",
  "Bakırköy",
  "Başakşehir",
  "Bayrampaşa",
  "Beşiktaş",
  "Beykoz",
  "Beylikdüzü",
  "Beyoğlu",
  "Büyükçekmece",
  "Çatalca",
  "Çekmeköy",
  "Esenler",
  "Esenyurt",
  "Eyüpsultan",
  "Fatih",
  "Gaziosmanpaşa",
  "Güngören",
  "Kadıköy",
  "Kağıthane",
  "Kartal",
  "Küçükçekmece",
  "Maltepe",
  "Pendik",
  "Sancaktepe",
  "Sarıyer",
  "Silivri",
  "Sultanbeyli",
  "Sultangazi",
  "Şile",
  "Şişli",
  "Tuzla",
  "Ümraniye",
  "Üsküdar",
  "Zeytinburnu",
] as const

export const EV_TIPLERI = [
  "1+1",
  "2+1",
  "3+1",
  "4+1",
  "Dubleks",
  "Ofis",
  "Diğer",
] as const

export function scrollToSection(hash: string) {
  const id = hash.replace(/^#/, "")
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: "smooth", block: "start" })
}
