import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { navLinks, siteConfig } from "../data/siteData";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen]     = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [activeSection, setActive]  = useState("hero");
  const navRef      = useRef<HTMLElement>(null);
  const mobileRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const ids = navLinks.map(l => document.getElementById(l.href));
      let cur = "hero";
      ids.forEach(el => { if (el && el.getBoundingClientRect().top <= 100) cur = el.id; });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -70, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
    );
  }, []);

  useEffect(() => {
    if (!mobileRef.current) return;
    if (menuOpen) {
      gsap.fromTo(mobileRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.45, ease: "power3.out" }
      );
      gsap.fromTo(mobileRef.current.querySelectorAll(".mob-item"),
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.07, duration: 0.35, ease: "power2.out", delay: 0.1 }
      );
    } else {
      gsap.to(mobileRef.current, { height: 0, opacity: 0, duration: 0.3, ease: "power3.in" });
    }
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const isHero = activeSection === "hero" && !scrolled;

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen ? "navbar-light" : "navbar-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="flex flex-col items-start">
            <span className={`font-display text-xl lg:text-2xl font-semibold tracking-widest transition-colors duration-300 ${
              isHero ? "text-white" : "text-bark"
            }`}
            style={{ fontFamily: "var(--font-display)" }}>
              {siteConfig.hotelName.toUpperCase()}
            </span>
            <span className={`font-body text-[9px] tracking-[0.35em] uppercase transition-colors duration-300 ${
              isHero ? "text-white/60" : "text-mist"
            }`}>
              New York
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 7).map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`relative font-body text-xs tracking-widest uppercase transition-colors duration-300 group ${
                  activeSection === link.href
                    ? isHero ? "text-white" : "text-spice"
                    : isHero ? "text-white/70 hover:text-white" : "text-mist hover:text-bark"
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-spice transition-all duration-300 ${
                  activeSection === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </button>
            ))}
          </div>

          {/* Book Now CTA */}
          <button
            onClick={() => scrollTo("contact")}
            className="hidden lg:block btn-primary text-xs"
          >
            Book Now
          </button>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[0,1,2].map(i => (
              <span key={i} className={`block h-px w-6 transition-all duration-300 ${
                isHero && !menuOpen ? "bg-white" : "bg-bark"
              } ${
                menuOpen && i === 0 ? "rotate-45 translate-y-2" :
                menuOpen && i === 1 ? "opacity-0 w-0" :
                menuOpen && i === 2 ? "-rotate-45 -translate-y-2" : ""
              }`} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div ref={mobileRef} className="lg:hidden overflow-hidden h-0 opacity-0 navbar-light border-t border-linen">
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={`mob-item text-left font-display text-2xl tracking-wide transition-colors duration-300 ${
                activeSection === link.href ? "text-spice" : "text-bark hover:text-spice"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            className="mob-item btn-primary w-fit mt-2"
          >
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;