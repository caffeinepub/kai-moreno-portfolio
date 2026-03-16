import { Toaster } from "@/components/ui/sonner";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import AboutSection from "./components/AboutSection";
import ArtworkFeedbackSection from "./components/ArtworkFeedbackSection";
import ContactSection from "./components/ContactSection";
import GallerySection from "./components/GallerySection";
import HeroCanvas from "./components/HeroCanvas";
import MockupsSection from "./components/MockupsSection";
import NavBar from "./components/NavBar";
import ProcessSection from "./components/ProcessSection";
import ServicesSection from "./components/ServicesSection";
import SkillsSection from "./components/SkillsSection";
import WorkSection from "./components/WorkSection";
import { useActor } from "./hooks/useActor";

export default function App() {
  const scrollY = useRef(0);
  const [, forceUpdate] = useState(0);
  const { actor } = useActor();

  useEffect(() => {
    const onScroll = () => {
      scrollY.current = window.scrollY;
      forceUpdate((n) => n + 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    const elements = document.querySelectorAll(".reveal");
    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleContactSubmit = useCallback(
    async (name: string, email: string, subject: string, message: string) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitContactMessage(name, email, subject, message);
      toast.success("Message sent! I'll get back to you soon.");
    },
    [actor],
  );

  const navSolid = scrollY.current > 60;

  return (
    <div className="min-h-screen" style={{ background: "var(--km-bg)" }}>
      <Toaster position="top-right" theme="dark" />
      <NavBar solid={navSolid} />

      <section
        id="hero"
        data-ocid="hero.section"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-[0.035] pointer-events-none z-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        <HeroCanvas />

        <div className="relative z-20 text-center px-6 max-w-6xl mx-auto">
          <div className="overflow-hidden mb-2">
            <h1
              className="font-display font-black leading-none tracking-[-0.04em] reveal"
              style={{
                fontSize: "clamp(5rem, 18vw, 18rem)",
                color: "var(--km-text)",
                textShadow: "0 0 120px oklch(75% 0.18 60 / 0.15)",
              }}
            >
              GOPAL
            </h1>
          </div>
          <div className="overflow-hidden mb-6">
            <h1
              className="font-display font-black leading-none tracking-[-0.04em] reveal reveal-delay-1"
              style={{
                fontSize: "clamp(5rem, 18vw, 18rem)",
                color: "transparent",
                WebkitTextStroke: "1px rgba(240,237,232,0.4)",
                textShadow: "none",
              }}
            >
              KRISHNA
            </h1>
          </div>
          <p
            className="reveal reveal-delay-2 font-display font-semibold tracking-[0.3em] uppercase text-sm md:text-base mb-6"
            style={{ color: "var(--km-amber)" }}
          >
            Graphic Designer &amp; Visual Storyteller
          </p>
          <p
            className="reveal reveal-delay-3 font-body font-light italic text-lg md:text-xl max-w-lg mx-auto"
            style={{ color: "rgba(240,237,232,0.5)" }}
          >
            &ldquo;Great design doesn&rsquo;t just decorate ideas &mdash; it
            gives them meaning.&rdquo;
          </p>
        </div>

        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce-y"
          style={{ color: "rgba(240,237,232,0.4)" }}
        >
          <span
            className="text-xs tracking-[0.2em] uppercase font-body"
            style={{ fontSize: "0.65rem" }}
          >
            Scroll
          </span>
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M10 4v12M4 10l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      <AboutSection />
      <ServicesSection />
      <WorkSection />
      <MockupsSection />
      <ArtworkFeedbackSection />
      <GallerySection />
      <ProcessSection />
      <SkillsSection />
      <ContactSection onSubmit={handleContactSubmit} />

      <footer
        className="py-8 border-t"
        style={{ borderColor: "var(--km-glass-border)" }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="font-body text-sm"
            style={{ color: "var(--km-text-muted)" }}
          >
            &copy; {new Date().getFullYear()} Gopal Krishna &mdash; Crafted with
            intention
          </p>
          <p
            className="font-body text-sm"
            style={{ color: "var(--km-text-muted)" }}
          >
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--km-amber)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
