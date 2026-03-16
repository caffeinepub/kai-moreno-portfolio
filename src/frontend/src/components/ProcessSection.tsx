const steps = [
  {
    num: "01",
    title: "Research & Inspiration",
    desc: "Deep-diving into the brand world, competitors, culture and visual references to build a rich creative foundation.",
  },
  {
    num: "02",
    title: "Sketching Ideas",
    desc: "Rapid hand-drawn explorations to generate directions without digital constraints. Volume and speed matter here.",
  },
  {
    num: "03",
    title: "Digital Experimentation",
    desc: "Translating rough ideas into refined digital compositions, testing and iterating on form, color and typography.",
  },
  {
    num: "04",
    title: "Design Refinement",
    desc: "Tightening spacing, type, color and detail until every element earns its place in the composition.",
  },
  {
    num: "05",
    title: "Final Delivery",
    desc: "Packaged assets, brand guides and hand-off documentation for seamless implementation across all channels.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      data-ocid="process.section"
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: "var(--km-bg-2)" }}
    >
      {/* Background process image */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "url('/assets/generated/process-board.dim_1100x800.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-violet)" }}
          >
            Workflow
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">How I Work</h2>
        </div>

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`relative reveal reveal-delay-${i + 1}`}
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-8 left-full w-full h-px z-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)",
                    width: "100%",
                    left: "60%",
                  }}
                />
              )}

              <div className="glass-card p-6">
                <p
                  className="font-display font-black text-4xl mb-4"
                  style={{
                    color: i % 2 === 0 ? "var(--km-amber)" : "var(--km-violet)",
                    opacity: 0.6,
                  }}
                >
                  {step.num}
                </p>
                <h3
                  className="font-display font-bold text-base mb-3"
                  style={{ color: "var(--km-text)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="font-body text-sm"
                  style={{ color: "var(--km-text-muted)", lineHeight: 1.7 }}
                >
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
