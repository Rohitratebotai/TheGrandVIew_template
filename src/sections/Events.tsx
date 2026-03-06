import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { eventsData } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const Events: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".events-header",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".events-header", start: "top 85%" } }
      );
      gsap.fromTo(".event-venue",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: ".events-venues", start: "top 78%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="events" className="py-24 lg:py-36 overflow-hidden"
      style={{ background: "var(--color-canvas)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="events-header grid lg:grid-cols-2 gap-10 items-end mb-14">
          <div>
            <span className="section-label">{eventsData.label}</span>
            <h2
              className="mt-4 font-display font-light leading-[0.95]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,4.5rem)",
                color: "var(--color-mahogany)",
              }}
            >
              {eventsData.heading.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? <em style={{ fontStyle: "italic" }}>{line}</em> : line}
                </span>
              ))}
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <p className="font-body text-base leading-relaxed lg:text-right lg:max-w-sm"
              style={{ color: "var(--color-mist)" }}>
              {eventsData.subheading}
            </p>
            <button
              className="btn-primary w-fit"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {eventsData.cta} →
            </button>
          </div>
        </div>

        {/* Venue cards */}
        <div className="events-venues grid grid-cols-1 md:grid-cols-3 gap-6">
          {eventsData.venues.map((venue, i) => (
            <div
              key={i}
              className="event-venue group card-hover overflow-hidden"
              style={{ border: "1px solid var(--color-linen)", background: "var(--color-ivory)" }}
            >
              <div className="img-zoom h-56 relative">
                <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
                {/* Capacity badge */}
                <div
                  className="absolute top-4 right-4 px-3 py-1.5"
                  style={{ background: "rgba(250,247,242,0.92)", backdropFilter: "blur(8px)" }}
                >
                  <span className="font-body text-[10px] tracking-widest uppercase"
                    style={{ color: "var(--color-spice)" }}>
                    {venue.capacity}
                  </span>
                </div>
              </div>

              <div className="p-7">
                <h3
                  className="font-accent font-bold text-xl mb-2 group-hover:text-spice transition-colors duration-300"
                  style={{ fontFamily: "var(--font-accent)", color: "var(--color-mahogany)" }}
                >
                  {venue.name}
                </h3>

                <div className="flex gap-4 mb-4">
                  <span className="font-body text-xs" style={{ color: "var(--color-mist)" }}>
                    📐 {venue.area}
                  </span>
                </div>

                <div
                  className="pt-4 mt-2"
                  style={{ borderTop: "1px solid var(--color-linen)" }}
                >
                  <span className="font-body text-[10px] tracking-widest uppercase block mb-1"
                    style={{ color: "var(--color-sand)" }}>
                    Ideal for
                  </span>
                  <span className="font-body text-sm" style={{ color: "var(--color-bark)" }}>
                    {venue.ideal}
                  </span>
                </div>

                {/* Hover reveal line */}
                <div
                  className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: "var(--color-spice)" }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Decorative quote strip */}
        <div
          className="mt-16 py-12 px-10 text-center relative overflow-hidden"
          style={{ background: "var(--color-parchment)", border: "1px solid var(--color-linen)" }}
        >
          <div
            className="absolute top-4 left-1/2 -translate-x-1/2 font-display text-8xl leading-none select-none"
            style={{ color: "var(--color-linen)", fontFamily: "var(--font-display)" }}
          >
            ❝
          </div>
          <p
            className="relative font-accent italic text-xl lg:text-2xl max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-accent)", color: "var(--color-mahogany)" }}
          >
            "The Grandview turned our wedding into the most magical night of our lives.
            Every detail was perfection."
          </p>
          <span className="mt-4 block font-body text-xs tracking-widest uppercase"
            style={{ color: "var(--color-sand)" }}>
            — Sarah & James, 2024
          </span>
        </div>

      </div>
    </section>
  );
};

export default Events;