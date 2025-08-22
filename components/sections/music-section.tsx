"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play } from "lucide-react"

export default function MusicSection() {
  const albums = [
    { 
      title: "New Rules", 
      year: "2017", 
      image: "https://img.youtube.com/vi/k2qgadSvNyU/hqdefault.jpg", 
      link: "https://www.youtube.com/watch?v=k2qgadSvNyU" 
    },
    { 
      title: "IDGAF", 
      year: "2018", 
      image: "https://img.youtube.com/vi/Mgfe5tIwOj0/hqdefault.jpg", 
      link: "https://www.youtube.com/watch?v=Mgfe5tIwOj0" 
    },
   
    { 
      title: "Don't Start Now", 
      year: "2019", 
      image: "https://img.youtube.com/vi/oygrmJFKYZY/hqdefault.jpg", 
      link: "https://www.youtube.com/watch?v=oygrmJFKYZY" 
    },
    { 
      title: "Levitating (feat. DaBaby)", 
      year: "2020", 
      image: "https://img.youtube.com/vi/TUVcZfQe-Kw/hqdefault.jpg", 
      link: "https://www.youtube.com/watch?v=TUVcZfQe-Kw" 
    },
    { 
      title: "Physical", 
      year: "2020", 
      image: "https://img.youtube.com/vi/9HDEHj2yzew/hqdefault.jpg", 
      link: "https://www.youtube.com/watch?v=9HDEHj2yzew" 
    },
   
    { 
      title: "Love Again", 
      year: "2021", 
      image: "https://img.youtube.com/vi/BC19kwABFwc/hqdefault.jpg", 
      link: "https://www.youtube.com/watch?v=BC19kwABFwc" 
    },
  ]

  return (
    <section id="music" className="py-20 px-4 bg-muted animate-on-scroll">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient">
          Discography
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {albums.map((album, index) => (
            <Card
              key={index}
              className="group hover:scale-105 transition-transform duration-300 border-2 hover:border-primary cursor-pointer"
              onClick={() => window.open(album.link, "_blank")}
            >
              <CardContent className="p-6 text-center">
                <div className="relative mb-6">
                  <img
                    src={album.image}
                    alt={`${album.title} Thumbnail`}
                    className="w-full rounded-xl shadow-lg group-hover:opacity-80 transition"
                  />
                  <Button
                    size="icon"
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-primary/90 hover:bg-primary opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Play className="h-8 w-8" />
                  </Button>
                </div>

                <h3 className="text-2xl font-bold mb-2">{album.title}</h3>
                <Badge variant="secondary" className="text-sm">
                  {album.year}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
