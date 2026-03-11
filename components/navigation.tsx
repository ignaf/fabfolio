"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { LanguageSelector } from "./language-selector"
import { useTranslations } from "@/components/language-context"

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const t = useTranslations()

  const navLinks = [
    { href: "/", label: t.navigation?.projects || "PROJECTS" },
    { href: "/about", label: t.navigation?.about || "ABOUT" },
    { href: "/contact", label: t.navigation?.contact || "CONTACT" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <nav className="flex items-center justify-between px-6 py-6 md:px-12 lg:px-16">
        {/* Logo */}
        <Link 
          href="/" 
          className="font-display text-xl md:text-2xl tracking-wider text-white hover:opacity-70 transition-opacity flex-shrink-0"
        >
          {t.navigation?.logo || "ragecore"}
        </Link>

        {/* Desktop Navigation and Language Selector */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12 ml-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs tracking-[0.2em] transition-opacity hover:opacity-70 ${
                pathname === link.href ? "text-white" : "text-white/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <LanguageSelector />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 ml-auto"
          aria-label={t.navigation?.toggleMenu || "Toggle menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-background/95 backdrop-blur-sm z-40 pt-24">
          <div className="flex flex-col items-center gap-8 p-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg tracking-[0.3em] transition-opacity hover:opacity-70 ${
                  pathname === link.href ? "text-foreground" : "text-foreground/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-white/20 w-full pt-8">
              <LanguageSelector />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
