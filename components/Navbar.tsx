"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";

const navLinks = [
  { href: "/",         label: "Home" },
  { href: "/about",    label: "About Us" },
  { href: "/menu",     label: "Menu" },
  { href: "/location", label: "Location" },
  { href: "/contact",  label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── Announcement Bar ── */}
      <div className="ticker-bar">
        Welcome to Snack Zone — Satellite Town, Rawalpindi
      </div>

      {/* ── Main Header ── */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.08)]" : ""
        }`}
        style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
      >
        <nav className="custom-container h-[62px] flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/images/burger.svg"
              alt="Snack Zone Logo"
              width={36}
              height={36}
              className="w-9 h-9"
            />
            <span
              className="font-black text-black uppercase tracking-tight"
              style={{ fontSize: "1.15rem", letterSpacing: "-0.01em" }}
            >
              Snack<span className="text-[#e63946]">Zone</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link-line ${active ? "active" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            
            <Link href="/booking" className="btn-black text-xs py-2 px-5">
              Book an Event
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden p-2 rounded hover:bg-gray-100 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-black" />
          </button>
        </nav>
      </header>

      {/* ── Mobile Overlay ── */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ── Mobile Sidebar ── */}
      <div
        id="mobile-sidebar"
        className={`md:hidden ${open ? "open" : ""}`}
        aria-hidden={!open}
      >
        {/* Sidebar header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid #e0e0e0" }}
        >
          <Link href="/" className="font-black text-black uppercase text-lg tracking-tight">
            Snack<span className="text-[#e63946]">Zone</span>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 rounded hover:bg-gray-100 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Sidebar links */}
        <ul className="py-4">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href} style={{ borderBottom: "1px solid #f0f0f0", margin: "0 16px" }}>
                <Link
                  href={link.href}
                  className={`flex items-center gap-3 py-3 text-sm font-semibold uppercase tracking-wide transition-colors ${
                    active ? "text-black" : "text-[#444] hover:text-black"
                  }`}
                >
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                  )}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Sidebar footer */}
        <div className="px-5 pt-4 pb-8 flex flex-col gap-3">
          <Link href="/menu" className="btn-black w-full justify-center text-sm py-3">
            Order Now
          </Link>
          <a
            href="tel:03106653966"
            className="text-center text-sm text-[#777] hover:text-black transition-colors font-medium"
          >
            0310 6653966
          </a>
        </div>
      </div>
    </>
  );
}
