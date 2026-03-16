const services = [
  {
    icon: "◈",
    title: "Logo Design",
    desc: "Crafting marks that define identity",
  },
  {
    icon: "◉",
    title: "Brand Identity Design",
    desc: "Visual systems that tell a story",
  },
  {
    icon: "▦",
    title: "Poster Design",
    desc: "Bold compositions that demand attention",
  },
  {
    icon: "⊞",
    title: "Social Media Graphics",
    desc: "Scroll-stopping content design",
  },
  {
    icon: "◎",
    title: "Album Cover Artwork",
    desc: "Visual emotion for sound",
  },
  {
    icon: "⬡",
    title: "Packaging Design",
    desc: "Unboxing experiences that delight",
  },
  {
    icon: "Aa",
    title: "Typography Design",
    desc: "Letterforms as art and function",
  },
  {
    icon: "⊟",
    title: "UI Graphic Assets",
    desc: "Pixel-perfect digital elements",
  },
  {
    icon: "◐",
    title: "Creative Direction",
    desc: "Leading vision from concept to final",
  },
  {
    icon: "◈",
    title: "Advertising Design",
    desc: "Campaigns that convert and captivate",
  },
  {
    icon: "❋",
    title: "Illustration Style",
    desc: "Custom illustration with character",
  },
  {
    icon: "▷",
    title: "Motion Graphics",
    desc: "Ideas brought to life through movement",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      data-ocid="services.section"
      className="py-32 px-6"
      style={{ background: "var(--km-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-amber)" }}
          >
            Services
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">What I Do</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className={`glass-card p-6 cursor-default reveal reveal-delay-${Math.min((i % 4) + 1, 5)}`}
              style={{
                transitionDelay: `${(i % 4) * 0.08}s`,
              }}
            >
              <div
                className="text-2xl mb-4 font-display font-black"
                style={{
                  color: i % 2 === 0 ? "var(--km-amber)" : "var(--km-violet)",
                }}
              >
                {svc.icon}
              </div>
              <h3
                className="font-display font-bold text-base mb-2"
                style={{ color: "var(--km-text)" }}
              >
                {svc.title}
              </h3>
              <p
                className="font-body text-sm"
                style={{ color: "var(--km-text-muted)" }}
              >
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
