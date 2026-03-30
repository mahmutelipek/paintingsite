import { SECTION_IDS } from "@/lib/site"

const STEPS = [
  {
    n: "01",
    title: "Dijital keşif",
    body: "Form verilerine göre anında maliyet hesabı yapılır ve size iletilir.",
  },
  {
    n: "02",
    title: "Hazırlık & maskeleme",
    body: "Parkeler, süpürgelikler ve mobilyalar örtülerle korunur; prizler bantlanır.",
  },
  {
    n: "03",
    title: "Uygulama",
    body: "Seçtiğiniz markanın (Jotun, Filli vb.) boyasıyla uzman ekip işe başlar.",
  },
  {
    n: "04",
    title: "Kontrol & teslim",
    body: "Boya kuruduktan sonra bantlar sökülür, mekan temiz şekilde teslim edilir.",
  },
] as const

export function ProcessSection() {
  return (
    <section
      id={SECTION_IDS.surec}
      className="scroll-mt-20 border-y border-border/60 bg-primary/5 py-14 sm:scroll-mt-24 sm:py-16"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="bg-card border-border/80 mb-2 inline-flex rounded-full border px-3 py-1">
          <span className="text-primary text-xs font-semibold uppercase tracking-wider">
            Süreç
          </span>
        </div>
        <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
          Nasıl yapıyoruz?
        </h2>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          Dijital keşiften teslime: her adım protokole bağlı, şeffaf takip.
        </p>
        <ul className="mt-8 flex flex-col gap-4">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="border-border/80 bg-card rounded-2xl border p-5 shadow-sm"
            >
              <p className="text-primary font-mono text-sm font-semibold">
                {s.n}
              </p>
              <p className="font-heading mt-1 text-lg font-bold">{s.title}</p>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {s.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
