import { Button } from "@/components/ui/button"
import { Phone, MapPin } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
          Prêt à découvrir Nova Grill ?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Réservez votre table ou passez nous voir directement. Nous vous accueillons tous les jours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
            <a href="tel:+2250714687325">
              <Phone className="w-4 h-4 mr-2" />
              07 14 68 73 25
            </a>
          </Button>
          <Button 
            asChild 
            size="lg" 
            variant="secondary" 
            className="bg-secondary hover:bg-secondary/80 text-white rounded-full px-8"
          >
            <a
              href="https://www.google.com/maps/search/Les+Oscars+2+Plateaux+Abidjan"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Nous Localiser
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
