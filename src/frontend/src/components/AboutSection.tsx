export default function AboutSection() {
  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-32 px-6"
      style={{ background: "var(--km-bg-2)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div>
            <p
              className="reveal font-body text-xs tracking-[0.3em] uppercase mb-6"
              style={{ color: "var(--km-amber)" }}
            >
              About Me
            </p>
            <h2 className="km-section-title reveal reveal-delay-1 mb-8">
              Curiosity is my
              <span style={{ color: "var(--km-amber)" }}> compass.</span>
            </h2>
            <div
              className="font-body space-y-5 reveal reveal-delay-2"
              style={{
                color: "rgba(240,237,232,0.7)",
                lineHeight: 1.8,
                fontSize: "1.05rem",
              }}
            >
              <p>
                I'm Kai Moreno — a multi-disciplinary graphic designer based
                between Berlin and Lisbon. For over six years I've been
                translating ideas, instincts and culture into visual language
                that moves people.
              </p>
              <p>
                My practice lives at the intersection of brand identity,
                editorial design and art direction. I don't just make things
                look good — I build systems, discover unexpected angles and
                obsess over the details that most people never consciously
                notice but always feel.
              </p>
              <p>
                Every project begins with deep curiosity. I study the world
                around the brief — the culture, the history, the tension — and I
                bring that richness into every mark, every type choice, every
                composition.
              </p>
            </div>

            {/* Stats */}
            <div className="reveal reveal-delay-3 mt-12 grid grid-cols-3 gap-8">
              {[
                { num: "6+", label: "Years" },
                { num: "120+", label: "Projects" },
                { num: "40+", label: "Clients" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p
                    className="font-display font-black text-4xl md:text-5xl"
                    style={{ color: "var(--km-amber)" }}
                  >
                    {stat.num}
                  </p>
                  <p
                    className="font-body text-sm tracking-[0.15em] uppercase mt-1"
                    style={{ color: "var(--km-text-muted)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image collage */}
          <div className="relative h-[500px] md:h-[620px] reveal reveal-delay-2">
            {/* Main portrait */}
            <div
              className="absolute left-0 top-0 w-[65%] rounded-xl overflow-hidden"
              style={{
                boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <img
                src="/assets/uploads/814C5A1B-A744-4FB1-A5CC-B8ACDCD2AA0B-1.jpeg"
                alt="Kai Moreno"
                className="w-full h-full object-cover"
                style={{ height: "380px" }}
              />
            </div>
            {/* Desk image — overlapping card */}
            <div
              className="absolute right-0 bottom-12 w-[58%] rounded-xl overflow-hidden"
              style={{
                transform: "rotate(2deg)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <img
                src="/assets/generated/design-desk.dim_1200x800.jpg"
                alt="Design workspace"
                className="w-full object-cover"
                style={{ height: "240px" }}
              />
            </div>
            {/* Floating accent */}
            <div
              className="absolute -bottom-4 left-8 font-display font-black text-xs tracking-[0.3em] uppercase px-4 py-2 rounded-full"
              style={{
                background: "var(--km-amber)",
                color: "#0a0a0b",
              }}
            >
              Available for projects
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
