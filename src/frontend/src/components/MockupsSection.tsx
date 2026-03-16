const mockups = [
  {
    img: "/assets/generated/mockup-coffee-cup.dim_900x700.jpg",
    caption: "ARCA Coffee Cup",
    sub: "Brand Mockup",
  },
  {
    img: "/assets/generated/mockup-street-poster.dim_900x700.jpg",
    caption: "Meridian Poster",
    sub: "Street Advertising",
  },
  {
    img: "/assets/generated/mockup-vinyl.dim_900x700.jpg",
    caption: "Nova Drift Vinyl",
    sub: "Music Release",
  },
  {
    img: "/assets/generated/mockup-building-sign.dim_900x700.jpg",
    caption: "VLTG Signage",
    sub: "Environmental",
  },
  {
    img: "/assets/generated/mockup-packaging.dim_900x700.jpg",
    caption: "ARCA Packaging",
    sub: "Retail Product",
  },
  {
    img: "/assets/generated/mockup-phone.dim_700x900.jpg",
    caption: "Serene App",
    sub: "Mobile UI",
  },
];

export default function MockupsSection() {
  return (
    <section
      data-ocid="mockups.section"
      className="py-32 px-6"
      style={{ background: "var(--km-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-amber)" }}
          >
            Real World
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">
            In The Real World
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockups.map((m, i) => (
            <div
              key={m.caption}
              className={`group relative overflow-hidden rounded-xl cursor-default reveal reveal-delay-${Math.min((i % 3) + 1, 5)}`}
              style={{
                border: "1px solid rgba(255,255,255,0.06)",
                transitionDelay: `${(i % 3) * 0.1}s`,
              }}
            >
              <img
                src={m.img}
                alt={m.caption}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ height: "280px" }}
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,11,0.95) 0%, rgba(10,10,11,0.6) 50%, transparent 100%)",
                }}
              >
                <p
                  className="font-display font-bold text-lg"
                  style={{ color: "var(--km-text)" }}
                >
                  {m.caption}
                </p>
                <p
                  className="font-body text-sm tracking-wider uppercase"
                  style={{ color: "var(--km-amber)" }}
                >
                  {m.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
