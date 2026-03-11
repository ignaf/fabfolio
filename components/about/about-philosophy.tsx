"use client"

import { useTranslations } from "@/components/language-context"

export function AboutPhilosophy() {
  const t = useTranslations()

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-card">
      <div className="max-w-5xl mx-auto">
        <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8 text-center">
          {t.about?.philosophy?.label}
        </p>

        <div className="space-y-16 md:space-y-24">
          {/* Philosophy statements */}
          {t.about?.philosophy?.items?.map((item: any) => (
            <div key={item.number} className="grid md:grid-cols-12 gap-6 md:gap-12">
              <div className="md:col-span-2">
                <span className="font-mono text-primary text-sm">
                  {item.number}
                </span>
              </div>
              <div className="md:col-span-3">
                <h3 className="font-display text-xl text-foreground">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-6 md:col-start-6">
                <p className="text-foreground/70 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
