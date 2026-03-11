"use client"

import { useTranslations } from "@/components/language-context"

export function AboutExperience() {
  const t = useTranslations()

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16">
          {/* Experience */}
          <div className="md:col-span-7">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8">
              {t.about?.experience?.label}
            </p>
            <div className="space-y-8">
              {t.about?.experience?.items?.map((exp: any) => (
                <div 
                  key={exp.period}
                  className="grid grid-cols-12 gap-4 py-6 border-b border-border"
                >
                  <div className="col-span-4 md:col-span-3">
                    <span className="text-xs text-muted-foreground font-mono">
                      {exp.period}
                    </span>
                  </div>
                  <div className="col-span-8 md:col-span-9">
                    <h3 className="text-foreground mb-2">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8">
              {t.about?.experience?.capabilitiesLabel}
            </p>
            <div className="flex flex-wrap gap-3">
              {t.about?.experience?.skills?.map((skill: string) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-xs tracking-wider text-foreground/80 border border-border hover:border-primary hover:text-primary transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Awards / Recognition */}
            <div className="mt-16">
              <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
                {t.about?.experience?.recognitionLabel}
              </p>
              <ul className="space-y-4 text-sm text-foreground/70">
                {t.about?.experience?.awards?.map((award: string) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
