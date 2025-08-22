"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Music, Heart, Film, MapPin, Sparkles, Users } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "About", href: "#about", icon: Heart },
    { name: "Music", href: "#music", icon: Music },
    { name: "Movies", href: "#movies", icon: Film },
    { name: "Tours", href: "#tours", icon: MapPin },
    { name: "Fashion", href: "#fashion", icon: Sparkles },
    { name: "Fan Zone", href: "#fanzone", icon: Users },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-black/90 backdrop-blur-xl shadow-2xl neon-border-flow" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection("#hero")}
              className="text-2xl font-serif font-bold text-gradient neon-glow hover:neon-pulse transition-all duration-300 glitch-text multi-layer-hover"
              data-text="DUA'S WORLD ✨"
            >
              DUA'S WORLD ✨
            </button>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-primary/20 hover:shadow-lg hover:shadow-primary/25 transition-all duration-500 multi-layer-hover stagger-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Icon className="h-4 w-4 particle-float" style={{ animationDelay: `${index * 0.2}s` }} />
                    <span className="text-wave" style={{ animationDelay: `${index * 0.1}s` }}>
                      {item.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="hidden md:block">
            <Button className="multi-layer-hover holographic text-white font-semibold px-6 py-2 rounded-full pulse-beat transition-all duration-500">
              Join Fan Club
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-md border-b border-primary/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-base font-medium text-white/90 hover:text-white hover:bg-primary/20 transition-all duration-500"
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </button>
              )
            })}
            <div className="px-4 py-3">
              <Button className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 rounded-full">
                Join Fan Club
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
