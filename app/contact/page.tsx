import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"

export const metadata = {
  title: "Contact / ragecore",
  description: "Get in touch for styling projects, commissioned pieces, or collaboration inquiries.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ContactHero />
      <div className="grid md:grid-cols-2">
        <ContactForm />
        <ContactInfo />
      </div>
      <Footer />
    </main>
  )
}
