import { Card, CardContent } from "@/components/ui/card"

export default function QuotesSection() {
  const lyrics = [
    { quote: "Don't show up, don't come out, don't start caring about me now", song: "Don't Start Now" },
    { quote: "One kiss is all it takes, fallin' in love with me", song: "One Kiss" },
    { quote: "I'm levitating, the Milky Way, we're renegading", song: "Levitating" },
  ]

  return (
    <section className="py-20 px-4 bg-muted animate-on-scroll">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient">Iconic Lyrics</h2>
        <div className="space-y-8">
          {lyrics.map((lyric, index) => (
            <Card key={index} className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20">
              <CardContent className="p-8 text-center">
                <blockquote className="text-2xl md:text-3xl font-bold mb-4 text-gradient neon-glow">
                  "{lyric.quote}"
                </blockquote>
                <cite className="text-lg text-muted-foreground">— {lyric.song}</cite>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
