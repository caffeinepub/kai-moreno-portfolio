import { useState } from "react";

interface Project {
  id: number;
  title: string;
  client: string;
  category: string;
  tags: string[];
  challenge: string;
  process: string;
  result: string;
  processImg: string;
  finalImg: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "ARCA Coffee",
    client: "ARCA Specialty Roasters",
    category: "Brand Identity",
    tags: ["Logo Design", "Packaging", "Brand Identity"],
    challenge:
      "Create a warm, artisan identity for a specialty coffee roaster that stands out on retail shelves and feels authentic to craft culture.",
    process:
      "Explored 20+ sketch directions, testing circular badge, wordmark and icon combinations. Studied artisan food packaging trends, Swiss design and mid-century print aesthetics.",
    result:
      "A minimal geometric coffee bean icon paired with refined serif typography in earthy tones. The packaging system earned national retail placement within 6 months.",
    processImg: "/assets/generated/coffee-brand-sketch.dim_1000x700.jpg",
    finalImg: "/assets/generated/coffee-brand-final.dim_1200x800.jpg",
  },
  {
    id: 2,
    title: "VLTG",
    client: "VLTG Streetwear",
    category: "Brand Identity",
    tags: ["Logo Design", "Streetwear", "Typography"],
    challenge:
      "Design a bold youth culture brand that feels authentic in the streetwear space without borrowing from obvious references.",
    process:
      "Studied urban signage, gothic letterforms, underground zine aesthetics and 90s skate culture. Generated 35+ logo sketches before landing on the lightning concept.",
    result:
      "Angular lightning-bolt logomark with condensed type, electric yellow on black. The brand launched to immediate community adoption and 12k Instagram followers in week one.",
    processImg: "/assets/generated/coffee-brand-sketch.dim_1000x700.jpg",
    finalImg: "/assets/generated/streetwear-identity.dim_1200x800.jpg",
  },
  {
    id: 3,
    title: "Nova Drift",
    client: "Nova Drift / Self-initiated",
    category: "Album Artwork",
    tags: ["Album Art", "Illustration", "Music"],
    challenge:
      "Translate an ambient electronic music sound into a single captivating visual that works at thumbnail scale and vinyl sleeve scale.",
    process:
      "Explored cosmic imagery, aurora photography, watercolor textures and analog film processes. Made 8 full digital comps before the painterly aurora direction emerged.",
    result:
      "Painterly aurora landscape with cinematic silhouette, indie record aesthetic. The artwork was featured in design press and licensed for the physical vinyl release.",
    processImg: "/assets/generated/process-board.dim_1100x800.jpg",
    finalImg: "/assets/generated/album-cover.dim_1000x1000.jpg",
  },
  {
    id: 4,
    title: "Meridian Festival",
    client: "Meridian Music Festival",
    category: "Poster Design",
    tags: ["Poster", "Event", "Typography"],
    challenge:
      "Create a poster that works across print and digital, capturing festival energy while maintaining graphic sophistication for a diverse audience.",
    process:
      "Tested bold geometric compositions, gradient overlays, typographic hierarchies. The glowing orb concept emerged from experimenting with light-bleed printing techniques.",
    result:
      "Dark midnight blue poster with glowing orb gradients and condensed headline type. Printed across 2,000 street posters and became a collector item within the first weekend.",
    processImg: "/assets/generated/process-board.dim_1100x800.jpg",
    finalImg: "/assets/generated/festival-poster.dim_800x1100.jpg",
  },
  {
    id: 5,
    title: "Serene App",
    client: "Serene Wellness Inc.",
    category: "App Branding",
    tags: ["App Design", "Branding", "UI"],
    challenge:
      "Design an app icon and UI graphic language that feels calm but modern, appealing to both wellness practitioners and design-literate consumers.",
    process:
      "Explored botanical, abstract wave and soft geometric icon directions. Conducted user testing with 40 participants on 6 icon concepts before selecting the leaf/wave hybrid.",
    result:
      "Flowing leaf/wave icon in sage green gradient with a comprehensive UI kit. The app launched with 4.8-star rating and was featured in the App Store editorial.",
    processImg: "/assets/generated/coffee-brand-sketch.dim_1000x700.jpg",
    finalImg: "/assets/generated/mobile-app-branding.dim_1200x800.jpg",
  },
  {
    id: 6,
    title: "LUM\u00c9 Campaign",
    client: "LUM\u00c9 Luxury Skincare",
    category: "Social Media",
    tags: ["Social Media", "Campaign", "Luxury"],
    challenge:
      "Design a 6-week Instagram campaign for a luxury skincare launch that looks editorial and premium while driving measurable engagement and conversion.",
    process:
      "Developed visual grid strategy, typography system and content templates. Built a library of 48 post templates and tested 3 visual directions with A/B testing.",
    result:
      "Cohesive ivory and gold campaign grid with 340% engagement increase over previous content. The campaign was shortlisted for a European design award.",
    processImg: "/assets/generated/process-board.dim_1100x800.jpg",
    finalImg: "/assets/generated/social-media-campaign.dim_1200x800.jpg",
  },
];

export default function WorkSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const closeModal = () => setActiveProject(null);

  return (
    <section
      id="work"
      className="py-32 px-6"
      style={{ background: "var(--km-bg-2)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-violet)" }}
          >
            Case Studies
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">
            Featured Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => (
            <button
              type="button"
              key={proj.id}
              data-ocid={`work.item.${proj.id}`}
              className={`group glass-card overflow-hidden cursor-pointer text-left reveal reveal-delay-${Math.min((i % 3) + 1, 5)}`}
              onClick={() => setActiveProject(proj)}
            >
              <div
                className="relative overflow-hidden"
                style={{ height: "240px" }}
              >
                <img
                  src={proj.finalImg}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: "rgba(10,10,11,0.7)" }}
                >
                  <span
                    className="font-display font-bold text-sm tracking-[0.2em] uppercase"
                    style={{ color: "var(--km-amber)" }}
                  >
                    View Case Study
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3
                    className="font-display font-bold text-xl"
                    style={{ color: "var(--km-text)" }}
                  >
                    {proj.title}
                  </h3>
                  <span
                    className="font-body text-xs tracking-wider uppercase px-2 py-1 rounded"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      color: "var(--km-amber)",
                    }}
                  >
                    {proj.category}
                  </span>
                </div>
                <p
                  className="font-body text-sm mb-4"
                  style={{ color: "var(--km-text-muted)" }}
                >
                  {proj.client}
                </p>
                <div className="flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        color: "rgba(240,237,232,0.5)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          data-ocid="work.modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          style={{
            background: "rgba(0,0,0,0.88)",
            backdropFilter: "blur(8px)",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeModal();
          }}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl"
            style={{
              background: "#111115",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <button
              type="button"
              data-ocid="work.modal.close_button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "var(--km-text)",
              }}
            >
              &#x2715;
            </button>

            <div className="p-6 md:p-10">
              <span
                className="font-body text-xs tracking-[0.3em] uppercase"
                style={{ color: "var(--km-amber)" }}
              >
                {activeProject.category}
              </span>
              <h2
                className="font-display font-black text-3xl md:text-4xl mt-2 mb-1"
                style={{ color: "var(--km-text)" }}
              >
                {activeProject.title}
              </h2>
              <p
                className="font-body text-sm mb-8"
                style={{ color: "var(--km-text-muted)" }}
              >
                {activeProject.client}
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p
                    className="font-body text-xs tracking-[0.2em] uppercase mb-2"
                    style={{ color: "var(--km-violet)" }}
                  >
                    Process
                  </p>
                  <img
                    src={activeProject.processImg}
                    alt="Design process"
                    className="w-full rounded-xl object-cover"
                    style={{ height: "200px" }}
                  />
                </div>
                <div>
                  <p
                    className="font-body text-xs tracking-[0.2em] uppercase mb-2"
                    style={{ color: "var(--km-amber)" }}
                  >
                    Final Result
                  </p>
                  <img
                    src={activeProject.finalImg}
                    alt="Final design"
                    className="w-full rounded-xl object-cover"
                    style={{ height: "200px" }}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    label: "Challenge",
                    text: activeProject.challenge,
                    color: "var(--km-amber)",
                  },
                  {
                    label: "Process",
                    text: activeProject.process,
                    color: "var(--km-violet)",
                  },
                  {
                    label: "Result",
                    text: activeProject.result,
                    color: "oklch(70% 0.15 170)",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <p
                      className="font-body text-xs tracking-[0.2em] uppercase mb-3"
                      style={{ color: item.color }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="font-body text-sm"
                      style={{
                        color: "rgba(240,237,232,0.75)",
                        lineHeight: 1.7,
                      }}
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
