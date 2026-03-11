"use client"

import { useState } from "react"
import { useTranslations } from "@/components/language-context"

export function ContactForm() {
  const t = useTranslations()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (isSubmitted) {
    return (
      <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24 border-t border-r border-border">
        <div className="max-w-md">
          <div className="w-12 h-px bg-primary mb-8" />
          <h2 className="font-display text-2xl text-foreground mb-4">
            {t.contact?.form?.successTitle}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {t.contact?.form?.successMessage}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24 border-t border-r border-border">
      <form onSubmit={handleSubmit} className="max-w-md space-y-8">
        {/* Name field */}
        <div>
          <label 
            htmlFor="name"
            className="block text-[10px] tracking-[0.3em] text-muted-foreground mb-3"
          >
            {t.contact?.form?.labels?.name}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-border pb-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
            placeholder={t.contact?.form?.placeholders?.name}
          />
        </div>

        {/* Email field */}
        <div>
          <label 
            htmlFor="email"
            className="block text-[10px] tracking-[0.3em] text-muted-foreground mb-3"
          >
            {t.contact?.form?.labels?.email}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-border pb-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
            placeholder={t.contact?.form?.placeholders?.email}
          />
        </div>

        {/* Project type */}
        <div>
          <label 
            htmlFor="projectType"
            className="block text-[10px] tracking-[0.3em] text-muted-foreground mb-3"
          >
            {t.contact?.form?.labels?.projectType}
          </label>
          <select
            id="projectType"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-border pb-3 text-foreground focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
          >
            <option value="" className="bg-background">{t.contact?.form?.placeholders?.projectType}</option>
            {t.contact?.form?.projectTypeOptions?.map((option: any) => (
              <option key={option.value} value={option.value} className="bg-background">
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Message field */}
        <div>
          <label 
            htmlFor="message"
            className="block text-[10px] tracking-[0.3em] text-muted-foreground mb-3"
          >
            {t.contact?.form?.labels?.message}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-border pb-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors resize-none"
            placeholder={t.contact?.form?.placeholders?.message}
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group flex items-center gap-4 text-xs tracking-[0.2em] text-foreground hover:text-primary transition-colors disabled:opacity-50"
        >
          <span className="w-12 h-px bg-current group-hover:w-20 transition-all duration-300" />
          {isSubmitting ? t.contact?.form?.sendingButton : t.contact?.form?.submitButton}
        </button>
      </form>
    </div>
  )
}
