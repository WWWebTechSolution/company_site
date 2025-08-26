import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0D0D15] select-none">
      <Header />
      <HeroSection />
    </div>
  )
}
