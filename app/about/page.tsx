import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, Star, ChevronRight } from "lucide-react";

const stats = [
  { value: "5.0", label: "Google Rating" },
  { value: "3PM", label: "Opens Daily" },
  { value: "9+",  label: "Menu Items" },
  { value: "1",   label: "Location" },
];

const pillars = [
  {
    title: "Fresh Ingredients",
    desc:
      "Every order is made with fresh, quality ingredients. No pre-packed, no shortcuts — ever.",
  },
  {
    title: "Made to Order",
    desc:
      "We prepare everything fresh the moment you order. Nothing sits under a heat lamp.",
  },
  {
    title: "5.0 on Google",
    desc:
      "Rated 5.0 stars on Google by the real people of Rawalpindi. The food speaks for itself.",
  },
];

const categories = [
  { name: "Burgers",   img: "/images/burger.svg",   desc: "Crispy Zinger, Double Zinger, Snack Zone Special" },
  { name: "Shawarma",  img: "/images/shawarma.svg",  desc: "Chicken Shawarma, Special Shawarma & Combos" },
  { name: "Fries",     img: "/images/fries.svg",     desc: "Regular Fries, Loaded Fries, Seasoned Fries" },
];

export default function AboutPage() {
  return (
    <div className="bg-white">

      {/* ── PAGE HEADING BAR ── */}
      <div className="bg-black py-6 px-5">
        <div className="custom-container">
          <p className="text-xs font-bold tracking-widest text-white/50 uppercase mb-1">Our Story</p>
          <h1
            className="font-black text-white leading-none"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
          >
            About Snack Zone
          </h1>
        </div>
      </div>

      {/* ── TICKER ── */}
      <div className="bg-white overflow-hidden" style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
        <div className="flex animate-marquee whitespace-nowrap py-2.5" style={{ width: "max-content" }}>
          {["Fresh Ingredients", "Made to Order", "5.0 Google Rating", "Satellite Town Rawalpindi", "Open 3PM Daily", "Best Fast Food in RWP"].concat(
            ["Fresh Ingredients", "Made to Order", "5.0 Google Rating", "Satellite Town Rawalpindi", "Open 3PM Daily", "Best Fast Food in RWP"]
          ).map((item, i) => (
            <span key={i} className="text-black font-black uppercase text-xs px-8 flex items-center gap-3" style={{ letterSpacing: "0.1em" }}>
              <span className="w-1 h-1 rounded-full bg-black/30 shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── INTRO: TWO COLUMN ── */}
      <section className="py-16 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left text */}
            <div>
              {/* <p
                className="font-black text-black leading-none mb-2"
                style={{ fontSize: "clamp(2.2rem, 6vw, 5rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
              >
                Your Neighbourhood
              </p> */}
              <p
                className="font-black leading-none mb-8"
                style={{ fontSize: "clamp(2.2rem, 6vw, 5rem)", textTransform: "uppercase", letterSpacing: "-0.02em", color: "#e63946" }}
              >
                Fast Food Spot
              </p>

              <p className="text-[#555] text-base leading-relaxed mb-4">
                Snack Zone is a fast food court in Satellite Town, Rawalpindi — right opposite
                Noor Mobile Plaza on 6th Road. We started with a simple idea: give the people of
                Rawalpindi great-tasting fast food at fair prices.
              </p>
              <p className="text-[#555] text-base leading-relaxed mb-8">
                Whether you are craving a juicy Zinger Burger, a perfectly rolled Shawarma, or
                golden crispy Fries — we have got you covered. We take pride in fresh ingredients
                and preparing every order with care. Rated <strong className="text-black">5.0 on Google Reviews</strong>.
                Come visit us — we open at 3pm daily.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  { icon: MapPin, text: "6th Rd, Satellite Town, Rawalpindi, 43600" },
                  { icon: Phone,  text: "0310 6653966" },
                  { icon: Clock,  text: "Opens 3pm daily — 7 days a week" },
                  { icon: Star,   text: "5.0 Stars — Google Reviews" },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-black flex items-center justify-center rounded shrink-0">
                      <item.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-[#444] font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>

              <Link href="/menu" className="btn-black inline-flex items-center gap-2">
                Explore Our Menu <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right: visual */}
            <div className="rounded-lg overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.1)" }}>
              <Image
                src="/about.webp"
                alt="Snack Zone"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-black py-12 px-5">
        <div className="custom-container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="text-center py-4 px-6">
                <p
                  className="font-black text-white leading-none mb-1"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
                >
                  {s.value}
                </p>
                <p className="text-white/40 text-xs uppercase font-bold tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY SNACK ZONE ── */}
      <section className="py-16 px-5 bg-white" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="text-center mb-10">
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
            >
              What Makes Us Different
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className="p-8 text-center"
                style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
              >
                <div
                  className="w-10 h-10 bg-black text-white font-black flex items-center justify-center mx-auto mb-5 text-xl rounded"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className="font-black text-black mb-3"
                  style={{ fontSize: "1.05rem", textTransform: "uppercase", letterSpacing: "0.02em" }}
                >
                  {p.title}
                </h3>
                <p className="text-[#777] text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR FOOD ── */}
      <section className="py-16 px-5 bg-white">
        <div className="custom-container">
          <div className="text-center mb-10">
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
            >
              Fresh, Crispy &amp; Full of Flavour
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href="/menu"
                className="category-card group"
              >
                <figure className="p-4">
                  <Image
                    src={cat.img}
                    alt={cat.name}
                    width={400}
                    height={260}
                    className="w-full object-contain"
                    style={{ maxHeight: "180px" }}
                  />
                </figure>
                <div className="px-5 pb-5 text-center">
                  <h3
                    className="font-black text-black mb-1"
                    style={{ fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.02em" }}
                  >
                    {cat.name}
                  </h3>
                  <p className="text-[#888] text-xs">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/menu" className="btn-black inline-flex items-center gap-2">
              View Full Menu <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-black py-14 px-5">
        <div className="custom-container text-center">
          <h2
            className="font-black text-white mb-3"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
          >
            Come Try It Yourself
          </h2>
          <p className="text-white/50 text-sm mb-8 max-w-md mx-auto">
            Walk in to Satellite Town, 6th Road — opposite Noor Mobile Plaza. Opens 3pm daily.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/location" className="btn-white">
              Find Us
            </Link>
            <Link href="/contact" className="btn-white" style={{ background: "transparent", borderColor: "rgba(255,255,255,0.3)", color: "#fff" }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
