"use client"

import { useEffect, useRef, useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const galleryImages = [
  {
    id: 1,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed-0M6yIMd41iQr348UBj8nuAZn4AjExC.webp",
    alt: "Nova Grill - Terrasse extérieure avec enseigne NOVA",
  },
  {
    id: 2,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%282%29-1L7ZmNAAyV8OoYfEyrECKdSyurY55L.webp",
    alt: "Nova Grill - Salle intérieure avec décoration élégante",
  },
  {
    id: 3,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%283%29-JN0YNyL87RF904OXWgP1W3jDu9IEif.webp",
    alt: "Nova Grill - Salle principale avec écran",
  },
  {
    id: 4,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%285%29-IyAH3sH8GuQm2w0VDM8VIpozfRPyeh.webp",
    alt: "Nova Grill - Enseigne lumineuse NOVA",
  },
  {
    id: 5,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%289%29-tfLK04AC7sIXchHuInTYKooUrWNOW5.webp",
    alt: "Nova Grill - Entrée du restaurant avec jardin",
  },
  {
    id: 6,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%2810%29-vKpPPqoSrJdKKeD7atKknKyLiIqbaN.webp",
    alt: "Nova Grill - Espace lounge avec cocktails",
  },
  {
    id: 7,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%281%29-Kgn3Utn938eqPmg9q5B3EfPyjZK6AI.webp",
    alt: "Nova Grill - Viande grillée aux légumes",
  },
  {
    id: 8,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%284%29-fW2xSye0UTJSw2NTpQStjjmHhQBp2y.webp",
    alt: "Nova Grill - Brochettes avec accompagnements",
  },
  {
    id: 9,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%286%29-uviRMfNJGj5cY1rBX4Ustu5x7nhT1V.webp",
    alt: "Nova Grill - Brochettes de poulet et alloco",
  },
  {
    id: 10,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%288%29-tpnFsi9X44Qo8gI4DjCfQe9dHQceJX.webp",
    alt: "Nova Grill - Table servie avec plats et cocktails",
  },
  {
    id: 11,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%287%29-A6BfpwKrECW2gZMam71T6HUCRb15Hl.webp",
    alt: "Nova Grill - Boissons et rafraîchissements",
  },
  {
    id: 12,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%2810%29-vKpPPqoSrJdKKeD7atKknKyLiIqbaN.webp",
    alt: "Nova Grill - Ambiance lounge",
  },
]

export function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return
      if (e.key === "Escape") setLightboxOpen(false)
      if (e.key === "ArrowLeft") navigatePrev()
      if (e.key === "ArrowRight") navigateNext()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [lightboxOpen, currentImageIndex])

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = ""
  }

  const navigatePrev = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))
  }

  const navigateNext = () => {
    setCurrentImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))
  }

  return (
    <>
      <section id="galerie" ref={sectionRef} className="py-20 md:py-28 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold text-foreground mb-4">
              Notre Galerie
            </h2>
            <p className="animate-on-scroll opacity-0 text-muted-foreground text-lg" style={{ animationDelay: "0.1s" }}>
              {"Découvrez l'ambiance Nova Grill en images"}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={image.id}
                onClick={() => openLightbox(index)}
                className={cn(
                  "animate-on-scroll opacity-0 relative aspect-square rounded-lg overflow-hidden group cursor-pointer",
                  "bg-[#2a2a2a]"
                )}
                style={{ animationDelay: `${0.1 + index * 0.05}s` }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${image.src}')` }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Fermer"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation */}
          <button
            className="absolute left-4 p-2 text-white/80 hover:text-white transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigatePrev()
            }}
            aria-label="Image précédente"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <button
            className="absolute right-4 p-2 text-white/80 hover:text-white transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigateNext()
            }}
            aria-label="Image suivante"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          {/* Image */}
          <div
            className="max-w-4xl max-h-[80vh] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              className="w-full h-[70vh] bg-[#2a2a2a] rounded-lg bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url('${galleryImages[currentImageIndex].src}')` }}
            />
            <p className="text-center text-white/60 mt-4">
              {currentImageIndex + 1} / {galleryImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
