import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactData, siteConfig, footerData, navLinks } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm]   = useState({ name: "", email: "", checkin: "", checkout: "", guests: "2", notes: "" });
  const [sent, setSent]   = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-left",
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".contact-left", start: "top 80%" } }
      );
      gsap.fromTo(".contact-right",
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".contact-right", start: "top 80%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handle = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <section ref={sectionRef} id="contact" className="overflow-hidden"
      style={{ background: "var(--color-canvas)" }}
    >
      {/* Top border */}
      <div className="h-px w-full" style={{ background: "var(--color-linen)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — Info */}
          <div className="contact-left">
            <span className="section-label">{contactData.label}</span>
            <h2
              className="mt-4 font-display font-light leading-[0.95] mb-6"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,4.5rem)",
                color: "var(--color-mahogany)",
              }}
            >
              {contactData.heading.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? <em style={{ fontStyle: "italic" }}>{line}</em> : line}
                </span>
              ))}
            </h2>

            <div className="w-12 h-px mb-8" style={{ background: "var(--color-sand)" }} />

            <p className="font-body text-base leading-relaxed mb-10 max-w-sm"
              style={{ color: "var(--color-mist)" }}>
              {contactData.subheading}
            </p>

            {/* Contact info */}
            <div className="space-y-6">
              {[
                { label: "Phone",   value: siteConfig.phone,   icon: "📞" },
                { label: "Email",   value: siteConfig.email,   icon: "✉️" },
                { label: "Address", value: siteConfig.address, icon: "📍" },
                { label: "Check-in / Check-out", value: `${siteConfig.checkIn} / ${siteConfig.checkOut}`, icon: "🕐" },
              ].map(item => (
                <div key={item.label} className="flex gap-4 items-start">
                  <span className="text-lg mt-0.5">{item.icon}</span>
                  <div>
                    <span className="font-body text-[10px] tracking-widest uppercase block mb-0.5"
                      style={{ color: "var(--color-sand)" }}>
                      {item.label}
                    </span>
                    <span className="font-body text-sm" style={{ color: "var(--color-bark)" }}>
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="mt-8 pt-8 border-t" style={{ borderColor: "var(--color-linen)" }}>
              <span className="font-body text-[10px] tracking-widest uppercase block mb-4"
                style={{ color: "var(--color-sand)" }}>
                Follow Us
              </span>
              <div className="flex gap-5">
                {footerData.socials.map(s => (
                  <a key={s.label} href={s.href}
                    className="font-body text-xs tracking-wide uppercase pb-px border-b border-transparent transition-all duration-300"
                    style={{ color: "var(--color-mist)" }}
                    onMouseEnter={e => { (e.target as HTMLElement).style.color = "var(--color-spice)"; (e.target as HTMLElement).style.borderColor = "var(--color-spice)"; }}
                    onMouseLeave={e => { (e.target as HTMLElement).style.color = "var(--color-mist)"; (e.target as HTMLElement).style.borderColor = "transparent"; }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Reservation form */}
          <div className="contact-right">
            <div
              className="p-8 lg:p-10"
              style={{ background: "var(--color-ivory)", border: "1px solid var(--color-linen)" }}
            >
              <h3 className="font-accent font-bold text-2xl mb-2"
                style={{ fontFamily: "var(--font-accent)", color: "var(--color-mahogany)" }}>
                Reserve Your Room
              </h3>
              <p className="font-body text-sm mb-8" style={{ color: "var(--color-mist)" }}>
                Fill in your details and our team will confirm within 2 hours.
              </p>

              {sent ? (
                <div className="py-12 text-center">
                  <div className="text-4xl mb-4">🌿</div>
                  <h4 className="font-display text-2xl font-light mb-2"
                    style={{ fontFamily: "var(--font-display)", color: "var(--color-mahogany)" }}>
                    Reservation Received
                  </h4>
                  <p className="font-body text-sm" style={{ color: "var(--color-mist)" }}>
                    Thank you, {form.name}. We'll be in touch within 2 hours to confirm your booking.
                  </p>
                </div>
              ) : (
                <form onSubmit={handle} className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    {[
                      { id: "name",     label: "Full Name",    placeholder: "Jane Smith",          type: "text",  span: "col-span-2" },
                      { id: "email",    label: "Email",        placeholder: "jane@example.com",    type: "email", span: "col-span-2 sm:col-span-1" },
                      { id: "guests",   label: "Guests",       placeholder: "2 Adults",            type: "text",  span: "col-span-2 sm:col-span-1" },
                      { id: "checkin",  label: "Check In",     placeholder: "",                    type: "date",  span: "col-span-2 sm:col-span-1" },
                      { id: "checkout", label: "Check Out",    placeholder: "",                    type: "date",  span: "col-span-2 sm:col-span-1" },
                    ].map(f => (
                      <div key={f.id} className={f.span}>
                        <label className="font-body text-[10px] tracking-widest uppercase block mb-1.5"
                          style={{ color: "var(--color-sand)" }}>
                          {f.label}
                        </label>
                        <input
                          type={f.type}
                          placeholder={f.placeholder}
                          required={f.id !== "guests"}
                          value={(form as any)[f.id]}
                          onChange={e => setForm(s => ({ ...s, [f.id]: e.target.value }))}
                          className="booking-input"
                        />
                      </div>
                    ))}
                    <div className="col-span-2">
                      <label className="font-body text-[10px] tracking-widest uppercase block mb-1.5"
                        style={{ color: "var(--color-sand)" }}>
                        Special Requests
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Any special requirements or preferences…"
                        value={form.notes}
                        onChange={e => setForm(s => ({ ...s, notes: e.target.value }))}
                        className="booking-input resize-none"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center mt-2">
                    Request Reservation →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer style={{ background: "var(--color-bark)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Top row */}
          <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10 border-b"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}>

            {/* Brand */}
            <div>
              <h4
                className="font-display text-2xl font-light tracking-widest text-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {siteConfig.hotelName.toUpperCase()}
              </h4>
              <p className="font-body text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                {footerData.tagline}
              </p>
              <div className="mt-4 flex gap-4">
                {footerData.socials.map(s => (
                  <a key={s.label} href={s.href}
                    className="font-body text-[10px] tracking-widest uppercase transition-colors duration-300"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                    onMouseEnter={e => { (e.target as HTMLElement).style.color = "var(--color-sand)"; }}
                    onMouseLeave={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.4)"; }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <span className="font-body text-[10px] tracking-[0.25em] uppercase block mb-4"
                style={{ color: "var(--color-sand)" }}>
                Quick Links
              </span>
              <div className="flex flex-col gap-2">
                {navLinks.map(l => (
                  <button
                    key={l.href}
                    onClick={() => document.getElementById(l.href)?.scrollIntoView({ behavior: "smooth" })}
                    className="font-body text-sm text-left transition-colors duration-300 w-fit"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                    onMouseEnter={e => { (e.target as HTMLElement).style.color = "var(--color-sand)"; }}
                    onMouseLeave={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Address */}
            <div>
              <span className="font-body text-[10px] tracking-[0.25em] uppercase block mb-4"
                style={{ color: "var(--color-sand)" }}>
                Find Us
              </span>
              <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                {siteConfig.address}
              </p>
              <p className="font-body text-sm mt-3" style={{ color: "rgba(255,255,255,0.5)" }}>
                {siteConfig.phone}
              </p>
              <p className="font-body text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                {siteConfig.email}
              </p>
            </div>
          </div>

          {/* Bottom row */}
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              {footerData.copyright}
            </p>
            <div className="flex gap-6">
              {footerData.links.map(l => (
                <a key={l.label} href={l.href}
                  className="font-body text-xs transition-colors duration-300"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                  onMouseEnter={e => { (e.target as HTMLElement).style.color = "var(--color-sand)"; }}
                  onMouseLeave={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.3)"; }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;