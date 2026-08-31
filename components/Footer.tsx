import Link from "next/link";
import { MapPin, Phone, Clock, Star } from "lucide-react";

/* ── Real data from snackzone.food ── */
const PHONE      = "0310 6653966";
const PHONE_HREF = "tel:03106653966";
const WHATSAPP   = "https://wa.me/923106653966";
const ADDRESS    = "6th Rd, Opposite Noor Mobile Plaza, Satellite Town, Rawalpindi 43600";
const MAPS_URL   = "https://maps.google.com/?q=6th+Road+opposite+Noor+Mobile+Plaza+Satellite+Town+Rawalpindi";

const siteLinks = [
  { href: "/",         label: "Home" },
  { href: "/about",    label: "About Us" },
  { href: "/menu",     label: "Menu" },
  { href: "/location", label: "Location" },
  { href: "/contact",  label: "Contact" },
];

/* Real confirmed menu items from snackzone.food */
const menuLinks = [
  { href: "/menu", label: "Zinger Burger" },
  { href: "/menu", label: "Double Zinger" },
  { href: "/menu", label: "Crispy Fries" },
  { href: "/menu", label: "Chicken Shawarma" },
  { href: "/menu", label: "Special Shawarma" },
  { href: "/menu", label: "Loaded Fries" },
];

export default function Footer() {
  return (
    <>
      {/* ── Main Footer ── */}
      <footer
        className="footer-bg"
        style={{ background: "#000000", padding: "60px 20px 50px" }}
      >
        <div className="custom-container">

          {/* Brand + tagline */}
          <div className="flex flex-col items-center text-center pb-10 mb-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <Link href="/">
              <span
                className="font-black text-white uppercase"
                style={{ fontSize: "2rem", letterSpacing: "-0.02em" }}
              >
                Snack<span style={{ color: "#e63946" }}>Zone</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm mt-3 max-w-xs leading-relaxed">
              Rawalpindi ka favourite fast food court. Shawarma, Crispy Fries &amp; Zinger Burgers — fresh har roz.
            </p>
          </div>

          {/* 4-column grid */}
          <div
            className="grid gap-10"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}
          >

            {/* Contact Us */}
            <div>
              <h3 className="footer-col-heading">Contact Us</h3>
              <ul className="space-y-4 mt-1">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-white/40 mt-0.5 shrink-0" />
                  <span className="footer-contact-value text-xs leading-relaxed">
                    {ADDRESS}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  <a href={PHONE_HREF} className="footer-contact-value text-xs">
                    {PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  <span className="footer-contact-value text-xs">Opens 3pm daily</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Star className="w-3.5 h-3.5 fill-[#ffd60a] text-[#ffd60a] shrink-0" />
                  <span className="text-xs font-semibold" style={{ color: "#ffd60a" }}>
                    5.0 Google Reviews
                  </span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="footer-col-heading">Quick Links</h3>
              <ul className="space-y-3 mt-1">
                {siteLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* What We Serve */}
            <div>
              <h3 className="footer-col-heading">What We Serve</h3>
              <ul className="space-y-3 mt-1">
                {menuLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social / WhatsApp */}
            <div>
              <h3 className="footer-col-heading">Connect</h3>
              <ul className="space-y-3 mt-1">
                <li>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-app-badge"
                    aria-label="Chat on WhatsApp"
                  >
                    {/* WhatsApp icon */}
                    <svg className="w-4 h-4 text-white shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    <span className="text-white text-xs font-semibold">WhatsApp Us</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://tiktok.com/@abdulnrclw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-app-badge"
                    aria-label="TikTok"
                  >
                    <svg className="w-4 h-4 text-white shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z"/>
                    </svg>
                    <span className="text-white text-xs font-semibold">TikTok</span>
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </footer>

      {/* ── Copyright Bar ── */}
      <div className="bg-black" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div
          className="custom-container flex flex-col sm:flex-row items-center justify-between gap-2 py-4"
          style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}
        >
          <span>© 2026 Snack Zone, Rawalpindi. All Rights Reserved.</span>
          <Link href="/" className="hover:text-white transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </>
  );
}
