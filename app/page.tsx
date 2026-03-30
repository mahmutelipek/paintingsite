import { SiteHeader } from "@/components/landing/site-header"
import { HeroSection } from "@/components/landing/hero-section"
import { PromisesSection } from "@/components/landing/promises-section"
import { ServicesSection } from "@/components/landing/services-section"
import { ProcessSection } from "@/components/landing/process-section"
import { ProjectsSection } from "@/components/landing/projects-section"
import { FaqSection } from "@/components/landing/faq-section"
import { CtaSection } from "@/components/landing/cta-section"
import { SiteFooter } from "@/components/landing/site-footer"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <PromisesSection />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
