"use client"

import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/components/language-context"

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLanguage("es")}
        className={`text-xs tracking-[0.2em] transition-opacity hover:opacity-100 cursor-pointer ${
          language === "es" ? "text-white" : "text-white/40"
        }`}
        aria-label="Español"
      >
        ES
      </button>
      <Separator orientation="vertical" className="h-4 w-px bg-white/40" />
      <button
        onClick={() => setLanguage("en")}
        className={`text-xs tracking-[0.2em] transition-opacity hover:opacity-100 cursor-pointer ${
          language === "en" ? "text-white" : "text-white/40"
        }`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  )
}
