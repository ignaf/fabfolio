"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { AboutBio } from "@/components/about/about-bio"
import { AboutPhilosophy } from "@/components/about/about-philosophy"
import { AboutExperience } from "@/components/about/about-experience"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <AboutHero />
      <AboutBio />
      {/* <AboutPhilosophy /> */}
      {/* <AboutExperience /> */}
      <Footer />
    </main>
  )
}
