import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectsGrid } from "@/components/projects/projects-grid"
import { projects } from "@/lib/projects"

export const metadata = {
  title: "ATELIER / Fashion Design & Styling",
  description: "Avant-garde fashion designer and stylist creating original garments, experimental wardrobe design, and complete visual concepts.",
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
            ARCHIVE / {projects.length} PROJECTS
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-8">
            PROJECTS
          </h1>
          <p className="max-w-xl text-muted-foreground leading-relaxed">
            Collections, editorial work, and experimental pieces. Each project 
            represents a complete creative vision — from initial concept through 
            garment construction to final styling.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="px-6 md:px-12 lg:px-16 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-4 md:gap-8 border-t border-b border-border py-4">
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground">FILTER:</span>
            {["ALL", "COLLECTION", "EDITORIAL", "SERIES", "CAPSULE", "INSTALLATION"].map((filter) => (
              <button
                key={filter}
                className={`text-xs tracking-[0.2em] transition-colors ${
                  filter === "ALL" 
                    ? "text-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <ProjectsGrid projects={projects} />

      <Footer />
    </main>
  )
}
