"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectsGrid } from "@/components/projects/projects-grid"
import { projects } from "@/lib/projects"
import { useTranslations } from "@/components/language-context"

export default function HomePage() {
  const t = useTranslations()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
            {t.home?.hero?.archiveLabel} / {projects.length} {t.home?.hero?.projectsCountLabel}
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-8">
            {t.home?.hero?.mainTitle}
          </h1>
          <p className="max-w-xl text-muted-foreground leading-relaxed">
            {t.home?.hero?.description}
          </p>
        </div>
      </section>
      {/* Projects Grid */}
      <ProjectsGrid projects={projects} />

      <Footer />
    </main>
  )
}
