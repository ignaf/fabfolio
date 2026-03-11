export function AboutPhilosophy() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-card">
      <div className="max-w-5xl mx-auto">
        <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8 text-center">
          DESIGN PHILOSOPHY
        </p>

        <div className="space-y-16 md:space-y-24">
          {/* Philosophy statements */}
          {[
            {
              number: "01",
              title: "ORIGINAL CREATION",
              text: "Every garment is designed and constructed from the ground up. No off-the-rack pieces, no modifications of existing designs. Complete authorship from concept to completion.",
            },
            {
              number: "02",
              title: "MATERIAL TRUTH",
              text: "Materials are chosen and manipulated to express their essential character. Leather is allowed to crack, metal to oxidize, fabric to fray. The beauty is in the honest expression of substance.",
            },
            {
              number: "03",
              title: "CONCEPTUAL DEPTH",
              text: "Fashion is communication. Every project begins with a concept — a question, a theme, a visual problem — that guides all design decisions and gives the work meaning beyond aesthetics.",
            },
            {
              number: "04",
              title: "CRAFT AS ART",
              text: "The making is as important as the made. Hand construction, deliberate imperfection, and visible process marks honor the labor of creation and give each piece its soul.",
            },
          ].map((item) => (
            <div key={item.number} className="grid md:grid-cols-12 gap-6 md:gap-12">
              <div className="md:col-span-2">
                <span className="font-mono text-primary text-sm">
                  {item.number}
                </span>
              </div>
              <div className="md:col-span-3">
                <h3 className="font-display text-xl text-foreground">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-6 md:col-start-6">
                <p className="text-foreground/70 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
