import Navbar from "@/components/navbar"
import HeroSection from "@/components/sections/hero-section"
import AboutSection from "@/components/sections/about-section"
import MusicSection from "@/components/sections/music-section"
import MoviesSection from "@/components/sections/movies-section"
// import ToursSection from "@/components/sections/tours-section"
import FashionSection from "@/components/sections/fashion-section"
import QuotesSection from "@/components/sections/quotes-section"
import FanZoneSection from "@/components/sections/fan-zone-section"
import CTASection from "@/components/sections/cta-section"

export default function DuaLipaFanSite() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MusicSection />
      <MoviesSection />
      {/* <ToursSection /> */}
      <FashionSection />
      <QuotesSection />
      <FanZoneSection />
      <CTASection />
    </div>
  )
}
