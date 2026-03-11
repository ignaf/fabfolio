"use client"

import { useTranslations } from "@/components/language-context"

export function ContactHero() {
  const t = useTranslations()

  return (
    <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
          {t.contact?.hero?.label}
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-8">
          {t.contact?.hero?.title}
        </h1>
        <p className="max-w-xl text-foreground/80 leading-relaxed">
          {t.contact?.hero?.description}
        </p>
      </div>
    </section>
  )
}
