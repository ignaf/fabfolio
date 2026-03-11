export function AboutBio() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Label */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.4em] text-muted-foreground mb-4">
              BIOGRAPHY
            </p>
            <div className="w-12 h-px bg-border" />
          </div>

          {/* Bio content */}
          <div className="md:col-span-8 md:col-start-5">
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <p>
                With a background spanning fine art, textile design, and garment 
                construction, I approach fashion as a form of three-dimensional 
                sculpture that lives on the human body. My work exists at the 
                intersection of design, craft, and conceptual art.
              </p>
              <p>
                Unlike traditional stylists who select from existing collections, 
                I design, pattern, and construct original garments as part of 
                each project. This allows for complete creative control — every 
                seam, every texture, every silhouette is intentional and serves 
                the larger visual narrative.
              </p>
              <p>
                My aesthetic draws from industrial decay, brutalist architecture, 
                and the raw beauty of unfinished materials. I{"'"}m drawn to the 
                tension between fragility and strength, between the handmade 
                and the mechanical.
              </p>
            </div>

            {/* Stats */}
            {/* <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border">
              <div>
                <p className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  50+
                </p>
                <p className="text-xs text-muted-foreground tracking-wider">
                  PROJECTS
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  7
                </p>
                <p className="text-xs text-muted-foreground tracking-wider">
                  YEARS
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  12
                </p>
                <p className="text-xs text-muted-foreground tracking-wider">
                  COUNTRIES
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
