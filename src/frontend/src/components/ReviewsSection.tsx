const reviews = [
  {
    name: "Sarah Chen",
    company: "Founder, ARCA Coffee",
    photo: "/assets/generated/testimonial-1.dim_200x200.jpg",
    text: "Kai completely transformed our brand. The packaging design is exquisite — customers constantly compliment it. It brought our artisan story to life better than we could have imagined.",
  },
  {
    name: "Marcus Webb",
    company: "Creative Director, VLTG",
    photo: "/assets/generated/testimonial-2.dim_200x200.jpg",
    text: "Working with Kai is a genuinely rare experience. The VLTG identity exceeded every brief. It feels authentic, bold and exactly right for our audience.",
  },
  {
    name: "Amara Osei",
    company: "Brand Manager, LUMÉ",
    photo: "/assets/generated/testimonial-3.dim_200x200.jpg",
    text: "The campaign visuals were stunning. Our feed has never looked so cohesive. Kai has an instinct for beauty that's hard to find.",
  },
];

export default function ReviewsSection() {
  return (
    <section
      data-ocid="reviews.section"
      className="py-32 px-6"
      style={{ background: "var(--km-bg-2)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-violet)" }}
          >
            Testimonials
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">
            Client Words
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              data-ocid={`reviews.item.${i + 1}`}
              className={`glass-card p-8 reveal reveal-delay-${i + 1}`}
            >
              {/* Quote mark */}
              <div
                className="font-display font-black text-5xl leading-none mb-6 select-none"
                style={{ color: "var(--km-amber)", opacity: 0.4 }}
              >
                &ldquo;
              </div>
              <p
                className="font-body text-base mb-8"
                style={{ color: "rgba(240,237,232,0.8)", lineHeight: 1.75 }}
              >
                {r.text}
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={r.photo}
                  alt={r.name}
                  className="w-12 h-12 rounded-full object-cover"
                  style={{ border: "2px solid rgba(255,255,255,0.1)" }}
                />
                <div>
                  <p
                    className="font-display font-bold text-sm"
                    style={{ color: "var(--km-text)" }}
                  >
                    {r.name}
                  </p>
                  <p
                    className="font-body text-xs"
                    style={{ color: "var(--km-text-muted)" }}
                  >
                    {r.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
