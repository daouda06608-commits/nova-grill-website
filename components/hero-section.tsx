"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, Phone } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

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

    const elements = heroRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="accueil"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-[#1a1a1a]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed-0M6yIMd41iQr348UBj8nuAZn4AjExC.webp')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 
          className="animate-on-scroll opacity-0 text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance"
          style={{ animationDelay: "0.2s" }}
        >
          {"Découvrez l'Excellence de la Grillade à Abidjan"}
        </h1>
        <p 
          className="animate-on-scroll opacity-0 text-lg md:text-xl text-white/80 mb-10 text-pretty"
          style={{ animationDelay: "0.4s" }}
        >
          Une expérience culinaire unique au cœur de la ville
        </p>
        <div 
          className="animate-on-scroll opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: "0.6s" }}
        >
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-base">
            <Link href="#menu">
              Découvrir le Menu
              <ChevronDown className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          <Button 
            asChild 
            size="lg" 
            variant="secondary" 
            className="bg-secondary hover:bg-secondary/80 text-white rounded-full px-8 py-6 text-base"
          >
            <a href="tel:+2250714687325">
              <Phone className="w-4 h-4 mr-2" />
              Nous Appeler
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
