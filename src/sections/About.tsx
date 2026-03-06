import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutData } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal
      gsap.fromTo(".about-img",
        { clipPath: "inset(100% 0 0 0)", scale: 1.1 },
        {
          clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.3, ease: "power3.inOut",
          scrollTrigger: { trigger: ".about-img", start: "top 80%" },
        }
      );
      // Text elements
      gsap.fromTo(".about-text-el",
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: ".about-text-block", start: "top 80%" },
        }
      );
      // Stats
      gsap.fromTo(".about-stat",
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".about-stats", start: "top 82%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 lg:py-36 bg-canvas overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative about-img order-2 lg:order-1" style={{ clipPath: "inset(100% 0 0 0)" }}>
            <img
              src={aboutData.image}
              alt="Hotel interior"
              className="w-full h-[520px] object-cover"
            />
            {/* Floating badge */}
            <div
              className="absolute -bottom-6 -right-6 hidden lg:flex flex-col items-center justify-center w-32 h-32 text-center"
              style={{ background: "var(--color-spice)" }}
            >
              <span className="font-display text-3xl font-light text-white">35</span>
              <span className="font-body text-[9px] tracking-widest uppercase text-white/80 mt-1">Years of<br/>Excellence</span>
            </div>
          </div>

          {/* Text */}
          <div className="about-text-block order-1 lg:order-2">
            <span className="section-label about-text-el">{aboutData.label}</span>

            <h2
              className="about-text-el mt-4 mb-6 font-display font-light leading-[0.95]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,4.5rem)",
                color: "var(--color-mahogany)",
              }}
            >
              {aboutData.heading.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? <em style={{ fontStyle: "italic" }}>{line}</em> : line}
                </span>
              ))}
            </h2>

            <div className="about-text-el w-16 h-px mb-6" style={{ background: "var(--color-sand)" }} />

            <p className="about-text-el font-body text-base leading-relaxed mb-4" style={{ color: "var(--color-mist)" }}>
              {aboutData.body}
            </p>
            <p className="about-text-el font-body text-base leading-relaxed" style={{ color: "var(--color-mist)" }}>
              {aboutData.body2}
            </p>

            <button
              className="about-text-el btn-outline mt-8"
              onClick={() => document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" })}
            >
              Discover Our Rooms
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="about-stats grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-12 border-t border-linen">
          {aboutData.stats.map((s, i) => (
            <div key={i} className="about-stat text-center py-8" style={{ borderRight: i < 3 ? "1px solid var(--color-linen)" : "none" }}>
              <div
                className="font-display font-light mb-1"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,4vw,3.5rem)", color: "var(--color-spice)" }}
              >
                {s.value}
              </div>
              <div className="font-body text-xs tracking-widest uppercase" style={{ color: "var(--color-mist)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;