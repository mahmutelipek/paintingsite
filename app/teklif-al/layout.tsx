import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Teklif Al | Papera Paint",
  description:
    "Detaylı bilgilerinizi paylaşın; WhatsApp üzerinden net boya teklifi için iletişime geçelim.",
}

export default function TeklifAlLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
