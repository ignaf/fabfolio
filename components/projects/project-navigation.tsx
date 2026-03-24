"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useTranslations } from "@/components/language-context"
import type { Project } from "@/lib/projects"

interface ProjectNavigationProps {
  prev: Project | null
  next: Project | null
}

export function ProjectNavigation({ prev, next }: ProjectNavigationProps) {
  const t = useTranslations()

  // Get translated project titles
  const prevTitle = prev ? (t.projects?.items?.find((p: any) => p.id === prev.id)?.title || prev.title) : null
  const nextTitle = next ? (t.projects?.items?.find((p: any) => p.id === next.id)?.title || next.title) : null
  return (
    <section className="border-t border-border">
      <div className="grid md:grid-cols-2">
        {/* Previous project */}
        {prev ? (
          <Link
            href={`/projects/${prev.id}`}
            className="group flex items-center gap-6 px-6 md:px-12 lg:px-16 py-12 md:py-16 border-b md:border-b-0 md:border-r border-border hover:bg-card transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:-translate-x-2 transition-all" />
            <div>
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-2">
                {t.projects?.navigation?.previous}
              </p>
              <p className="font-display text-xl md:text-2xl text-foreground">
                {prevTitle}
              </p>
            </div>
          </Link>
        ) : (
          <div className="hidden md:block px-6 md:px-12 lg:px-16 py-12 md:py-16 border-r border-border" />
        )}

        {/* Next project */}
        {next ? (
          <Link
            href={`/projects/${next.id}`}
            className="group flex items-center justify-end gap-6 px-6 md:px-12 lg:px-16 py-12 md:py-16 hover:bg-card transition-colors"
          >
            <div className="text-right">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-2">
                {t.projects?.navigation?.next}
              </p>
              <p className="font-display text-xl md:text-2xl text-foreground">
                {nextTitle}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-2 transition-all" />
          </Link>
        ) : (
          <Link
            href="/projects"
            className="group flex items-center justify-end gap-6 px-6 md:px-12 lg:px-16 py-12 md:py-16 hover:bg-card transition-colors"
          >
            <div className="text-right">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-2">
                {t.projects?.navigation?.backTo}
              </p>
              <p className="font-display text-xl md:text-2xl text-foreground">
                {t.projects?.navigation?.allProjects}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-2 transition-all" />
          </Link>
        )}
      </div>
    </section>
  )
}
