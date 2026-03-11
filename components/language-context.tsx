"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

type Language = "en" | "es"
type Translations = Record<string, any>

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  translations: Translations
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [translations, setTranslations] = useState<Translations>({})
  const [isLoaded, setIsLoaded] = useState(false)

  // Cargar idioma guardado en localStorage y traducciones al montar
  useEffect(() => {
    const savedLanguage = (localStorage.getItem("language") as Language) || "en"
    setLanguageState(savedLanguage)
    loadTranslations(savedLanguage)
  }, [])

  const loadTranslations = async (lang: Language) => {
    try {
      const response = await fetch(`/locales/${lang}/common.json`)
      const data = await response.json()
      setTranslations(data)
      setIsLoaded(true)
    } catch (error) {
      console.error(`Error loading ${lang} translations:`, error)
      setIsLoaded(true)
    }
  }

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
    loadTranslations(lang)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations }}>
      {isLoaded ? children : <div />}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}

// Hook helper para acceder a las traducciones de forma anidada
export function useTranslations() {
  const { translations } = useLanguage()
  return translations
}

// Helper para obtener valores anidados de las traducciones
export function getNestedValue(obj: any, path: string): string {
  return path.split(".").reduce((current, prop) => current?.[prop], obj) || ""
}
