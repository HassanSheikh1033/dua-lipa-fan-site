"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Play, Heart, Sparkles } from "lucide-react"
import hero from '../../assets/hero.png'
import Image from "next/image"

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll(".stagger-child")
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add("stagger-fade-in")
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll(".parallax-element")

      parallaxElements.forEach((element, index) => {
        const speed = 0.5 + index * 0.1
        const yPos = -(scrolled * speed)
        ;(element as HTMLElement).style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden liquid-bg"
    >
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 morphing-blob holographic opacity-20 parallax-element"></div>
        <div
          className="absolute top-40 right-32 w-24 h-24 morphing-blob holographic opacity-15 parallax-element"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-40 h-40 morphing-blob holographic opacity-10 parallax-element"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="mb-8 relative stagger-child perspective-card">
          <div className="card-inner relative inline-block multi-layer-hover">
            <Image
              src={hero}
              alt="Dua Lipa Retro Portrait"
              className="w-80 h-80 mx-auto rounded-full border-4 neon-border-flow shadow-2xl disco-ball-reflect"
            />
            <div className="absolute -inset-8 rounded-full border-2 border-dashed border-primary/40 disco-spin"></div>
            <div
              className="absolute -inset-12 rounded-full border border-dotted border-secondary/30 disco-spin"
              style={{ animationDirection: "reverse", animationDuration: "4s" }}
            ></div>

            {[...Array(12)].map((_, i) => (
              <Sparkles
                key={i}
                className="absolute w-4 h-4 text-accent particle-float"
                style={{
                  top: `${20 + Math.sin(i * 0.5) * 60}%`,
                  left: `${20 + Math.cos(i * 0.5) * 60}%`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="stagger-child">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            <span className="block glitch-text" data-text="WELCOME TO">
              WELCOME TO
            </span>
            <span className="block text-gradient neon-pulse  text-wave">DUA'S WORLD</span>
          </h1>
        </div>

        <div className="stagger-child">
          <p className="text-xl md:text-3xl text-white/90 mb-4 font-semibold neon-glow-blue ">
            Future Nostalgia Lives Here
          </p>
        </div>

        <div className="stagger-child">
          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Step into the retro-pop universe where disco meets the future
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-16 stagger-child">
          <Button
            size="lg"
            className="multi-layer-hover bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-accent text-white font-semibold px-8 py-4 rounded-full text-lg pulse-beat transition-all duration-500"
          >
            <Play className="mr-3 h-6 w-6" />
            Explore Music
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="multi-layer-hover neon-border-flow text-accent hover:bg-accent hover:text-black font-semibold px-8 py-4 rounded-full text-lg transition-all duration-500 bg-transparent"
          >
            <Heart className="mr-3 h-6 w-6" />
            Join Fan Club
          </Button>
        </div>
      </div>

      <div className="absolute bottom-20 left-10 flex gap-3 stagger-child">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="w-3 holographic rounded-full pulse-beat shadow-lg shadow-primary/50 parallax-element"
            style={{
              height: `${Math.random() * 60 + 30}px`,
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute morphing-blob particle-float parallax-element"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              background: `hsl(${Math.random() * 60 + 300}, 100%, 70%)`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-30 parallax-element">
        <div
          className="w-full h-full holographic"
          style={{
            backgroundImage: `
              linear-gradient(rgba(213, 0, 109, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 191, 255, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            transform: "perspective(500px) rotateX(60deg)",
          }}
        />
      </div>
    </section>
  )
}




