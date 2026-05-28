"use client"

import { useEffect, useRef } from "react"
import { Flame, Users, Utensils, Clock } from "lucide-react"

const features = [
  {
    icon: Flame,
    title: "Grillades Authentiques",
    description: "Des viandes sélectionnées et grillées à la perfection",
  },
  {
    icon: Users,
    title: "Ambiance",
    description: "Un cadre chaleureux pour vos soirées entre amis",
  },
  {
    icon: Utensils,
    title: "Planchas à Partager",
    description: "Des plateaux généreux pour toute la famille",
  },
  {
    icon: Clock,
    title: "Ouvert Tard",
    description: "Profitez de nos services jusqu'à 01:00",
  },
]

export function WhySection() {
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
            Pourquoi Nova Grill ?
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground text-lg max-w-2xl mx-auto" style={{ animationDelay: "0.1s" }}>
            Une expérience culinaire authentique dans un cadre exceptionnel
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="animate-on-scroll opacity-0 text-center p-6"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-[#111] mb-3">{feature.title}</h3>
              <p className="text-[#666]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
