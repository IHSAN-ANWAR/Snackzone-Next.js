"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User, Phone, Mail, CalendarDays, Clock, Users,
  UtensilsCrossed, ClipboardList, CheckCircle,
  Loader2, ArrowLeft, Check, Plus, PartyPopper,
} from "lucide-react";

const menuOptions = [
  "Zinger Burger",
  "Double Zinger",
  "Snack Zone Special",
  "Spicy Burger",
  "Chicken Shawarma",
  "Special Shawarma",
  "Crispy Fries",
  "Loaded Fries",
  "Chicken Wings",
  "Deals Package",
];

const whyBook = [
  {
    title: "Bulk Orders Welcome",
    desc: "From 20 to 2000 guests — we scale up to make sure everyone gets fed and happy.",
  },
  {
    title: "Fresh, Every Time",
    desc: "We cook everything fresh on the day. No pre-made trays, no compromises on quality.",
  },
  {
    title: "Flexible Menu",
    desc: "Choose exactly what you want from our menu and we will put together the perfect spread.",
  },
];

export default function BookingPage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    date: "", time: "", guests: "", notes: "",
  });
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleItem = (item: string) =>
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      setError("Please select at least one menu item.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  return (
    <div className="bg-white">

      {/* ── PAGE HEADING BAR ── */}
      <div className="bg-black py-6 px-5">
        <div className="custom-container">
          <p className="text-xs font-bold tracking-widest text-white/50 uppercase mb-1">Catering &amp; Events</p>
          <h1
            className="font-black text-white leading-none"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
          >
            Book Your Event
          </h1>
        </div>
      </div>

      {/* ── WHY BOOK ── */}
      <section className="py-14 px-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="custom-container">
          <div className="text-center mb-10">
            <h2
              className="font-black text-black"
              style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", textTransform: "uppercase", letterSpacing: "-0.02em" }}
            >
              Catering for Any Occasion
            </h2>
            <p className="text-[#888] text-sm mt-2 max-w-md mx-auto">
              Weddings, corporate lunches, birthday parties, office events — we handle it all.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whyBook.map((item, i) => (
              <div
                key={item.title}
                className="p-7"
                style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}
              >
                <div className="w-10 h-10 bg-black text-white font-black flex items-center justify-center rounded mb-4 text-sm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className="font-black text-black mb-2"
                  style={{ fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.04em" }}
                >
                  {item.title}
                </h3>
                <p className="text-[#777] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM ── */}
      <section className="py-14 px-5">
        <div className="custom-container">
          <div
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              border: "1px solid rgba(0,0,0,0.1)",
              borderRadius: "4px",
              padding: "40px",
            }}
          >
            {submitted ? (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-16 h-16 bg-black flex items-center justify-center mx-auto mb-5 rounded">
                  <PartyPopper className="w-8 h-8 text-white" />
                </div>
                <h2
                  className="font-black text-black mb-2"
                  style={{ fontSize: "1.6rem", textTransform: "uppercase", letterSpacing: "-0.01em" }}
                >
                  Booking Request Sent!
                </h2>
                <p className="text-[#888] text-sm mb-8 max-w-sm mx-auto">
                  Thank you! Our team will call you back shortly to confirm your booking details.
                </p>
                <Link href="/" className="btn-black inline-flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>
              </div>
            ) : (
              <>
                {/* Form header */}
                <div className="flex items-center gap-3 mb-8 pb-6" style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
                  <div className="w-10 h-10 bg-black flex items-center justify-center rounded shrink-0">
                    <ClipboardList className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2
                      className="font-black text-black"
                      style={{ fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.02em" }}
                    >
                      Event Booking Form
                    </h2>
                    <p className="text-[#888] text-xs mt-0.5">Fill in the details — we will contact you to confirm.</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-7">

                  {/* Personal info */}
                  <fieldset>
                    <legend className="booking-legend">Your Information</legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="contact-label">
                          <User className="w-3 h-3" /> Full Name *
                        </label>
                        <input
                          name="name" value={form.name} onChange={handleChange}
                          required placeholder="Ahmed Khan"
                          className="contact-input"
                        />
                      </div>
                      <div>
                        <label className="contact-label">
                          <Phone className="w-3 h-3" /> Phone Number *
                        </label>
                        <input
                          name="phone" value={form.phone} onChange={handleChange}
                          required placeholder="0310 0000000"
                          className="contact-input"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="contact-label">
                        <Mail className="w-3 h-3" /> Email Address
                      </label>
                      <input
                        name="email" type="email" value={form.email} onChange={handleChange}
                        placeholder="you@example.com"
                        className="contact-input"
                      />
                    </div>
                  </fieldset>

                  {/* Event details */}
                  <fieldset>
                    <legend className="booking-legend">Event Details</legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="contact-label">
                          <CalendarDays className="w-3 h-3" /> Event Date *
                        </label>
                        <input
                          name="date" type="date" value={form.date} onChange={handleChange}
                          required
                          className="contact-input"
                        />
                      </div>
                      <div>
                        <label className="contact-label">
                          <Clock className="w-3 h-3" /> Event Time *
                        </label>
                        <input
                          name="time" type="time" value={form.time} onChange={handleChange}
                          required
                          className="contact-input"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="contact-label">
                        <Users className="w-3 h-3" /> Number of Guests *
                      </label>
                      <input
                        name="guests" type="number" min="1" value={form.guests} onChange={handleChange}
                        required placeholder="e.g. 50"
                        className="contact-input"
                      />
                    </div>
                  </fieldset>

                  {/* Menu items */}
                  <fieldset>
                    <legend className="booking-legend flex items-center gap-1.5">
                      <UtensilsCrossed className="w-3.5 h-3.5" /> Menu Items Required *
                    </legend>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
                      {menuOptions.map((item) => {
                        const checked = selectedItems.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleItem(item)}
                            className={`px-3 py-2.5 text-xs font-bold uppercase tracking-wide border transition-all duration-150 text-left flex items-center gap-2 rounded ${
                              checked
                                ? "bg-black border-black text-white"
                                : "bg-white border-black/15 text-[#555] hover:border-black/40 hover:text-black"
                            }`}
                          >
                            {checked
                              ? <Check className="w-3 h-3 shrink-0" />
                              : <Plus className="w-3 h-3 shrink-0 opacity-30" />
                            }
                            {item}
                          </button>
                        );
                      })}
                    </div>
                    {error && (
                      <p className="text-red-600 text-xs mt-2 font-medium">{error}</p>
                    )}
                  </fieldset>

                  {/* Notes */}
                  <div>
                    <label className="contact-label">
                      <ClipboardList className="w-3 h-3" /> Additional Notes
                    </label>
                    <textarea
                      name="notes" value={form.notes} onChange={handleChange}
                      rows={3} placeholder="Special requirements, dietary needs, delivery address…"
                      className="contact-input resize-none"
                    />
                  </div>

                  <button
                    type="submit" disabled={loading}
                    className="btn-black w-full justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading
                      ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</>
                      : <><CheckCircle className="w-4 h-4" /> Submit Booking Request</>
                    }
                  </button>
                </form>
              </>
            )}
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
            Rather Call Us?
          </h2>
          <p className="text-white/50 text-sm mb-6 max-w-sm mx-auto">
            For urgent bookings just give us a ring — we will sort you out quickly.
          </p>
          <a href="tel:03106653966" className="btn-white inline-flex items-center gap-2">
            <Phone className="w-4 h-4" /> 0310 6653966
          </a>
        </div>
      </section>

    </div>
  );
}
