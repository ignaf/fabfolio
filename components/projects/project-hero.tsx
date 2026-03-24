"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { useTranslations } from "@/components/language-context"
import type { Project } from "@/lib/projects"

interface ProjectHeroProps {
  project: Project
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const t = useTranslations()
  const [scrollY, setScrollY] = useState(0)

  // Get translated project data
  const translatedProject = t.projects?.items?.find((p: any) => p.id === project.id)
  const title = translatedProject?.title || project.title
  const category = translatedProject?.category || project.category
  const description = translatedProject?.description || project.description
  const year = translatedProject?.year || project.year

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Hero image with parallax */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />
        
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        
        {/* Noise texture */}
        <div 
          className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full px-6 md:px-12 lg:px-16 pb-16 md:pb-24">
        <div className="max-w-4xl">
          {/* Category tag */}
          <p className="text-[10px] tracking-[0.4em] text-primary mb-6">
            {category} / {year}
          </p>

          {/* Title */}
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-foreground mb-8">
            {title}
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Side info */}
      <div className="hidden lg:block absolute right-8 bottom-24">
        <div className="flex flex-col items-end gap-4">
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground">{t.projects?.gallery?.scrollToExplore}</p>
          <div className="w-px h-16 bg-gradient-to-b from-muted-foreground to-transparent" />
        </div>
      </div>
    </section>
  )
}
