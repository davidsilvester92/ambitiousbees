import SectionHeading from "./SectionHeading";

const services = [
  {
    emoji: "🌻",
    title: "SEN Family Days",
    description:
      "Whole-family events designed for connection, fun, and relaxation. Sensory-friendly activities, quiet spaces, and something for everyone.",
    features: ["Sensory-friendly zones", "All ages welcome", "Parent support network"],
    color: "from-honey-light/40 to-cream",
    border: "border-honey/30",
  },
  {
    emoji: "⚽",
    title: "SEN After-School Sports Clubs",
    description:
      "Active, inclusive sports sessions adapted to every ability. Building confidence, teamwork, and a love of movement in a supportive setting.",
    features: ["Adapted activities", "Qualified support", "Small group sizes"],
    color: "from-sage-light/50 to-cream",
    border: "border-sage/40",
  },
  {
    emoji: "🎂",
    title: "SEN Birthday Parties",
    description:
      "Magical birthday celebrations tailored to your child's interests and needs. We handle the details so families can focus on the joy.",
    features: ["Fully personalised", "Sensory considerations", "Stress-free planning"],
    color: "from-sky-light/40 to-cream",
    border: "border-sky/30",
  },
  {
    emoji: "🐝",
    title: "Other SEN Events",
    description:
      "From community gatherings to school workshops — if it supports SEN families, we're buzzing with ideas. Get in touch to discuss your vision.",
    features: ["Bespoke planning", "Community focused", "Flexible formats"],
    color: "from-cream-dark/60 to-cream",
    border: "border-cream-dark",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="What We Offer"
          title="Events Made for Every Family"
          description="Each of our services is thoughtfully designed with SEN children and their families at the heart."
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className={`group relative p-6 md:p-8 rounded-3xl bg-gradient-to-br ${service.color} border-2 ${service.border} shadow-sm hover:shadow-lg hover:shadow-honey/10 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="text-4xl mb-4">{service.emoji}</div>
              <h3 className="font-display text-2xl font-bold text-forest mb-3">
                {service.title}
              </h3>
              <p className="text-earth-light leading-relaxed mb-5">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm font-semibold text-forest-light"
                  >
                    <span className="w-5 h-5 rounded-full bg-honey/30 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-honey-dark" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-earth-light text-lg mb-4">
            Have something specific in mind? We&apos;d love to hear from you.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-forest text-warm-white font-display font-bold text-lg hover:bg-forest-light transition-colors shadow-md"
          >
            Enquire About an Event
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
