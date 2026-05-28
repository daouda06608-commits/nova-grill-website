"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const menuCategories = [
  { id: "viandes", label: "Viandes", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%281%29-Kgn3Utn938eqPmg9q5B3EfPyjZK6AI.webp" },
  { id: "volailles", label: "Volailles", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%286%29-uviRMfNJGj5cY1rBX4Ustu5x7nhT1V.webp" },
  { id: "poissons", label: "Poissons", image: null },
  { id: "porc", label: "Porc", image: null },
  { id: "burgers", label: "Burgers", image: null },
  { id: "partager", label: "A Partager", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%288%29-tpnFsi9X44Qo8gI4DjCfQe9dHQceJX.webp" },
  { id: "accompagnements", label: "Accompagnements", image: null },
  { id: "cocktails", label: "Cocktails", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%2810%29-vKpPPqoSrJdKKeD7atKknKyLiIqbaN.webp" },
]

const menuItems: Record<string, { name: string; price: string; highlighted?: boolean; description?: string }[]> = {
  viandes: [
    { name: "Entrecôte grillée", price: "15 000F" },
    { name: "Côte de bœuf (2 pers.)", price: "28 000F", highlighted: true },
    { name: "Brochettes de bœuf", price: "10 000F" },
    { name: "Filet de bœuf", price: "18 000F" },
    { name: "Bavette grillée", price: "12 000F" },
  ],
  volailles: [
    { name: "1/2 Poulet Nova", price: "6 000F" },
    { name: "Poulet Nova", price: "11 000F" },
    { name: "Brochettes de poulet", price: "8 000F", highlighted: true },
    { name: "Choukouya de poulet", price: "8 000F" },
    { name: "Cuisse de poulet grillée", price: "7 000F" },
  ],
  poissons: [
    { name: "Poisson braisé", price: "12 000F" },
    { name: "Capitaine grillé", price: "15 000F", highlighted: true },
    { name: "Brochettes de crevettes", price: "14 000F" },
    { name: "Tilapia grillé", price: "10 000F" },
  ],
  porc: [
    { name: "Côtelettes de porc", price: "9 000F" },
    { name: "Travers de porc", price: "11 000F", highlighted: true },
    { name: "Brochettes de porc", price: "8 000F" },
  ],
  burgers: [
    { name: "Nova Burger Classic", price: "7 000F" },
    { name: "Nova Burger Cheese", price: "8 000F" },
    { name: "Nova Burger BBQ", price: "9 000F", highlighted: true },
    { name: "Nova Burger Double", price: "12 000F" },
  ],
  partager: [
    { name: "Plancha Mixte (4 pers.)", price: "45 000F", highlighted: true },
    { name: "Plancha Viandes (4 pers.)", price: "40 000F" },
    { name: "Plancha Mer (4 pers.)", price: "48 000F" },
    { name: "Assortiment Brochettes (6 pcs)", price: "25 000F" },
  ],
  accompagnements: [
    { name: "Frites maison", price: "2 500F" },
    { name: "Alloco", price: "2 000F" },
    { name: "Attiéké", price: "2 000F" },
    { name: "Salade verte", price: "3 000F" },
    { name: "Riz parfumé", price: "2 500F" },
  ],
  cocktails: [
    { name: "Fresh Nova", price: "10 000F", description: "Mezcal, menthe, basilic, citron, concombre" },
    { name: "Pornstar Martini", price: "10 000F", highlighted: true },
    { name: "Tequila Sour", price: "8 000F" },
    { name: "Gin Basilic", price: "8 000F" },
    { name: "Mojito Classic", price: "8 000F" },
  ],
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("viandes")
  const sectionRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)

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

  const activeItems = menuItems[activeCategory] || []
  const activeCategoryData = menuCategories.find(c => c.id === activeCategory)

  return (
    <section id="menu" ref={sectionRef} className="py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold text-foreground mb-4">
            Notre Menu
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground text-lg" style={{ animationDelay: "0.1s" }}>
            Des saveurs authentiques pour tous les goûts
          </p>
        </div>

        {/* Category Tabs */}
        <div 
          ref={tabsRef}
          className="animate-on-scroll opacity-0 flex overflow-x-auto gap-2 pb-4 mb-8 scrollbar-hide"
          style={{ animationDelay: "0.2s" }}
        >
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeCategory === category.id
                  ? "bg-primary text-white"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="animate-on-scroll opacity-0" style={{ animationDelay: "0.3s" }}>
          {/* Category Header with Image */}
          <div className="flex items-center gap-4 mb-6">
            {activeCategoryData?.image && (
              <div 
                className="w-16 h-16 rounded-lg bg-[#2a2a2a] bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: `url('${activeCategoryData.image}')` }}
              />
            )}
            <h3 className="text-2xl font-bold text-foreground">{activeCategoryData?.label}</h3>
          </div>

          {/* Items List */}
          <div className="space-y-4">
            {activeItems.map((item) => (
              <div
                key={item.name}
                className={cn(
                  "flex items-start justify-between p-4 rounded-lg transition-all",
                  item.highlighted 
                    ? "border-2 border-primary bg-primary/5" 
                    : "border border-border bg-card hover:border-primary/50"
                )}
              >
                <div>
                  <h4 className="font-medium text-foreground">
                    {item.name}
                    {item.highlighted && <span className="ml-2 text-primary">★</span>}
                  </h4>
                  {item.description && (
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  )}
                </div>
                <span className="text-primary font-bold text-lg">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
