import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SECTION_IDS } from "@/lib/site"

const FAQ = [
  {
    q: "Keşif ücretli mi?",
    a: "İlk dijital keşif ve ön teklif ücretsizdir. Yerinde ölçüm gerekiyorsa ayrıca bilgilendirilirsiniz.",
  },
  {
    q: "Hangi marka boyaları kullanıyorsunuz?",
    a: "Jotun, Filli Boya ve benzeri bilinen markalarla çalışıyoruz; merdiven altı ürün kullanılmaz.",
  },
  {
    q: "Uygulama ne kadar sürer?",
    a: "m², mekan durumu ve hava koşullarına göre değişir; net takvim teklifte paylaşılır.",
  },
  {
    q: "Ödeme nasıl yapılıyor?",
    a: "Teklif onayından sonra net ödeme planı yazılı paylaşılır; genelde avans ve iş bitiminde kapanış olarak kurgulanır.",
  },
  {
    q: "Mobilyalar ve zemin korunuyor mu?",
    a: "Evet. Maskeleme, örtü ve yüzey hazırlığı işin parçasıdır; detay kapsamı teklif notlarında netleştirilir.",
  },
  {
    q: "İstanbul dışına hizmet veriyor musunuz?",
    a: "Şu an odak İstanbul il sınırları içindedir; farklı lokasyon talepleri değerlendirmeye bağlıdır.",
  },
] as const

export function FaqSection() {
  return (
    <section
      id={SECTION_IDS.sss}
      className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-16"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="font-heading mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
          Sıkça sorulan sorular
        </h2>
        <Accordion className="w-full" defaultValue={["faq-0"]}>
          {FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground pb-1 text-sm leading-relaxed">
                  {item.a}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
