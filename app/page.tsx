import { ParticleBackground } from "@/components/particle-background"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { EventsSection } from "@/components/events-section"
import { RewardsSection } from "@/components/rewards-section"
import { CoordinatorsSection } from "@/components/coordinators-section"
import { ContactSection } from "@/components/contact-section"
import { AnimatedOwl } from "@/components/animated-owl"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <ParticleBackground />
      <AnimatedOwl />
      <Navbar />
      <main>
        <HeroSection />
        <EventsSection />
        <RewardsSection />
        <CoordinatorsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
