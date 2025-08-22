import { Button } from "@/components/ui/button"
import { Sparkles, Star } from "lucide-react"
import ft from '../../assets/footer.jpg'
import Image from "next/image"

export default function CTASection() {
  return (
    <section className="py-20 px-4 gradient-disco animate-on-scroll relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <Image
            src={ft}
            alt="Disco Dance Floor"
            className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
          />
        </div>
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 neon-glow">
          Join the Dua Lipa Fan Resistance 💜
        </h2>
        <p className="text-xl text-white/90 mb-8">
          Stay updated with the latest news, exclusive content, and connect with fans worldwide!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 pulse-beat">
            <Sparkles className="mr-2 h-5 w-5" />
            Follow on Instagram
          </Button>
          <Button size="lg" variant="secondary" className="bg-primary/20 text-white border-white hover:bg-primary/30">
            <Star className="mr-2 h-5 w-5" />
            Subscribe to Newsletter
          </Button>
        </div>
      </div>

      {/* Floating Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full float opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </section>
  )
}
