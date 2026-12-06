/* =====================================================================
   SITE CONFIG  —  edit this file to re-brand the demo for any business
   ---------------------------------------------------------------------
   Everything a visitor reads (name, phone, services, gallery, hours,
   colours, studio banner) comes from this one object. index.html + app.js just
   render it. See README.md → "Cloning for another industry".

   ALL CONTENT BELOW IS FICTIONAL. Phone numbers use the reserved
   555-01xx range and email uses example.com.
   ===================================================================== */
window.SITE = {
  /* ---------- Brand ---------- */
  business: {
    name: "Quillstone Home Services",
    shortName: "Quillstone",           // used in the logo mark + small spaces
    tagline: "Home repairs and renovations across Wrenfield",
    industry: "Home services & renovations",
    phone: "555-010-0142",             // fictional (555-01xx is reserved)
    email: "hello@quillstone.example.com",
    city: "Wrenfield",
  },

  /* ---------- Theme (written into CSS variables at load) ---------- */
  theme: {
    primary: "#1f4e5f",      // deep teal: buttons, headings accents
    primaryDark: "#163a47",
    accent: "#f59e0b",       // warm amber (strengthened): highlights, CTA buttons
    ink: "#17212b",          // body text
    muted: "#5b6875",        // secondary text
    surface: "#f5f3ef",      // alternate section background
    radius: "14px",
  },

  /* ---------- Studio credit (demo banner + footer) ---------- */
  studio: {
    name: "Sample Studio",
    logo: "img/brand/logo-light.svg",   // generic sample-studio logo, light variant (light demo banner)
    icon: "img/brand/icon.svg",        // flat navy icon tile (24 px in the dark footer credit; below 24 px always use the tile)
    url: "",
    contactUrl: "",
    bannerLabel: "Demo",
    bannerText: "Sample site. Quillstone is a fictional business.",   // keep short: one line at 1280 px
    bannerCta: "Want a site like this?",
    footerCredit: "Demo website",
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Serving Wrenfield",
    heading: "Home repairs and renovations across Wrenfield.",
    sub: "Roofing, electrical, plumbing, kitchens, decks and painting, with free written quotes.",
    image: "img/hero-roofing-1600.webp",
    imageSmall: "img/hero-roofing-800.webp",
    imageAlt: "Roofer installing new shingles on a house on a sunny day",
    primaryCta: "Get a free quote",
    callCta: "Call now",
    highlights: ["Free written quotes", "Tap to call", "Clear service area", "Hours posted"],
  },

  /* ---------- Services (icon: roof | bolt | drop | deck | hammer | paint | leaf | snow) ---------- */
  services: [
    { icon: "roof",   title: "Roofing & repairs",     text: "Shingle replacement, leak repair, flashing and eavestroughs, built for cold winters.", image: "img/roofing-thumb.webp" },
    { icon: "bolt",   title: "Electrical",            text: "Panel upgrades, pot lights, EV charger installs and electrical safety checks.", image: "img/electrical-thumb.webp" },
    { icon: "drop",   title: "Plumbing",              text: "Leaks, fixtures, water heaters and sump pumps, booked at a time that suits you.", image: "img/bathroom-2-thumb.webp" },
    { icon: "hammer", title: "Kitchens & bathrooms",  text: "Full renovations, managed start to finish with one project lead and a fixed schedule.", image: "img/kitchen-thumb.webp" },
    { icon: "deck",   title: "Decks & fences",        text: "Pressure-treated, cedar and composite decks, plus fences and railings to code.", image: "img/deck-thumb.webp" },
    { icon: "paint",  title: "Painting & drywall",    text: "Interior painting, drywall repair and finishing, with furniture and floors protected.", image: "img/painting-thumb.webp" },
  ],

  /* ---------- Selling points (same four as the hero highlights; no unverifiable claims) ---------- */
  reasons: [
    { icon: "doc",   title: "Free written quotes", text: "Tell us about the job and get a written quote before any work starts." },
    { icon: "phone", title: "Tap to call",         text: "Every phone number on this site dials with one tap on your phone." },
    { icon: "pin",   title: "Clear service area",  text: "The neighbourhoods we cover are listed below, so you know before you ask." },
    { icon: "clock", title: "Hours posted",        text: "Our hours are on the page, with a live open or closed badge in local time." },
  ],

  /* ---------- How it works ---------- */
  steps: [
    { title: "Tell us about the job", text: "Call or send the form with a few photos." },
    { title: "Free visit & quote",    text: "We measure, then send you a written quote." },
    { title: "We do the work",        text: "One lead per job, a clear schedule and a clean site daily." },
    { title: "Walkthrough",           text: "We check everything with you before we call it done." },
  ],

  /* ---------- Reviews: a single clearly labelled placeholder (no names, stars or quotes) ---------- */
  reviewsPlaceholder: {
    title: "Sample: your customer reviews appear here",
    text: "On your site, this space shows real reviews from your own customers, added with their permission.",
  },

  /* ---------- Gallery (full = lightbox image, thumb = grid image) ---------- */
  gallery: [
    { thumb: "img/roofing-thumb.webp",    full: "img/roofing.webp",    alt: "Roofer nailing new asphalt shingles", caption: "Full roof replacement" },
    { thumb: "img/kitchen-thumb.webp",    full: "img/kitchen.webp",    alt: "Bright renovated kitchen with wood cabinets and island", caption: "Open-concept kitchen" },
    { thumb: "img/deck-thumb.webp",       full: "img/deck.webp",       alt: "New wooden deck with patio table and barbecue", caption: "Backyard deck build" },
    { thumb: "img/bathroom-thumb.webp",   full: "img/bathroom.webp",   alt: "Modern bathroom with marble tile and walk-in shower", caption: "Walk-in shower ensuite" },
    { thumb: "img/electrical-thumb.webp", full: "img/electrical.webp", alt: "Electrician working on a breaker panel", caption: "200A panel upgrade" },
    { thumb: "img/exterior-thumb.webp",   full: "img/exterior.webp",   alt: "Two-storey house with landscaped front yard", caption: "Exterior refresh" },
    { thumb: "img/kitchen-2-thumb.webp",  full: "img/kitchen-2.webp",  alt: "White kitchen with stainless steel appliances", caption: "Kitchen remodel" },
    { thumb: "img/bathroom-2-thumb.webp", full: "img/bathroom-2.webp", alt: "Bathroom with mosaic tile walls and floating vanity", caption: "Main bath renovation" },
    { thumb: "img/landscaping-thumb.webp",full: "img/landscaping.webp",alt: "Modern home with a freshly sodded lawn", caption: "Yard & lawn finish" },
  ],

  /* ---------- Hours (24h "HH:MM"; null = closed). Used for the open/closed badge, local time ---------- */
  hours: [
    { day: "Monday",    open: "07:30", close: "18:00" },
    { day: "Tuesday",   open: "07:30", close: "18:00" },
    { day: "Wednesday", open: "07:30", close: "18:00" },
    { day: "Thursday",  open: "07:30", close: "18:00" },
    { day: "Friday",    open: "07:30", close: "17:00" },
    { day: "Saturday",  open: "09:00", close: "14:00" },
    { day: "Sunday",    open: null,    close: null },
  ],
  hoursNote: "Sample text: a real business would describe its after-hours and emergency policy here.",
  timeZone: undefined,   // undefined = the visitor's own time zone

  /* ---------- Service area (fictional neighbourhoods, no real address) ---------- */
  serviceArea: ["Northmere", "Eastbrook", "Marlow Park", "Briarford", "Oldwick", "Ashmead", "Midridge", "Glassmere", "Brooklatch", "Foxhollow", "Harbourside", "Fieldmere"],

  /* ---------- Quote form ---------- */
  form: {
    heading: "Get your free quote",
    sub: "Tell us a little about the job and how to reach you.",
    serviceLabel: "What do you need help with?",
    // options default to the service titles above + "Something else"
    successTitle: "Thanks, {name}! We've got your request.",
    successText: "A real business would get this by email. In this demo nothing was sent, but this is exactly the confirmation your customers would see.",
  },

  /* ---------- FAQ ---------- */
  faq: [
    { q: "Are quotes really free?", a: "Yes. We visit, measure and send a written, itemized quote at no cost and with no obligation." },
    { q: "Do you work in winter?", a: "Yes. Indoor renovations run year-round, and outdoor work is scheduled around the weather." },
    { q: "Can I just call instead?", a: "Yes. Tap Call now or the number at the top of the page during the hours posted above." },
    { q: "How soon can you start?", a: "It depends on the job. Your written quote includes a proposed start date." },
  ],

  /* ---------- SEO (keep in sync with the <head> tags in index.html) ---------- */
  seo: {
    siteUrl: "https://example.com/quillstone/",   // set to your own URL. Noindex: no JSON-LD on demos
  },
};
