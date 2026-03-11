import Link from "next/link"
import { Instagram, Mail, ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      {/* Main footer content */}
      <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="font-display text-2xl tracking-wider text-foreground">
              ragecore
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              Fashion design, wardrobe construction, and styling direction. 
              Creating complete visual concepts from concept to final composition.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-6">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
              NAVIGATION
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { href: "/", label: "Projects" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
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
              CONNECT
            </p>
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:ragec0rerage@gmail.com"
                className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                ragec0rerage@gmail.com
              </a>
              <a 
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @ragecore.studio
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border px-6 md:px-12 lg:px-16 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {new Date().getFullYear()} ragecore. All rights reserved.
          </p>
          <a 
            href="#top"
            className="flex items-center gap-2 text-xs tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
          >
            BACK TO TOP
            <ArrowUpRight className="w-3 h-3 rotate-[-45deg]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
