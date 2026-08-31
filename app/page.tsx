"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, Phone, Clock, Star, ChevronRight, MessageCircle } from "lucide-react";

/* ─────────────────────────────────────────
   REAL DATA — extracted from snackzone.food
   Address : 6th Rd, opposite Noor Mobile Plaza,
             Satellite Town, Rawalpindi, 43600
   Phone   : 0310 6653966
   WhatsApp: +923106653966
   Hours   : Opens 3pm Daily, 7 Days a Week
   Rating  : 5.0 Google Reviews
───────────────────────────────────────── */

const PHONE       = "0310 6653966";
const PHONE_HREF  = "tel:03106653966";
const WHATSAPP    = "https://wa.me/923106653966";
const ADDRESS     = "6th Rd, opposite Noor Mobile Plaza, Satellite Town, Rawalpindi, 43600";
const MAPS_URL    = "https://maps.google.com/?q=6th+Road+opposite+Noor+Mobile+Plaza+Satellite+Town+Rawalpindi";

const tickerItems = [
  "Zinger Burger",
  "Double Zinger",
  "Snack Zone Special",
  "Crispy Fries",
  "Loaded Fries",
  "Chicken Wings",
  "Chicken Shawarma",
  "Special Shawarma",
  "Shawarma + Fries Combo",
];

const categories = [
  { name: "Shawarma",  href: "/menu" },
  { name: "Burgers",   href: "/menu" },
  { name: "Zinger",    href: "/menu" },
  { name: "Fries",     href: "/menu" },
  { name: "Wings",     href: "/menu" },
  { name: "Combos",    href: "/menu" },
  { name: "Drinks",    href: "/menu" },
  { name: "Deals",     href: "/menu" },
];

/* Only confirmed real menu items from snackzone.food */
const featuredItems = [
  {
    name: "Chicken Shawarma Large",
    desc: "Tender, juicy chicken shawarma wrapped with fresh vegetables and our special creamy sauce.",
    price: 200,
    category: "Shawarma",
    tag: "Popular",
  },
  {
    name: "Chicken Shawarma Small",
    desc: "Tender, juicy chicken shawarma wrapped with fresh vegetables and our special creamy sauce.",
    price: 150,
    category: "Shawarma",
    tag: null,
  },
  {
    name: "Zinger Burger",
    desc: "Crispy chicken fillet, lettuce, mayo & our signature zinger sauce.",
    price: null,
    category: "Zinger",
    tag: "Must Try",
  },
  {
    name: "Double Zinger",
    desc: "Two crispy chicken fillets stacked high with all the fixings.",
    price: null,
    category: "Zinger",
    tag: "Bestseller",
  },
  {
    name: "Snack Zone Special",
    desc: "Our chef's signature creation — unique sauces, fresh toppings, unforgettable taste.",
    price: null,
    category: "Burgers",
    tag: "Signature",
  },
  {
    name: "Crispy Fries",
    desc: "Golden, salted, perfectly crispy fries — the classic you always crave.",
    price: null,
    category: "Fries",
    tag: null,
  },
  {
    name: "Loaded Fries",
    desc: "Crispy fries loaded with cheese sauce and toppings. An absolute game changer.",
    price: null,
    category: "Fries",
    tag: "Fan Fave",
  },
  {
    name: "Chicken Wings",
    desc: "Juicy, perfectly seasoned wings with a crispy exterior.",
    price: null,
    category: "Wings",
    tag: null,
  },
  {
    name: "Special Shawarma",
    desc: "Our signature shawarma with extra toppings and special house sauces.",
    price: null,
    category: "Shawarma",
    tag: "Special",
  },
  {
    name: "Shawarma + Fries Combo",
    desc: "Chicken Shawarma + Crispy Fries — best of both worlds at the best price.",
    price: null,
    category: "Combos",
    tag: "Best Value",
  },
];

/* Real Google reviews from snackzone.food */
const reviews = [
  {
    name: "Ahmed R.",
    initials: "AR",
    text: "Zinger Burger bilkul perfect tha — crispy, juicy aur sauce ka kya kehna. Rawalpindi mein best hai!",
  },
  {
    name: "Usman K.",
    initials: "UK",
    text: "Shawarma itna tasty tha ke doosra bhi order kar liya. Fresh ingredients aur reasonable price — must visit!",
  },
  {
    name: "Sara M.",
    initials: "SM",
    text: "Loaded fries with cheese sauce — absolute game changer. Har hafte ana padta hai yahan. 10/10!",
  },
  {
    name: "Ali H.",
    initials: "AH",
    text: "Snack Zone Special Burger ne sab se pehle order kiya — woh taste abhi tak yaad hai. Best in Satellite Town!",
  },
];

/* ─────────────────────────────────────────
   HERO — static, no slider needed since
   we only have one real branch
───────────────────────────────────────── */
function Hero() {
  return (
    <section className="bg-black relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative custom-container py-20 md:py-28 px-5 flex flex-col items-start gap-6">
        {/* Eyebrow */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse-slow" />
          <span
            className="text-white/60 text-xs font-bold uppercase tracking-widest"
          >
            Rawalpindi ka Favourite
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-black text-white leading-none"
          style={{
            fontSize: "clamp(3rem, 11vw, 9rem)",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            lineHeight: 0.92,
          }}
        >
          Rawalpindi&apos;s
          <br />
          <span style={{ color: "#e63946" }}>Best Bites</span>
        </h1>

        {/* Subtext */}
        <p className="text-white/60 text-base md:text-lg max-w-lg leading-relaxed">
          Zinger Burgers, Crispy Fries &amp; Shawarma — fresh har roz.
          Satellite Town, Rawalpindi.
        </p>

        {/* CTA row */}
        <div className="flex flex-wrap gap-3">
          <Link href="/menu" className="btn-white">
            Explore Menu
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white/60 hover:text-white transition-colors"
          >
            Our Story <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Social proof strip */}
        <div className="flex items-center gap-3 pt-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#ffd60a] text-[#ffd60a]" />
            ))}
          </div>
          <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
            5.0 Google Reviews &nbsp;•&nbsp; Opens 3PM Daily
          </span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   REVIEWS CAROUSEL
───────────────────────────────────────── */
function ReviewsSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-white py-16 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
      <div className="custom-container">
        <div className="text-center mb-10">
          <p className="text-xs font-bold tracking-widest text-[#aaa] uppercase mb-2">5.0 on Google Reviews</p>
          <h2
            className="font-black text-black"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            What Rawalpindi
            <br />is Saying
          </h2>
        </div>

        {/* Review card */}
        <div
          className="max-w-2xl mx-auto p-8 mb-6"
          style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
        >
          <div className="flex gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#ffd60a] text-[#ffd60a]" />
            ))}
          </div>
          <p className="text-[#333] text-base leading-relaxed italic mb-6">
            &ldquo;{reviews[active].text}&rdquo;
          </p>
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-full bg-black flex items-center justify-center shrink-0"
            >
              <span className="text-white text-xs font-black">{reviews[active].initials}</span>
            </div>
            <div>
              <p className="text-sm font-bold text-black">{reviews[active].name}</p>
              <p className="text-xs text-[#aaa]">Google Review</p>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all duration-300 border-none cursor-pointer ${
                i === active ? "bg-black w-6" : "bg-black/20 w-2"
              }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function HomePage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="bg-white">

      {/* ── HERO ── */}
      <Hero />

      {/* ── TICKER ── */}
      <div className="bg-black overflow-hidden" style={{ borderBottom: "3px solid #000" }}>
        <div
          className="flex animate-marquee whitespace-nowrap py-3"
          style={{ width: "max-content" }}
        >
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              className="text-white font-black uppercase text-xs px-8 flex items-center gap-3"
              style={{ letterSpacing: "0.12em" }}
            >
              <span className="w-1 h-1 rounded-full bg-white/40 shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── BIG HEADING ── */}
      <section className="bg-white text-center py-10 px-5">
        <h2
          className="font-black text-black leading-none"
          style={{
            fontSize: "clamp(2.5rem, 10vw, 7rem)",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
          }}
        >
          BEST BITES
          <br />
          IN RAWALPINDI
        </h2>
      </section>

      {/* ── CATEGORIES GRID ── */}
      <section className="bg-white pb-12 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="text-center mb-8">
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", textTransform: "uppercase", letterSpacing: "-0.01em" }}
            >
              Our Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="category-card"
                style={{ minHeight: "80px" }}
              >
                <div className="flex justify-center items-center py-6 px-2 flex-1">
                  <span
                    className="font-black text-black text-center"
                    style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.04em" }}
                  >
                    {cat.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED MENU ── */}
      <section className="bg-white py-14 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="text-center mb-3">
            <p className="text-xs font-bold tracking-widest text-[#aaa] uppercase mb-2">
              Fresh Ingredients, Bold Flavours
            </p>
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
            >
              Our Menu
            </h2>
          </div>

          {/* Shawarma section — confirmed real prices */}
          <div className="mb-6">
            <div
              className="flex items-center justify-between py-3 px-4 mb-4"
              style={{ background: "#f5f5f5", borderRadius: "4px" }}
            >
              <h3
                className="font-black text-black"
                style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.04em" }}
              >
                Shawarma
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuredItems
                .filter((i) => i.category === "Shawarma" && i.price !== null)
                .map((item) => (
                  <div
                    key={item.name}
                    className="flex items-start justify-between gap-4 p-5"
                    style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h4
                          className="font-black text-black"
                          style={{ fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.02em" }}
                        >
                          {item.name}
                        </h4>
                        {item.tag && (
                          <span
                            className="text-white text-xs font-bold uppercase px-2 py-0.5 rounded"
                            style={{ background: "#000", letterSpacing: "0.05em", fontSize: "0.6rem" }}
                          >
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-[#777] text-xs leading-relaxed mb-3">{item.desc}</p>
                      <p className="font-black text-black" style={{ fontSize: "1.1rem" }}>
                        Rs. {item.price}
                      </p>
                    </div>
                    {/* Placeholder image box */}
                    <div
                      className="shrink-0 w-20 h-20 rounded flex items-center justify-center"
                      style={{ background: "#f0f0f0", border: "1px solid rgba(0,0,0,0.08)" }}
                    >
                      <span className="font-black text-[#ccc] text-2xl">
                        {item.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Other items grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {featuredItems
              .filter((i) => i.price === null)
              .map((item) => (
                <div
                  key={item.name}
                  className="p-5"
                  style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
                >
                  <div className="flex items-start gap-2 mb-1 flex-wrap">
                    <h4
                      className="font-black text-black"
                      style={{ fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.02em" }}
                    >
                      {item.name}
                    </h4>
                    {item.tag && (
                      <span
                        className="text-white text-xs font-bold uppercase px-2 py-0.5 rounded"
                        style={{ background: "#000", letterSpacing: "0.05em", fontSize: "0.6rem" }}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[#777] text-xs leading-relaxed mb-2">{item.desc}</p>
                  <p className="text-xs text-[#aaa] font-semibold uppercase tracking-wide">{item.category}</p>
                </div>
              ))}
          </div>

          <div className="text-center">
            <Link href="/menu" className="btn-black inline-flex items-center gap-2">
              View Full Menu <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY SNACK ZONE ── */}
      <section className="bg-white py-14 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest text-[#aaa] uppercase mb-2">What Makes Us Different</p>
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
            >
              Why Snack Zone?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { n: "01", title: "Fresh Ingredients", desc: "Every order made with fresh, quality ingredients — no shortcuts, ever." },
              { n: "02", title: "Made to Order",     desc: "We prepare every item fresh when you order — no pre-made, no reheating." },
              { n: "03", title: "5.0 on Google",     desc: "Rated 5.0 stars on Google Reviews by the people of Rawalpindi." },
            ].map((f) => (
              <div
                key={f.title}
                className="p-7"
                style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
              >
                <p className="font-black text-black/10 text-4xl mb-4 leading-none">{f.n}</p>
                <h3
                  className="font-black text-black mb-2"
                  style={{ fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.04em" }}
                >
                  {f.title}
                </h3>
                <p className="text-[#777] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAN'T RESIST ── */}
      <section className="bg-white py-14 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest text-[#aaa] uppercase mb-2">
              Can&apos;t resist anymore?
            </p>
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
            >
              Here are your options!
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Visit */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 flex flex-col items-center text-center gap-4 group"
              style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px", transition: "box-shadow 0.2s" }}
            >
              <div className="w-14 h-14 bg-black flex items-center justify-center rounded">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-black text-black text-lg uppercase mb-2">Visit Us</h3>
                <p className="text-[#777] text-sm leading-relaxed mb-4">
                  Walk in to Satellite Town, 6th Road — opposite Noor Mobile Plaza. Opens 3pm daily.
                </p>
              </div>
              <span className="btn-black">TAKE ME THERE!</span>
            </a>

            {/* Call */}
            <a
              href={PHONE_HREF}
              className="p-8 flex flex-col items-center text-center gap-4 group"
              style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px", transition: "box-shadow 0.2s" }}
            >
              <div className="w-14 h-14 bg-black flex items-center justify-center rounded">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-black text-black text-lg uppercase mb-2">Call to Order</h3>
                <p className="text-[#777] text-sm leading-relaxed mb-4">
                  Ring us up and we&apos;ll have your order ready fresh and hot.
                </p>
              </div>
              <span className="font-black text-black text-xl">{PHONE}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── FIND US / LOCATION ── */}
      <section className="bg-white py-14 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest text-[#aaa] uppercase mb-2">Find Us</p>
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
            >
              Walk In, and Say Hi
            </h2>
          </div>

          {/* Info cards row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                icon: MapPin,
                label: "Address",
                lines: ["6th Rd, opposite Noor Mobile Plaza,", "Satellite Town, Rawalpindi, 43600"],
              },
              {
                icon: Clock,
                label: "Opening Hours",
                lines: ["Opens 3pm Daily", "7 Days a Week"],
              },
              {
                icon: Phone,
                label: "Call Us",
                lines: [PHONE],
                href: PHONE_HREF,
              },
              {
                icon: Star,
                label: "Google Reviews",
                lines: ["★★★★★", "5.0 — Top Rated in Rawalpindi"],
                gold: true,
              },
            ].map((card) => (
              <div
                key={card.label}
                className="p-5 text-center"
                style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
              >
                <div className="w-10 h-10 bg-black flex items-center justify-center mx-auto mb-3 rounded">
                  <card.icon className="w-5 h-5 text-white" />
                </div>
                <p className="font-bold text-black text-xs uppercase tracking-widest mb-2">
                  {card.label}
                </p>
                {card.lines.map((line, i) =>
                  card.href ? (
                    <a
                      key={i}
                      href={card.href}
                      className="block text-sm text-[#555] hover:text-black transition-colors font-medium"
                    >
                      {line}
                    </a>
                  ) : (
                    <p
                      key={i}
                      className="text-sm"
                      style={{ color: card.gold ? "#b8860b" : "#555", fontWeight: card.gold && i === 0 ? 700 : 400 }}
                    >
                      {line}
                    </p>
                  )
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-black inline-flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" /> Get Directions on Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <ReviewsSection />

      {/* ── NEWSLETTER / WHATSAPP ── */}
      <section className="bg-black py-14 px-5">
        <div className="custom-container text-center" style={{ maxWidth: "520px" }}>
          <h2
            className="font-black text-white mb-1"
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Stay in the Loop
          </h2>
          <h2
            className="font-black mb-4"
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 1.05, color: "#e63946" }}
          >
            with Snack Zone!
          </h2>
          <p className="text-white/50 text-sm mb-7">
            Get notified about new items, deals and offers — straight to your WhatsApp!
          </p>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white w-full justify-center mb-4 flex"
          >
            <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
          </a>

          <p className="text-white/30 text-xs mb-4">or subscribe via email</p>

          {subscribed ? (
            <div
              className="py-3 px-5 text-sm font-bold text-black"
              style={{ background: "#fff", borderRadius: "3px" }}
            >
              You&apos;re in! Watch your inbox for tasty deals.
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSubscribed(true); }}
              className="flex gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                required
                className="flex-1 h-11 px-4 text-sm text-black bg-white outline-none font-medium"
                style={{ borderRadius: "3px" }}
              />
              <button
                type="submit"
                className="btn-white shrink-0 px-5 py-0 h-11"
                style={{ borderRadius: "3px" }}
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
