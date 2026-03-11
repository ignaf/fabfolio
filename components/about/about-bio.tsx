"use client"

import { useTranslations } from "@/components/language-context"

export function AboutBio() {
  const t = useTranslations()

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Label */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-4">
              {t.about?.biography?.label}
            </p>
            <div className="w-12 h-px bg-border" />
          </div>

          {/* Bio content */}
          <div className="md:col-span-8 md:col-start-5">
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              {t.about?.biography?.paragraphs?.map((paragraph: string, index: number) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Stats */}
            {/* <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border">
              <div>
                <p className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  50+
                </p>
                <p className="text-xs text-muted-foreground tracking-wider">
                  PROJECTS
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  7
                </p>
                <p className="text-xs text-muted-foreground tracking-wider">
                  YEARS
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  12
                </p>
                <p className="text-xs text-muted-foreground tracking-wider">
                  COUNTRIES
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
