import { Card, CardContent } from "@/components/ui/card"
import about from '../../assets/about.webp'
import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 animate-on-scroll">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient">About Dua</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src={about}
              alt="Dua Lipa Career Timeline"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
          <div className="space-y-6">
            <Card className="bg-card border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-primary">Pop Icon</h3>
                <p className="text-muted-foreground">
                  From London to global stardom, Dua Lipa has redefined pop music with her unique blend of disco, pop,
                  and electronic sounds.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-secondary">Grammy Winner</h3>
                <p className="text-muted-foreground">
                  Multiple Grammy Awards, BRIT Awards, and countless chart-toppers have cemented her place in music
                  history.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card border-2 border-accent/20 hover:border-accent/40 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-accent">Cultural Force</h3>
                <p className="text-muted-foreground">
                  Beyond music, she's a fashion icon, actress, and advocate for important social causes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
