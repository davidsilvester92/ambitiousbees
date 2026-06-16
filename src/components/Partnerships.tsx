import SectionHeading from "./SectionHeading";

const partners = [
  {
    name: "Oaklands College",
    role: "Education Partner",
    description:
      "Working alongside Oaklands College to create meaningful opportunities and inclusive experiences for SEN students and their families.",
    initial: "OC",
    accent: "bg-honey/20 border-honey text-honey-dark",
  },
  {
    name: "Local Schools",
    role: "Community Partners",
    description:
      "Partnering with schools across our community to bring inclusive SEN events directly to the places families already know and trust.",
    initial: "LS",
    accent: "bg-sage/30 border-forest-light text-forest",
  },
  {
    name: "Growing Together",
    role: "Our Vision",
    description:
      "We're actively expanding our network of partners. If your school, college, or organisation shares our values, we'd love to connect.",
    initial: "+",
    accent: "bg-sky-light/50 border-sky text-forest",
  },
];

export default function Partnerships() {
  return (
    <section id="partnerships" className="py-20 md:py-28 bg-warm-white">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Partnerships"
          title="Stronger Together"
          description="We believe in the power of community. Our partnerships help us reach more families and create bigger, better events."
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="text-center p-6 md:p-8 rounded-3xl bg-cream border-2 border-cream-dark hover:border-sage/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sage/10"
            >
              <div
                className={`w-20 h-20 mx-auto rounded-2xl border-2 flex items-center justify-center mb-5 ${partner.accent}`}
              >
                <span className="font-display text-2xl font-bold">{partner.initial}</span>
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-sage-light/40 text-forest text-xs font-bold uppercase tracking-wider mb-3">
                {partner.role}
              </span>
              <h3 className="font-display text-xl font-bold text-forest mb-3">
                {partner.name}
              </h3>
              <p className="text-earth-light leading-relaxed text-sm">{partner.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-sage-light/40 via-cream to-honey-light/30 border border-sage/30 text-center">
          <p className="font-display text-lg md:text-xl font-semibold text-forest mb-2">
            Interested in partnering with us?
          </p>
          <p className="text-earth-light mb-4">
            We&apos;re always looking to grow our community of like-minded organisations.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-honey-dark font-display font-bold hover:text-honey transition-colors"
          >
            Let&apos;s talk
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
