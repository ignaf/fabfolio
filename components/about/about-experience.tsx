export function AboutExperience() {
  const experiences = [
    {
      period: "2022 — PRESENT",
      title: "Independent Designer & Stylist",
      description: "Full creative direction for editorial shoots, collections, and commissioned pieces.",
    },
    {
      period: "2020 — 2022",
      title: "Costume Designer",
      description: "Designed and constructed costumes for independent film and theater productions.",
    },
    {
      period: "2018 — 2020",
      title: "Design Assistant",
      description: "Assisted senior designers at an avant-garde fashion house, focusing on construction techniques.",
    },
    {
      period: "2016 — 2018",
      title: "Textile Studies",
      description: "Formal education in textile design, pattern making, and garment construction.",
    },
  ]

  const skills = [
    "Garment Design",
    "Pattern Making", 
    "Construction",
    "Textile Treatment",
    "Styling Direction",
    "Art Direction",
    "Concept Development",
    "Material Sourcing",
  ]

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16">
          {/* Experience */}
          <div className="md:col-span-7">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8">
              EXPERIENCE
            </p>
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div 
                  key={exp.period}
                  className="grid grid-cols-12 gap-4 py-6 border-b border-border"
                >
                  <div className="col-span-4 md:col-span-3">
                    <span className="text-xs text-muted-foreground font-mono">
                      {exp.period}
                    </span>
                  </div>
                  <div className="col-span-8 md:col-span-9">
                    <h3 className="text-foreground mb-2">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-8">
              CAPABILITIES
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-xs tracking-wider text-foreground/80 border border-border hover:border-primary hover:text-primary transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Awards / Recognition */}
            <div className="mt-16">
              <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-6">
                RECOGNITION
              </p>
              <ul className="space-y-4 text-sm text-foreground/70">
                <li>Emerging Designer Award, 2023</li>
                <li>Fashion Week Showcase, 2022</li>
                <li>Textile Innovation Grant, 2021</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
