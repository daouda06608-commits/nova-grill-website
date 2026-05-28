import Link from "next/link"
import { Star, Phone, MapPin, Clock } from "lucide-react"

const quickLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  const isOpen = () => {
    const now = new Date()
    const hours = now.getHours()
    return hours >= 18 || hours < 1
  }

  return (
    <footer className="bg-[#0a0a0a] border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div>
            <Link href="#accueil" className="inline-flex items-center gap-1 mb-4">
              <span className="text-2xl font-bold text-white">NOVA</span>
              <span className="text-2xl font-bold text-primary">GRILL</span>
            </Link>
            <p className="text-muted-foreground mb-4">
              {"L'excellence de la grillade à Abidjan. Une expérience culinaire unique dans un cadre exceptionnel."}
            </p>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">5.0 (5 avis)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Liens Rapides</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+2250714687325"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  07 14 68 73 25
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/Les+Oscars+2+Plateaux+Abidjan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Les Oscars, 2 Plateaux, Abidjan
                </a>
              </li>

            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Horaires</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Lundi - Dimanche</span>
              </div>
              <p className="text-muted-foreground">{"Jusqu'à 01:00"}</p>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isOpen() ? "bg-green-500" : "bg-red-500"}`} />
                <span className={`text-sm ${isOpen() ? "text-green-500" : "text-red-500"}`}>
                  {isOpen() ? "Ouvert maintenant" : "Fermé"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © 2026 Nova Grill Abidjan. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
