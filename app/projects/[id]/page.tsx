"use client"

import { notFound } from "next/navigation"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectHero } from "@/components/projects/project-hero"
import { ProjectContent } from "@/components/projects/project-content"
import { ProjectGallery } from "@/components/projects/project-gallery"
import { ProjectNavigation } from "@/components/projects/project-navigation"
import { projects, getProjectById } from "@/lib/projects"

export default function ProjectPage() {
  const params = useParams()
  const id = params.id as string
  const project = getProjectById(id)

  if (!project) {
    notFound()
  }

  // Find prev/next projects
  const currentIndex = projects.findIndex(p => p.id === id)
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ProjectHero project={project} />
      <ProjectContent project={project} />
      <ProjectGallery project={project} />
      <ProjectNavigation prev={prevProject} next={nextProject} />
      <Footer />
    </main>
  )
}
