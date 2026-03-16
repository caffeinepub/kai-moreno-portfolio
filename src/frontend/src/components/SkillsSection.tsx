import { useEffect, useRef } from "react";

const skills = [
  { label: "Branding", pct: 95 },
  { label: "Logo Design", pct: 98 },
  { label: "Typography", pct: 92 },
  { label: "Layout Design", pct: 90 },
  { label: "Social Media Graphics", pct: 88 },
  { label: "Poster Design", pct: 94 },
  { label: "Creative Direction", pct: 85 },
  { label: "Visual Storytelling", pct: 96 },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const fills =
            section.querySelectorAll<HTMLElement>(".skill-bar-fill");
          for (const el of fills) {
            const pct = el.getAttribute("data-pct") || "0";
            el.style.width = `${pct}%`;
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-ocid="skills.section"
      className="py-32 px-6"
      style={{ background: "var(--km-bg)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-amber)" }}
          >
            Expertise
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">
            Skills &amp; Expertise
          </h2>
        </div>

        <div className="space-y-8 reveal reveal-delay-2">
          {skills.map((skill, i) => (
            <div key={skill.label}>
              <div className="flex justify-between items-center mb-3">
                <span
                  className="font-display font-semibold text-sm tracking-wide"
                  style={{ color: "var(--km-text)" }}
                >
                  {skill.label}
                </span>
                <span
                  className="font-display font-bold text-sm"
                  style={{
                    color: i % 2 === 0 ? "var(--km-amber)" : "var(--km-violet)",
                  }}
                >
                  {skill.pct}%
                </span>
              </div>
              <div
                className="h-1.5 w-full rounded-full"
                style={{ background: "rgba(255,255,255,0.07)" }}
              >
                <div
                  className="skill-bar-fill"
                  data-pct={skill.pct}
                  style={{ transitionDelay: `${i * 0.1}s` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
