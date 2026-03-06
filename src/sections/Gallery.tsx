import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { galleryData } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const sizeMap: Record<string, string> = {
  large:  "col-span-2 row-span-2",
  medium: "col-span-2 md:col-span-1 row-span-1",
  small:  "col-span-1 row-span-1",
};

const Gallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");

  const cats     = ["All", ...Array.from(new Set(galleryData.items.map(i => i.cat)))];
  const filtered = filter === "All" ? galleryData.items : galleryData.items.filter(i => i.cat === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".gallery-header",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".gallery-header", start: "top 85%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(gridRef.current.querySelectorAll(".gallery-item"),
      { scale: 0.92, opacity: 0 },
      { scale: 1, opacity: 1, stagger: 0.06, duration: 0.65, ease: "power3.out" }
    );
  }, [filtered]);

  return (
    <section ref={sectionRef} id="gallery" className="py-24 lg:py-36 overflow-hidden"
      style={{ background: "var(--color-parchment)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="gallery-header flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="section-label">{galleryData.label}</span>
            <h2
              className="mt-4 font-display font-light leading-[0.95]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,4.5rem)",
                color: "var(--color-mahogany)",
              }}
            >
              {galleryData.heading.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? <em style={{ fontStyle: "italic" }}>{line}</em> : line}
                </span>
              ))}
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {cats.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="font-body text-[10px] tracking-widest uppercase px-4 py-2 border transition-all duration-300"
                style={{
                  borderColor: filter === cat ? "var(--color-spice)" : "var(--color-linen)",
                  background:  filter === cat ? "var(--color-spice)" : "transparent",
                  color:       filter === cat ? "var(--color-ivory)" : "var(--color-mist)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] gap-3"
        >
          {filtered.map(item => (
            <div
              key={item.id}
              className={`gallery-item ${sizeMap[item.size] || sizeMap.small}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="gallery-overlay">
                <div>
                  <span className="font-body text-[10px] tracking-widest uppercase block mb-1"
                    style={{ color: "var(--color-sand)" }}>
                    {item.cat}
                  </span>
                  <span className="font-accent text-sm text-white/90"
                    style={{ fontFamily: "var(--font-accent)" }}>
                    {item.alt}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;