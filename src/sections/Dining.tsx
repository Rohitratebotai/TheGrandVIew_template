import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { diningData } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const Dining: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".dining-header",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".dining-header", start: "top 85%" } }
      );
      gsap.fromTo(".dining-hero-img",
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.3, ease: "power3.out",
          scrollTrigger: { trigger: ".dining-hero-img", start: "top 80%" } }
      );
      gsap.fromTo(".dining-card",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".dining-cards", start: "top 80%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const highlight = diningData.venues.find(v => v.highlight);
  const others    = diningData.venues.filter(v => !v.highlight);

  return (
    <section ref={sectionRef} id="dining" className="py-24 lg:py-36 overflow-hidden"
      style={{ background: "var(--color-canvas)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="dining-header grid lg:grid-cols-2 gap-8 items-end mb-14">
          <div>
            <span className="section-label">{diningData.label}</span>
            <h2
              className="mt-4 font-display font-light leading-[0.95]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,4.5rem)",
                color: "var(--color-mahogany)",
              }}
            >
              {diningData.heading.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? <em style={{ fontStyle: "italic" }}>{line}</em> : line}
                </span>
              ))}
            </h2>
          </div>
          <p className="font-body text-base leading-relaxed lg:max-w-sm lg:ml-auto"
            style={{ color: "var(--color-mist)" }}>
            {diningData.subheading}
          </p>
        </div>

        {/* Hero venue */}
        {highlight && (
          <div className="relative mb-6 overflow-hidden dining-hero-img group"
            style={{ height: "clamp(300px,45vw,520px)" }}>
            <img src={highlight.image} alt={highlight.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(to right, rgba(20,10,4,0.6) 0%, transparent 65%)" }} />
            <div className="absolute inset-0 flex items-end p-10 lg:p-14">
              <div className="max-w-lg">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase mb-2 block"
                  style={{ color: "var(--color-sand)" }}>
                  {highlight.floor} · {highlight.cuisine}
                </span>
                <h3 className="font-display text-3xl lg:text-5xl font-light text-white mb-3"
                  style={{ fontFamily: "var(--font-display)" }}>
                  {highlight.name}
                </h3>
                <p className="font-body text-sm text-white/75 leading-relaxed mb-5 max-w-md">
                  {highlight.description}
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-body text-xs text-white/60 tracking-wide">
                    Open daily · {highlight.hours}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other venues */}
        <div className="dining-cards grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map(venue => (
            <div key={venue.name}
              className="dining-card card-hover flex gap-0 overflow-hidden"
              style={{ border: "1px solid var(--color-linen)", background: "var(--color-ivory)" }}
            >
              <div className="img-zoom w-2/5 min-h-[200px] shrink-0">
                <img src={venue.image} alt={venue.name}
                  className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center p-6 lg:p-8">
                <span className="font-body text-[10px] tracking-widest uppercase mb-2"
                  style={{ color: "var(--color-spice)" }}>
                  {venue.floor} · {venue.cuisine}
                </span>
                <h3 className="font-accent font-bold text-lg mb-2"
                  style={{ fontFamily: "var(--font-accent)", color: "var(--color-mahogany)" }}>
                  {venue.name}
                </h3>
                <p className="font-body text-sm leading-relaxed mb-3"
                  style={{ color: "var(--color-mist)" }}>
                  {venue.description}
                </p>
                <span className="font-body text-xs tracking-wide"
                  style={{ color: "var(--color-sand)" }}>
                  {venue.hours}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Dining;