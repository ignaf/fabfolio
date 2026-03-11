"use client"

import Image from "next/image"
import { useTranslations } from "@/components/language-context"

export function AboutHero() {
  const t = useTranslations()

  return (
    <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16">
          {/* Text content */}
          <div className="md:col-span-5 md:col-start-1">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
              {t.about?.hero?.label}
            </p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground mb-8">
              {t.about?.hero?.titleLine1}
              <br />
              {t.about?.hero?.titleLine2}
            </h1>
            <p className="text-lg text-foreground/80 leading-relaxed mb-8">
              {t.about?.hero?.subtitle}
            </p>
            <div className="flex items-center gap-6">
              <div className="w-16 h-px bg-primary" />
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground">{t.about?.hero?.established}</span>
            </div>
          </div>

          {/* Portrait image */}
          <div className="md:col-span-6 md:col-start-7">
            <div className="relative aspect-[3/4] bg-card overflow-hidden">
              <Image
                src="/images/about/portrait.jpg"
                alt={t.about?.hero?.portraitAlt}
                fill
                className="object-cover"
              />
              {/* Noise overlay */}
              <div 
                className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
