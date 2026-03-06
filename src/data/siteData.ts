// ================================================================
//  HOTEL SITE DATA  — Edit all content here
// ================================================================

export const siteConfig = {
  hotelName:  "The Grandview",
  tagline:    "Where Every Stay Becomes a Story",
  phone:      "+1 (800) 555-0199",
  email:      "reservations@thegrandview.com",
  address:    "12 Skyline Boulevard, Downtown, New York, NY 10001",
  checkIn:    "3:00 PM",
  checkOut:   "12:00 PM",
};

export const navLinks = [
  { label: "Home",      href: "hero" },
  { label: "About",     href: "about" },
  { label: "Rooms",     href: "rooms" },
  { label: "Dining",    href: "dining" },
  { label: "Amenities", href: "amenities" },
  { label: "Events",    href: "events" },
  { label: "Gallery",   href: "gallery" },
  { label: "Contact",   href: "contact" },
];

// ── Hero ────────────────────────────────────────────────────────
export const heroData = {
  headline:    "A Refined Stay\nin the Heart\nof the City",
  subheadline: "Experience the perfect balance of business efficiency and luxury comfort at The Grandview — your urban sanctuary in downtown New York.",
  image:       "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=85",
  cta:         { label: "Book Your Stay",  href: "contact" },
  ctaSecondary:{ label: "Explore Rooms",   href: "rooms" },
  badge:       "Est. 1987 · New York",
};

// ── About ───────────────────────────────────────────────────────
export const aboutData = {
  label:   "Our Story",
  heading: "Crafted for the\nDiscerning Traveller",
  body:    "Since 1987, The Grandview has stood as New York's premier business hotel — a place where the world's most accomplished professionals come to work, rest, and be inspired. Our 22-floor property offers sweeping city views, award-winning service, and spaces designed to elevate every moment of your stay.",
  body2:   "From the meticulously appointed suites to our signature rooftop restaurant, every detail has been curated with intentionality and care.",
  stats: [
    { value: "320",  label: "Rooms & Suites" },
    { value: "35+",  label: "Years of Excellence" },
    { value: "4",    label: "Dining Venues" },
    { value: "98%",  label: "Guest Satisfaction" },
  ],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80",
};

// ── Rooms ───────────────────────────────────────────────────────
export const roomsData = {
  label:   "Rooms & Suites",
  heading: "Your Private\nUrban Sanctuary",
  subheading: "Every room is a carefully composed retreat, blending warm contemporary design with the finest comforts.",
  items: [
    {
      id: 1,
      name:        "Deluxe City Room",
      size:        "38 m²",
      guests:      "2 Guests",
      bed:         "King Bed",
      price:       "From $280 / night",
      description: "A beautifully appointed room with floor-to-ceiling windows offering spectacular city panoramas.",
      features:    ["City View", "King Bed", "Free Wi-Fi", "Smart TV", "Minibar"],
      image:       "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    },
    {
      id: 2,
      name:        "Executive Suite",
      size:        "68 m²",
      guests:      "2 Guests",
      bed:         "King Bed",
      price:       "From $480 / night",
      description: "A generous suite with a separate living area, perfect for extended business stays and relaxed evenings.",
      features:    ["Panoramic View", "Lounge Area", "Espresso Machine", "Soaking Tub", "Butler Service"],
      image:       "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    },
    {
      id: 3,
      name:        "Penthouse Suite",
      size:        "145 m²",
      guests:      "4 Guests",
      bed:         "2 King Beds",
      price:       "From $950 / night",
      description: "Our crown jewel — a two-bedroom penthouse with a wraparound terrace and 360° city skyline views.",
      features:    ["360° Skyline View", "Private Terrace", "Full Kitchen", "Private Dining", "Concierge 24/7"],
      image:       "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    },
  ],
};

// ── Dining ──────────────────────────────────────────────────────
export const diningData = {
  label:   "Restaurant & Dining",
  heading: "A Culinary Journey\nAbove the City",
  subheading: "From sunrise breakfasts to late-night cocktails, our four dining venues cater to every craving and occasion.",
  venues: [
    {
      name:        "Skyline — Rooftop Restaurant",
      floor:       "22nd Floor",
      cuisine:     "Modern American",
      hours:       "6:30 AM – 11:00 PM",
      description: "Our signature restaurant perched atop the hotel, offering sweeping Manhattan views alongside a menu of seasonal American cuisine crafted by Chef Marcus Lowe.",
      image:       "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      highlight:   true,
    },
    {
      name:        "The Parlour — All-Day Café",
      floor:       "Lobby Level",
      cuisine:     "Café & Pastries",
      hours:       "6:00 AM – 8:00 PM",
      description: "A warm, light-filled café serving artisan coffee, fresh pastries, and light bites throughout the day.",
      image:       "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
      highlight:   false,
    },
    {
      name:        "Bar Grandview — Cocktail Lounge",
      floor:       "Mezzanine Level",
      cuisine:     "Cocktails & Tapas",
      hours:       "4:00 PM – 2:00 AM",
      description: "A sophisticated lounge featuring hand-crafted cocktails, curated wines, and small plates in an intimate, moody setting.",
      image:       "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
      highlight:   false,
    },
  ],
};

// ── Amenities ───────────────────────────────────────────────────
export const amenitiesData = {
  label:   "Hotel Amenities",
  heading: "Everything You\nNeed, Nothing You Don't",
  subheading: "Thoughtfully designed facilities that support your business and enrich your leisure time.",
  items: [
    { icon: "🏊", title: "Rooftop Pool",        description: "Heated infinity pool with skyline views, open year-round." },
    { icon: "💆", title: "Grandview Spa",        description: "Full-service spa with 8 treatment rooms, steam & sauna." },
    { icon: "🏋️", title: "Fitness Centre",       description: "State-of-the-art gym open 24 hours with personal trainers." },
    { icon: "💼", title: "Business Centre",       description: "Fully equipped workspace, meeting rooms & video conferencing." },
    { icon: "🍳", title: "In-Room Dining",        description: "24-hour room service with our full restaurant menu." },
    { icon: "🚗", title: "Valet Parking",         description: "Complimentary valet for all overnight guests." },
    { icon: "✈️", title: "Airport Transfers",     description: "Private car service to/from all major NYC airports." },
    { icon: "🌐", title: "High-Speed Wi-Fi",      description: "Complimentary 1 Gbps Wi-Fi throughout the property." },
    { icon: "🛎️", title: "24/7 Concierge",        description: "Round-the-clock assistance for reservations, tickets & more." },
    { icon: "👶", title: "Childcare Services",    description: "Certified babysitting and kids' activity programme." },
    { icon: "🧺", title: "Laundry & Dry Cleaning","description": "Same-day laundry and express dry-cleaning service." },
    { icon: "♿", title: "Accessible Rooms",       description: "Fully accessible suites with specialised equipment." },
  ],
};

// ── Events & Weddings ───────────────────────────────────────────
export const eventsData = {
  label:   "Events & Weddings",
  heading: "Celebrate Every\nMoment in Style",
  subheading: "From intimate board meetings to grand celebrations — our versatile event spaces and dedicated team make every occasion extraordinary.",
  venues: [
    {
      name:     "The Grand Ballroom",
      capacity: "Up to 500 guests",
      area:     "1,200 m²",
      ideal:    "Weddings, Galas, Award Ceremonies",
      image:    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    },
    {
      name:     "Skyview Terrace",
      capacity: "Up to 120 guests",
      area:     "380 m²",
      ideal:    "Cocktail Receptions, Rooftop Dinners",
      image:    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    },
    {
      name:     "Boardroom Suite",
      capacity: "Up to 20 guests",
      area:     "85 m²",
      ideal:    "Corporate Meetings, Presentations",
      image:    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
  ],
  cta: "Request an Event Proposal",
};

// ── Gallery ─────────────────────────────────────────────────────
export const galleryData = {
  label:   "Gallery",
  heading: "Moments Captured\nat The Grandview",
  items: [
    { id:1,  src:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=80",  alt:"Hotel lobby",        size:"large",  cat:"Interior" },
    { id:2,  src:"https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=600&q=80",  alt:"Rooftop pool",       size:"small",  cat:"Pool" },
    { id:3,  src:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",alt:"Hotel exterior",     size:"medium", cat:"Exterior" },
    { id:4,  src:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",alt:"Restaurant dining",  size:"small",  cat:"Dining" },
    { id:5,  src:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=80",alt:"Luxury suite",       size:"large",  cat:"Rooms" },
    { id:6,  src:"https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600&q=80",alt:"Fine dining plate",  size:"medium", cat:"Dining" },
    { id:7,  src:"https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80",alt:"Fitness centre",     size:"small",  cat:"Amenities" },
    { id:8,  src:"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",alt:"Ballroom event",     size:"medium", cat:"Events" },
    { id:9,  src:"https://images.unsplash.com/photo-1455587734955-081b22074882?w=600&q=80",alt:"Bar & cocktails",    size:"small",  cat:"Dining" },
  ],
};

// ── Contact ─────────────────────────────────────────────────────
export const contactData = {
  label:   "Contact & Location",
  heading: "Plan Your\nPerfect Stay",
  subheading: "Our reservations team is available 24 hours a day to help you plan the ideal visit.",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d-73.9857!3d40.7580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzI4LjgiTiA3M8KwNTknMDguNSJX!5e0!3m2!1sen!2sus!4v1234567890",
};

export const footerData = {
  tagline: "Where Every Stay Becomes a Story",
  copyright: `© ${new Date().getFullYear()} The Grandview Hotel. All rights reserved.`,
  links: [
    { label: "Privacy Policy",  href: "#" },
    { label: "Terms of Use",    href: "#" },
    { label: "Cookie Settings", href: "#" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Facebook",  href: "#" },
    { label: "LinkedIn",  href: "#" },
    { label: "Twitter",   href: "#" },
  ],
};