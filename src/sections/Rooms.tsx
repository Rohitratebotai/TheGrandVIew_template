import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { roomsData } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const Rooms: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".rooms-header",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".rooms-header", start: "top 85%" } }
      );
      gsap.fromTo(".room-card",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: ".rooms-grid", start: "top 80%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="rooms" className="py-24 lg:py-36 overflow-hidden"
      style={{ background: "var(--color-parchment)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="rooms-header text-center mb-16">
          <span className="section-label justify-center">{roomsData.label}</span>
          <h2
            className="mt-4 font-display font-light leading-[0.95]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.4rem,4.5vw,4.5rem)",
              color: "var(--color-mahogany)",
            }}
          >
            {roomsData.heading.split("\n").map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <em style={{ fontStyle: "italic" }}>{line}</em> : line}
              </span>
            ))}
          </h2>
          <p className="mt-4 font-body text-base max-w-xl mx-auto" style={{ color: "var(--color-mist)" }}>
            {roomsData.subheading}
          </p>
        </div>

        {/* Cards */}
        <div className="rooms-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {roomsData.items.map((room, i) => (
            <div
              key={room.id}
              className="room-card card-hover bg-ivory flex flex-col"
              style={{ border: "1px solid var(--color-linen)" }}
            >
              {/* Image */}
              <div className="img-zoom h-60">
                <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
              </div>

              {/* Info */}
              <div className="flex flex-col flex-1 p-7">
                {/* Meta row */}
                <div className="flex items-center gap-4 mb-3">
                  {[room.size, room.bed, room.guests].map((m, j) => (
                    <span key={j} className="font-body text-[10px] tracking-widest uppercase"
                      style={{ color: "var(--color-sand)" }}>
                      {j > 0 && <span className="mr-4 text-linen">·</span>}
                      {m}
                    </span>
                  ))}
                </div>

                <h3
                  className="font-accent font-bold text-xl mb-3"
                  style={{ fontFamily: "var(--font-accent)", color: "var(--color-mahogany)" }}
                >
                  {room.name}
                </h3>

                <p className="font-body text-sm leading-relaxed mb-5 flex-1"
                  style={{ color: "var(--color-mist)" }}>
                  {room.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.features.map(f => (
                    <span key={f}
                      className="font-body text-[10px] tracking-wide px-3 py-1 border"
                      style={{ borderColor: "var(--color-linen)", color: "var(--color-spice)", background: "var(--color-canvas)" }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-5"
                  style={{ borderTop: "1px solid var(--color-linen)" }}>
                  <span className="font-display text-lg font-medium"
                    style={{ fontFamily: "var(--font-display)", color: "var(--color-spice)" }}>
                    {room.price}
                  </span>
                  <button
                    className="btn-outline text-xs py-2 px-5"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Rooms;