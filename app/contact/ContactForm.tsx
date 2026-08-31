"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle } from "lucide-react";

const subjects = [
  "General Enquiry",
  "Order Issue",
  "Feedback / Suggestion",
  "Catering / Bulk Order",
  "Franchise Enquiry",
  "Other",
];

export default function ContactForm() {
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

  if (sent) {
    return (
      <div className="text-center py-12">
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
    );
  }

  return (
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
  );
}
