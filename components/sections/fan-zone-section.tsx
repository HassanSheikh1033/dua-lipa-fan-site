import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users } from "lucide-react"
import fanart from '../../assets/fanart.webp'
import Image from "next/image"
import com from '../../assets/com.jpeg'

export default function FanZoneSection() {
  return (
    <section id="fanzone" className="py-20 px-4 animate-on-scroll">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient">Fan Zone</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Heart className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Fan Art Gallery</h3>
              </div>
              <Image
                src={fanart}
                alt="Fan Art Gallery"
                className="w-full h-[500px] rounded-lg mb-4"
              />
              <p className="text-muted-foreground mb-4">
                Amazing artwork from talented fans around the world celebrating Dua's impact.
              </p>
              <Button variant="outline" className="w-full bg-transparent">
                View Gallery
              </Button>
            </CardContent>
          </Card>
          <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Users className="h-8 w-8 text-secondary" />
                <h3 className="text-2xl font-bold">Community</h3>
              </div>
              <Image src={com} alt="Fan Community" className="w-full rounded-lg mb-4" />
              <p className="text-muted-foreground mb-4">
                Connect with fellow fans, share memories, and celebrate our love for Dua together.
              </p>
              <Button variant="outline" className="w-full bg-transparent">
                Join Community
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}







