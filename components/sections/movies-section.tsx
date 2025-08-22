import { Card, CardContent } from "@/components/ui/card"
import { Film, Music } from "lucide-react"
import barbie from '../../assets/barbie.webp'
import Image from "next/image"
import music from '../../assets/musicv.jpg'

export default function MoviesSection() {
  return (
    <section id="movies" className="py-20 px-4 animate-on-scroll">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient">On Screen</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="group cursor-pointer hover:scale-105 transition-transform border-2 hover:border-accent">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Film className="h-8 w-8 text-accent" />
                <h3 className="text-2xl font-bold">Barbie (2023)</h3>
              </div>
              <Image
                src={barbie}
                alt="Dua Lipa in Barbie"
                className="w-full rounded-lg mb-4"
              />
              <p className="text-muted-foreground">
                Dua Lipa brought her star power to the biggest movie of 2023, contributing to both the soundtrack and
                making a memorable appearance.
              </p>
            </CardContent>
          </Card>
          <Card className="group cursor-pointer hover:scale-105 transition-transform border-2 hover:border-secondary">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Music className="h-8 w-8 text-secondary" />
                <h3 className="text-2xl font-bold">Music Videos</h3>
              </div>
              <Image
                src={music}
                alt="Dua Lipa Music Videos"
                className="w-full rounded-lg mb-4"
              />
              <p className="text-muted-foreground">
                From "Levitating" to "Don't Start Now", her music videos are visual masterpieces that define modern pop
                culture.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
