const gallery = [
  {
    img: "/assets/generated/gallery-poster.dim_900x900.jpg",
    title: "Dissolve",
    category: "Screen Print",
    tall: false,
  },
  {
    img: "/assets/generated/gallery-typography.dim_900x900.jpg",
    title: "Metamorphosis",
    category: "Typography",
    tall: true,
  },
  {
    img: "/assets/generated/gallery-abstract.dim_900x900.jpg",
    title: "Frequencies",
    category: "Abstract",
    tall: false,
  },
  {
    img: "/assets/generated/gallery-branding.dim_900x900.jpg",
    title: "AURA Identity",
    category: "Branding",
    tall: true,
  },
  {
    img: "/assets/generated/gallery-magazine.dim_1200x800.jpg",
    title: "Editorial Spread",
    category: "Layout",
    tall: false,
  },
  {
    img: "/assets/generated/festival-poster.dim_800x1100.jpg",
    title: "Meridian",
    category: "Poster",
    tall: true,
  },
];

export default function GallerySection() {
  return (
    <section
      data-ocid="gallery.section"
      className="py-32 px-6"
      style={{ background: "var(--km-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-amber)" }}
          >
            Gallery
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">
            Visual Experiments
          </h2>
        </div>

        {/* Masonry-style grid using columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 reveal reveal-delay-2">
          {gallery.map((item, i) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-xl mb-5 cursor-default break-inside-avoid"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105 block"
                style={{
                  height: item.tall ? "420px" : "280px",
                  transitionDelay: `${i * 0.05}s`,
                }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,11,0.9) 0%, transparent 60%)",
                }}
              >
                <p
                  className="font-display font-bold text-lg"
                  style={{ color: "var(--km-text)" }}
                >
                  {item.title}
                </p>
                <p
                  className="font-body text-xs tracking-[0.2em] uppercase"
                  style={{ color: "var(--km-amber)" }}
                >
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
