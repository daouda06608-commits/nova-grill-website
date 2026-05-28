"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Flame, Users, Utensils, ArrowRight } from "lucide-react"

const specialties = [
  {
    icon: Flame,
    title: "Choukouya",
    description: "Viandes grillées à la perfection",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%281%29-Kgn3Utn938eqPmg9q5B3EfPyjZK6AI.webp",
  },
  {
    icon: Users,
    title: "Planchas",
    description: "Plateaux à partager en famille",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%288%29-tpnFsi9X44Qo8gI4DjCfQe9dHQceJX.webp",
  },
  {
    icon: Utensils,
    title: "Brochettes",
    description: "Fraîcheur et qualité garanties",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%284%29-fW2xSye0UTJSw2NTpQStjjmHhQBp2y.webp",
  },
]

export function SpecialtiesSection() {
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

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold text-[#111] mb-4">
            Nos Spécialités
          </h2>
          <p className="animate-on-scroll opacity-0 text-[#666] text-lg max-w-2xl mx-auto" style={{ animationDelay: "0.1s" }}>
            Découvrez nos plats signatures préparés avec passion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {specialties.map((specialty, index) => (
            <div
              key={specialty.title}
              className="animate-on-scroll opacity-0 group relative overflow-hidden rounded-2xl h-80 cursor-pointer"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-[#2a2a2a] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${specialty.image}')` }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-accent/60 to-transparent opacity-80" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center text-white">
                <div className="mb-3">
                  <specialty.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{specialty.title}</h3>
                <p className="text-white/90">{specialty.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
            <Link href="#menu">
              Voir le Menu Complet
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
