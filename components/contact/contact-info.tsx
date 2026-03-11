import { Mail, Instagram, MapPin, ArrowUpRight } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24 border-t border-border bg-card">
      <div className="max-w-md">
        <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8">
          DIRECT CONTACT
        </p>

        {/* Email */}
        <div className="mb-12">
          <a 
            href="mailto:ragec0rerage@gmail.com"
            className="group flex items-start gap-4"
          >
            <Mail className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-foreground group-hover:text-primary transition-colors">
                ragec0rerage@gmail.com
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                For inquiries and collaborations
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
                Based in Buenos Aires
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Available for projects worldwide
              </p>
            </div>
          </div>
        </div>

        {/* Social */}
        <div className="mb-16">
          <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
            FOLLOW
          </p>
          <div className="flex flex-col gap-4">
            <a 
              href="https://www.instagram.com/rage.c0re/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3"
            >
              <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                @rage.c0re
              </span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Work together section */}
        <div className="pt-12 border-t border-border">
          <h3 className="font-display text-xl text-foreground mb-4">
            LET{"'"}S CREATE TOGETHER
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            I{"'"}m particularly interested in projects that push creative 
            boundaries — experimental editorials, conceptual collections, 
            and collaborations with artists, photographers, and brands 
            who value original creation.
          </p>
        </div>

        {/* Response time */}
        <div className="mt-12 flex items-center gap-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <p className="text-xs text-muted-foreground">
            Typical response time: 2-3 business days
          </p>
        </div>
      </div>
    </div>
  )
}
