"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock, Send, Loader2, CheckCircle, Mail } from "lucide-react";

const contactCards = [
  {
    icon: MapPin,
    title: "Visit Us",
    value: "6th Rd, opposite Noor Mobile Plaza, Satellite Town, Rawalpindi, 43600",
    sub: "Opposite Noor Mobile Plaza",
    link: "https://maps.google.com/?q=6th+Road+opposite+Noor+Mobile+Plaza+Satellite+Town+Rawalpindi",
    linkLabel: "Get Directions",
    external: true,
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "0310 6653966",
    sub: "For orders & enquiries",
    link: "tel:03106653966",
    linkLabel: "Call Now",
    external: false,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat with Us",
    sub: "Quick replies, Mon–Sun",
    link: "https://wa.me/923106653966",
    linkLabel: "Open WhatsApp",
    external: true,
  },
  {
    icon: Clock,
    title: "Opening Hours",
    value: "3:00 PM — 3:00 AM",
    sub: "7 days a week",
    link: null,
    linkLabel: null,
    external: false,
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@snackzone.pk",
    sub: "We reply within 24 hours",
    link: "mailto:info@snackzone.pk",
    linkLabel: "Send Email",
    external: false,
  },
];

const subjects = [
  "General Enquiry",
  "Order Issue",
  "Feedback / Suggestion",
  "Catering / Bulk Order",
  "Franchise Enquiry",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", subject: "", message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1200);
  };

  return (
    <div className="bg-white">

      {/* ── PAGE HEADING BAR ── */}
      <div className="bg-black py-6 px-5">
        <div className="custom-container">
          <p className="text-xs font-bold tracking-widest text-white/50 uppercase mb-1">Get in Touch</p>
          <h1
            className="font-black text-white leading-none"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
          >
            Contact Us
          </h1>
        </div>
      </div>

      {/* ── CONTACT CARDS ── */}
      <section className="py-14 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="p-6 flex flex-col gap-3"
                style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black flex items-center justify-center rounded shrink-0">
                    <card.icon className="w-5 h-5 text-white" />
                  </div>
                  <p
                    className="font-black text-black text-xs uppercase tracking-widest"
                  >
                    {card.title}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-black text-sm">{card.value}</p>
                  <p className="text-[#888] text-xs mt-0.5">{card.sub}</p>
                </div>
                {card.link && card.linkLabel && (
                  <a
                    href={card.link}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className="btn-black text-xs py-2 px-4 self-start"
                  >
                    {card.linkLabel}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM + MAP ── */}
      <section className="py-14 px-5">
        <div className="custom-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* Form */}
            <div style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px", padding: "32px" }}>
              {sent ? (
                <div className="text-center py-12 animate-fade-in">
                  <div className="w-16 h-16 bg-black flex items-center justify-center mx-auto mb-5 rounded">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3
                    className="font-black text-black mb-2"
                    style={{ fontSize: "1.5rem", textTransform: "uppercase" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-[#888] text-sm mb-6">We will get back to you as soon as possible.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", phone: "", email: "", subject: "", message: "" }); }}
                    className="btn-black"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h2
                    className="font-black text-black mb-1"
                    style={{ fontSize: "1.3rem", textTransform: "uppercase", letterSpacing: "-0.01em" }}
                  >
                    Send Us a Message
                  </h2>
                  <p className="text-[#888] text-sm mb-6">Have a question or feedback? We are all ears.</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="contact-label">Your Name *</label>
                        <input
                          name="name" type="text" value={form.name} onChange={handleChange}
                          placeholder="Ahmed Khan" required
                          className="contact-input"
                        />
                      </div>
                      <div>
                        <label className="contact-label">Phone Number</label>
                        <input
                          name="phone" type="text" value={form.phone} onChange={handleChange}
                          placeholder="0310 0000000"
                          className="contact-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="contact-label">Email Address</label>
                      <input
                        name="email" type="email" value={form.email} onChange={handleChange}
                        placeholder="you@example.com"
                        className="contact-input"
                      />
                    </div>

                    <div>
                      <label className="contact-label">Subject *</label>
                      <select
                        name="subject" value={form.subject} onChange={handleChange} required
                        className="contact-input"
                      >
                        <option value="" disabled>Select a subject…</option>
                        {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="contact-label">Message *</label>
                      <textarea
                        name="message" value={form.message} onChange={handleChange}
                        required rows={4} placeholder="Your message…"
                        className="contact-input resize-none"
                      />
                    </div>

                    <button
                      type="submit" disabled={loading}
                      className="btn-black w-full justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading
                        ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                        : <><Send className="w-4 h-4" /> Send Message</>
                      }
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Map + info */}
            <div className="flex flex-col gap-5">
              <div className="overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.8!2d73.0485!3d33.6307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df96279e26b475%3A0x1c1e02e77b527ee6!2sSatellite%20Town%2C%20Rawalpindi!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Snack Zone Map"
                />
              </div>

              {/* Address card */}
              <div
                className="p-6 bg-black"
                style={{ borderRadius: "4px" }}
              >
                <h3
                  className="font-black text-white mb-4"
                  style={{ fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.06em" }}
                >
                  Main Branch
                </h3>
                <ul className="space-y-3">
                  {[
                    { icon: MapPin, text: "6th Rd, opposite Noor Mobile Plaza, Satellite Town, Rawalpindi 43600" },
                    { icon: Phone,  text: "0310 6653966",                  href: "tel:03106653966" },
                    { icon: Clock,  text: "Opens 3:00 PM — 3:00 AM daily" },
                  ].map((item) => (
                    <li key={item.text} className="flex items-start gap-3">
                      <item.icon className="w-4 h-4 text-white/50 mt-0.5 shrink-0" />
                      <span className="text-sm text-white/60">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-black py-14 px-5">
        <div className="custom-container text-center">
          <h2
            className="font-black text-white mb-3"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
          >
            Or Just Walk In!
          </h2>
          <p className="text-white/50 text-sm mb-6 max-w-sm mx-auto">
            We open at 3pm daily. Satellite Town, 6th Road — opposite Noor Mobile Plaza.
          </p>
          <Link href="/location" className="btn-white">
            See All Locations
          </Link>
        </div>
      </section>

    </div>
  );
}
