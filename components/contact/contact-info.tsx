"use client"

import { Mail, Instagram, MapPin, ArrowUpRight } from "lucide-react"
import { useTranslations } from "@/components/language-context"

export function ContactInfo() {
  const t = useTranslations()

  return (
    <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24 border-t border-border bg-card">
      <div className="max-w-md">
        <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8">
          {t.contact?.contactInfo?.directContactLabel}
        </p>

        {/* Email */}
        <div className="mb-12">
          <a 
            href={t.contact?.contactInfo?.email?.href}
            className="group flex items-start gap-4"
          >
            <Mail className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-foreground group-hover:text-primary transition-colors">
                {t.contact?.contactInfo?.email?.address}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {t.contact?.contactInfo?.email?.description}
              </p>
            </div>
          </a>
        </div>

        {/* Location */}
        <div className="mb-12">
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-foreground">
                {t.contact?.contactInfo?.location?.city}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {t.contact?.contactInfo?.location?.availability}
              </p>
            </div>
          </div>
        </div>

        {/* Social */}
        <div className="mb-16">
          <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
            {t.contact?.contactInfo?.followLabel}
          </p>
          <div className="flex flex-col gap-4">
            <a 
              href={t.contact?.contactInfo?.social?.instagram?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3"
            >
              <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {t.contact?.contactInfo?.social?.instagram?.handle}
              </span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Work together section */}
        <div className="pt-12 border-t border-border">
          <h3 className="font-display text-xl text-foreground mb-4">
            {t.contact?.contactInfo?.ctaSection?.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t.contact?.contactInfo?.ctaSection?.description}
          </p>
        </div>

        {/* Response time */}
        <div className="mt-12 flex items-center gap-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <p className="text-xs text-muted-foreground">
            {t.contact?.contactInfo?.responseTime}
          </p>
        </div>
      </div>
    </div>
  )
}
