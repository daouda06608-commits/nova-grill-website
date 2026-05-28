import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { WhySection } from "@/components/why-section"
import { SpecialtiesSection } from "@/components/specialties-section"
import { MenuSection } from "@/components/menu-section"
import { GallerySection } from "@/components/gallery-section"
import { CTASection } from "@/components/cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function NovaGrillPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <WhySection />
      <SpecialtiesSection />
      <MenuSection />
      <GallerySection />
      <CTASection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
