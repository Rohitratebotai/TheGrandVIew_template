import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { amenitiesData } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const Amenities: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".amenities-header",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".amenities-header", start: "top 85%" } }
      );
      gsap.fromTo(".amenity-item",
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: ".amenities-grid", start: "top 78%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="amenities" className="py-24 lg:py-36 overflow-hidden"
      style={{ background: "var(--color-parchment)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="amenities-header text-center mb-16">
          <span className="section-label justify-center">{amenitiesData.label}</span>
          <h2
            className="mt-4 font-display font-light leading-[0.95]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.4rem,4.5vw,4.5rem)",
              color: "var(--color-mahogany)",
            }}
          >
            {amenitiesData.heading.split("\n").map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <em style={{ fontStyle: "italic" }}>{line}</em> : line}
              </span>
            ))}
          </h2>
          <p className="mt-4 font-body text-base max-w-xl mx-auto" style={{ color: "var(--color-mist)" }}>
            {amenitiesData.subheading}
          </p>
        </div>

        {/* Grid */}
        <div className="amenities-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {amenitiesData.items.map((item, i) => (
            <div key={i} className="amenity-item amenity-card group">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-4 transition-colors duration-300"
                style={{ background: "var(--color-linen)" }}
              >
                {item.icon}
              </div>
              <h4
                className="font-accent font-bold text-base mb-2 transition-colors duration-300 group-hover:text-spice"
                style={{ fontFamily: "var(--font-accent)", color: "var(--color-mahogany)" }}
              >
                {item.title}
              </h4>
              <p className="font-body text-xs leading-relaxed" style={{ color: "var(--color-mist)" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="mt-16 flex flex-col md:flex-row items-center justify-between gap-6 px-10 py-8"
          style={{ background: "var(--color-spice)" }}
        >
          <div>
            <h3
              className="font-display text-2xl lg:text-3xl font-light text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <em style={{ fontStyle: "italic" }}>Inclusive packages</em> available for all guests
            </h3>
            <p className="font-body text-sm text-white/70 mt-1">
              Spa, dining and business bundles — ask our concierge for details.
            </p>
          </div>
          <button
            className="btn-outline-white shrink-0"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Packages →
          </button>
        </div>

      </div>
    </section>
  );
};

export default Amenities;