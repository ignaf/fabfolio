import { useTranslations } from "@/components/language-context"
import type { Project } from "@/lib/projects"

interface ProjectContentProps {
  project: Project
}

export function ProjectContent({ project }: ProjectContentProps) {
  const t = useTranslations()

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Main description */}
          <div className="md:col-span-7">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
              {t.projects?.details?.conceptLabel}
            </p>
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-foreground/90 leading-relaxed text-lg">
                {project.longDescription}
              </p>
            </div>
          </div>

          {/* Project details */}
          <div className="md:col-span-4 md:col-start-9">
            {/* Roles */}
            <div className="mb-10">
              <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-4">
                {t.projects?.details?.roleLabel}
              </p>
              <ul className="space-y-2">
                {project.roles.map((role) => (
                  <li key={role} className="text-sm text-foreground/80">
                    {role}
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials */}
            <div className="mb-10">
              <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-4">
                {t.projects?.details?.materialsLabel}
              </p>
              <ul className="space-y-2">
                {project.materials.map((material) => (
                  <li key={material} className="text-sm text-foreground/80">
                    {material}
                  </li>
                ))}
              </ul>
            </div>

            {/* Year */}
            <div>
              <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-4">
                {t.projects?.details?.yearLabel}
              </p>
              <p className="text-sm text-foreground/80">{project.year}</p>
            </div>
          </div>
        </div>

        {/* Decorative line */}
        <div className="mt-24 flex items-center gap-8">
          <div className="flex-1 h-px bg-border" />
          <span className="text-[10px] tracking-[0.4em] text-muted-foreground">{t.projects?.details?.processLabel}</span>
          <div className="flex-1 h-px bg-border" />
        </div>
      </div>
    </section>
  )
}
