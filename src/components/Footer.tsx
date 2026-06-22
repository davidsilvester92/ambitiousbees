import Logo from "./Logo";

const quickLinks = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#partnerships", label: "Partnerships" },
  { href: "#contact", label: "Contact" },
];

const legalLinks = [
  { href: "#privacy-policy", label: "Privacy Notice" },
  { href: "#terms", label: "Terms & Conditions" },
  { href: "#cookies", label: "Cookie Policy" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-forest text-sage-light/90">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-14 md:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12 md:mb-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <Logo variant="footer" />
            </div>
            <p className="text-sm leading-relaxed text-sage-light/80 max-w-xs mb-4">
              Inclusive SEN events and experiences for children and families across
              Hertfordshire.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-forest-light/50 flex items-center justify-center hover:bg-honey hover:text-forest transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-forest-light/50 flex items-center justify-center hover:bg-honey hover:text-forest transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-warm-white text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-sage-light/80 hover:text-honey-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-warm-white text-sm uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-sage-light/80">
              <li>
                <a
                  href="mailto:contact@ambitiousbees.co.uk"
                  className="hover:text-honey-light transition-colors"
                >
                  contact@ambitiousbees.co.uk
                </a>
              </li>
              <li>
                <a href="tel:+447896284592" className="hover:text-honey-light transition-colors">
                  07896 284 592
                </a>
              </li>
              <li>Hertfordshire, United Kingdom</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-warm-white text-sm uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-sage-light/80 hover:text-honey-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-sage/20 pt-8 space-y-8">
          <div id="privacy-policy" className="scroll-mt-28">
            <h4 className="font-display font-bold text-warm-white text-sm mb-2">
              Privacy Notice
            </h4>
            <p className="text-xs text-sage-light/70 leading-relaxed max-w-4xl">
              Ambitious Bees (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is committed to protecting
              your personal data. Information submitted via our contact form (name, email,
              phone number, and message) is used solely to respond to your enquiry and
              manage bookings. We do not sell or share your data with third parties except
              where required to operate our services or by law. You have the right to
              request access, correction, or deletion of your data by contacting{" "}
              <a
                href="mailto:contact@ambitiousbees.co.uk"
                className="text-honey-light hover:underline"
              >
                contact@ambitiousbees.co.uk
              </a>
              . For full details, please contact us.
            </p>
          </div>

          <div id="terms" className="scroll-mt-28">
            <h4 className="font-display font-bold text-warm-white text-sm mb-2">
              Terms &amp; Conditions
            </h4>
            <p className="text-xs text-sage-light/70 leading-relaxed max-w-4xl">
              By using this website and attending Ambitious Bees events, you agree to our
              event guidelines designed to keep all children and families safe and
              included. Event bookings may be subject to separate terms provided at the
              time of booking. We reserve the right to update these terms; continued use
              of the site constitutes acceptance of any changes.
            </p>
          </div>

          <div id="cookies" className="scroll-mt-28">
            <h4 className="font-display font-bold text-warm-white text-sm mb-2">
              Cookie Policy
            </h4>
            <p className="text-xs text-sage-light/70 leading-relaxed max-w-4xl">
              This website uses essential cookies required for basic functionality. We do
              not currently use third-party advertising or tracking cookies. If this
              changes, we will update this notice accordingly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-sage/20">
            <p className="text-xs text-sage/60">
              &copy; {year} Ambitious Bees. All rights reserved.
            </p>
            <p className="text-xs text-sage/50">
              Operated by David Silvester &amp; Jennifer Frost · Hertfordshire, UK
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
