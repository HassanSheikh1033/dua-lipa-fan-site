import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

// Images
import st from '../../assets/st.webp'
import red from '../../assets/redc.webp'
import award from '../../assets/award.webp'
import stage from '../../assets/stage.jpg'

export default function FashionSection() {
  const fashionStyles = [
    { title: "Red Carpet Glamour", image: red },
    { title: "Street Style Queen", image: st },
    { title: "Stage Outfits", image: stage },
    { title: "Award Show Looks", image: award },
  ]

  return (
    <section id="fashion" className="py-20 px-4 animate-on-scroll">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient">Fashion Icon</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {fashionStyles.map((style, index) => (
            <Card
              key={index}
              className="group cursor-pointer hover:scale-105 transition-transform border-2 hover:border-accent"
            >
              <CardContent className="p-4">
                <Image
                  src={style.image}
                  alt={style.title}
                  className="w-full h-[400px] rounded-lg mb-4 object-cover"
                  // width={300}
                  // height={200}
                />
                <h3 className="text-lg font-bold text-center">{style.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
