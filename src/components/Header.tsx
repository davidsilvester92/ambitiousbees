"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#partnerships", label: "Partnerships" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-gradient-to-b from-[#f0e8da] to-[#f5efe4] backdrop-blur-md border-b border-cream-dark/70 ${
        scrolled ? "shadow-sm shadow-earth/8" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-center h-16 md:h-20 relative">
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full text-sm font-semibold text-earth hover:text-forest hover:bg-sage-light/50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 px-5 py-2.5 rounded-full bg-honey text-forest font-display font-semibold text-sm hover:bg-honey-dark hover:text-warm-white transition-colors shadow-md shadow-honey/20"
          >
            Get in Touch
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden absolute right-5 p-2.5 rounded-lg text-forest hover:bg-sage-light/50 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-[#f5efe4]/98 backdrop-blur-md border-t border-cream-dark px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-4 py-3.5 rounded-xl text-base font-semibold text-earth hover:bg-sage-light/50 hover:text-forest transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block mt-2 px-4 py-3.5 rounded-xl bg-honey text-forest font-display font-semibold text-center hover:bg-honey-dark transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Get in Touch
          </a>
        </nav>
      )}
    </header>
  );
}
