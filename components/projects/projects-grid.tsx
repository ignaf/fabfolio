"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useTranslations } from "@/components/language-context"
import type { Project } from "@/lib/projects"

interface ProjectsGridProps {
  projects: Project[]
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const t = useTranslations()
  return (
    <section className="px-6 md:px-12 lg:px-16 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto">
        {/* Experimental asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {projects.map((project, index) => {
            // Create asymmetric layout pattern
            const patterns = [
              "md:col-span-7",
              "md:col-span-5",
              "md:col-span-5 md:col-start-1",
              "md:col-span-7",
              "md:col-span-6 md:col-start-4",
            ]
            const colSpan = patterns[index % patterns.length]
            
            // Alternate aspect ratios
            const aspectRatios = [
              "aspect-[4/5]",
              "aspect-[3/4]",
              "aspect-[1/1]",
              "aspect-[16/10]",
              "aspect-[4/3]",
            ]
            const aspect = aspectRatios[index % aspectRatios.length]

            // Get translated project data
            const translatedProject = t.projects?.items?.find((p: any) => p.id === project.id)
            const title = translatedProject?.title || project.title
            const category = translatedProject?.category || project.category
            const year = translatedProject?.year || project.year
            const description = translatedProject?.description || project.description

            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className={`group relative ${colSpan}`}
              >
                {/* Image container */}
                <div className={`relative overflow-hidden bg-card ${aspect}`}>
                  <Image
                    src={project.heroImage}
                    alt={title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-background/50 group-hover:bg-background/20 transition-colors duration-500" />
                  
                  {/* Noise texture */}
                  <div 
                    className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    }}
                  />

                  {/* Project number */}
                  <div className="absolute top-6 left-6">
                    <span className="text-[10px] tracking-[0.3em] text-foreground/40 font-mono">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[10px] tracking-[0.3em] text-foreground/50 mb-2">
                          {category} / {year}
                        </p>
                        <h3 className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground">
                          {title}
                        </h3>
                        <p className="text-sm text-foreground/60 mt-2 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                          {description}
                        </p>
                      </div>
                      
                      {/* Arrow */}
                      <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                        <ArrowUpRight className="w-4 h-4 text-foreground" />
                      </div>
                    </div>
                  </div>

                  {/* Hover line accent */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-primary group-hover:w-full transition-all duration-700" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
