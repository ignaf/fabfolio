"use client"

import Image from "next/image"
import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslations } from "@/components/language-context"
import type { Project } from "@/lib/projects"

interface ProjectGalleryProps {
  project: Project
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const t = useTranslations()

  const typeLabels = {
    final: t.projects?.gallery?.finalLook || "FINAL LOOK",
    process: t.projects?.gallery?.process || "PROCESS",
    sketch: t.projects?.gallery?.sketch || "SKETCH",
    material: t.projects?.gallery?.material || "MATERIAL",
  }

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  
  const goToPrev = () => {
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1)
    }
  }
  
  const goToNext = () => {
    if (lightboxIndex !== null && lightboxIndex < project.images.length - 1) {
      setLightboxIndex(lightboxIndex + 1)
    }
  }

  return (
    <>
      <section className="py-12 md:py-24 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Experimental masonry-like grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {project.images.map((image, index) => {
              // Create varied grid patterns
              const gridPatterns = [
                "md:col-span-8",
                "md:col-span-4 md:row-span-2",
                "md:col-span-6",
                "md:col-span-6",
              ]
              const aspectPatterns = [
                "aspect-[16/10]",
                "aspect-[3/4]",
                "aspect-[4/3]",
                "aspect-[4/3]",
              ]

              return (
                <div
                  key={index}
                  className={`group relative cursor-pointer ${gridPatterns[index % gridPatterns.length]}`}
                  onClick={() => openLightbox(index)}
                >
                  <div className={`relative overflow-hidden bg-card ${aspectPatterns[index % aspectPatterns.length]}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300" />
                    
                    {/* Type label */}
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-[10px] tracking-[0.3em] text-foreground bg-background/80 px-3 py-1">
                        {typeLabels[image.type]}
                      </span>
                    </div>

                    {/* Zoom indicator */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 border border-foreground/40 flex items-center justify-center">
                        <span className="text-foreground text-lg">+</span>
                      </div>
                    </div>
                  </div>

                  {/* Caption */}
                  <p className="mt-3 text-xs text-muted-foreground">
                    {image.alt}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation */}
          {lightboxIndex > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); goToPrev() }}
              className="absolute left-4 md:left-8 p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}
          
          {lightboxIndex < project.images.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); goToNext() }}
              className="absolute right-4 md:right-8 p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}

          {/* Image */}
          <div 
            className="relative w-full h-full max-w-5xl max-h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={project.images[lightboxIndex].src}
              alt={project.images[lightboxIndex].alt}
              fill
              className="object-contain"
            />
          </div>

          {/* Caption */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-2">
              {typeLabels[project.images[lightboxIndex].type]}
            </p>
            <p className="text-sm text-foreground">
              {project.images[lightboxIndex].alt}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {lightboxIndex + 1} / {project.images.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
