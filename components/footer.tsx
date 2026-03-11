import Link from "next/link"
import { Instagram, Mail, ArrowUpRight } from "lucide-react"
import { useTranslations } from "@/components/language-context"

export function Footer() {
  const t = useTranslations()

  return (
    <footer className="relative border-t border-border">
      {/* Main footer content */}
      <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="font-display text-2xl tracking-wider text-foreground">
              {t.footer?.brandName || "ragecore"}
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              {t.footer?.brandDescription}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-6">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
              {t.footer?.navigation?.label}
            </p>
            <nav className="flex flex-col gap-3">
              {t.footer?.navigation?.links?.map((link: any) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
              {t.footer?.connect?.label}
            </p>
            <div className="flex flex-col gap-4">
              <a 
                href={t.footer?.connect?.email?.href}
                className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                {t.footer?.connect?.email?.address}
              </a>
              <a 
                href={t.footer?.connect?.instagram?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {t.footer?.connect?.instagram?.handle}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border px-6 md:px-12 lg:px-16 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {t.footer?.bottomBar?.copyright?.replace("{year}", new Date().getFullYear().toString())}
          </p>
          <a 
            href="#top"
            className="flex items-center gap-2 text-xs tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
          >
            {t.footer?.bottomBar?.backToTop}
            <ArrowUpRight className="w-3 h-3 rotate-[-45deg]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
