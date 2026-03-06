import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { heroData, siteConfig } from "../data/siteData";

const Hero: React.FC = () => {
  const tagRef      = useRef<HTMLSpanElement>(null);
  const h1Ref       = useRef<HTMLHeadingElement>(null);
  const subRef      = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const bookingRef  = useRef<HTMLDivElement>(null);
  const overlayRef  = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    tl.fromTo(overlayRef.current,
      { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power2.out" }
    )
    .fromTo(tagRef.current,
      { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "-=0.5"
    )
    .fromTo(h1Ref.current,
      { y: 70, opacity: 0, skewY: 2 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.1, ease: "power4.out" }, "-=0.4"
    )
    .fromTo(subRef.current,
      { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.5"
    )
    .fromTo(ctaRef.current,
      { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.4"
    )
    .fromTo(bookingRef.current,
      { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, "-=0.3"
    );
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroData.image}
          alt="The Grandview Hotel"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div
          ref={overlayRef}
          className="absolute inset-0 opacity-0"
          style={{
            background: "linear-gradient(to right, rgba(20,10,4,0.72) 0%, rgba(20,10,4,0.3) 60%, rgba(20,10,4,0.1) 100%)"
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-48">
        <span ref={tagRef} className="inline-flex items-center gap-3 mb-5 opacity-0">
          <span className="w-6 h-px bg-white/60" />
          <span className="font-body text-xs text-white/70 tracking-[0.3em] uppercase">
            {heroData.badge}
          </span>
        </span>

        <h1
          ref={h1Ref}
          className="font-display font-light text-white leading-[0.93] mb-6 opacity-0"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 8vw, 7.5rem)",
          }}
        >
          {heroData.headline.split("\n").map((line, i) => (
            <span key={i} className="block">
              {i === 1 ? (
                <em style={{ fontStyle: "italic", color: "#e8c98a" }}>{line}</em>
              ) : line}
            </span>
          ))}
        </h1>

        <p
          ref={subRef}
          className="font-body text-white/75 text-base lg:text-lg max-w-lg leading-relaxed mb-10 opacity-0"
        >
          {heroData.subheadline}
        </p>

        <div ref={ctaRef} className="flex flex-wrap gap-4 opacity-0">
          <button onClick={() => scrollTo(heroData.cta.href)} className="btn-primary">
            {heroData.cta.label} <span>→</span>
          </button>
          <button onClick={() => scrollTo(heroData.ctaSecondary.href)} className="btn-outline-white">
            {heroData.ctaSecondary.label}
          </button>
        </div>
      </div>

      {/* Booking bar — floats above the fold bottom */}
      <div
        ref={bookingRef}
        className="absolute bottom-0 left-0 right-0 opacity-0 z-20"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-0">
          <div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-0 shadow-2xl"
            style={{ background: "rgba(255,253,248,0.97)", borderTop: "3px solid var(--color-spice)" }}
          >
            {[
              { label: "Check In",   placeholder: "DD / MM / YYYY", type: "date" },
              { label: "Check Out",  placeholder: "DD / MM / YYYY", type: "date" },
              { label: "Guests",     placeholder: "2 Adults",       type: "text" },
              { label: "Room Type",  placeholder: "Any Room",       type: "text" },
            ].map((field, i) => (
              <div key={i} className="px-6 py-5 border-r border-linen last:border-r-0 flex flex-col gap-1">
                <label className="font-body text-[10px] tracking-widest uppercase text-mist">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  className="booking-input text-sm"
                />
              </div>
            ))}
            <button
              onClick={() => scrollTo("contact")}
              className="btn-primary col-span-2 md:col-span-4 lg:col-span-1 justify-center py-6 text-sm"
              style={{ borderRadius: 0 }}
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;