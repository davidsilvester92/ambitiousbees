import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    quote:
      "For the first time, my child could be themselves without me worrying about judgement. The quiet spaces and understanding staff made all the difference.",
    name: "Sarah M.",
    role: "Parent",
    location: "Hertfordshire",
    event: "SEN Family Day",
  },
  {
    quote:
      "The sports club has given my son so much confidence. Everything is adapted to his needs — he actually looks forward to going every week.",
    name: "James T.",
    role: "Parent",
    location: "Hertfordshire",
    event: "After-School Sports Club",
  },
  {
    quote:
      "They listened to everything we needed for the birthday party and made it completely stress-free. Our daughter had the best day of her life.",
    name: "Emma & Mark R.",
    role: "Parents",
    location: "Hertfordshire",
    event: "SEN Birthday Party",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-cream relative overflow-hidden">
      <div className="absolute top-10 left-0 w-64 h-64 rounded-full bg-honey-light/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Testimonials"
          title="What Families Say"
          description="Real stories from parents and carers who've experienced our inclusive events across Hertfordshire."
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col p-6 md:p-8 rounded-3xl bg-warm-white border-2 border-cream-dark hover:border-honey/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-honey/10"
            >
              <div className="flex gap-1 mb-4" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-honey"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-earth-light leading-relaxed flex-grow mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>

              <footer className="border-t border-cream-dark pt-4">
                <cite className="not-italic">
                  <p className="font-display font-bold text-forest">{item.name}</p>
                  <p className="text-sm text-earth-light mt-0.5">
                    {item.role} · {item.location}
                  </p>
                  <span className="inline-block mt-2 px-3 py-1 rounded-full bg-sage-light/50 text-forest text-xs font-semibold">
                    {item.event}
                  </span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="text-center text-earth-light text-sm mt-10">
          Been to one of our events?{" "}
          <a href="#contact" className="text-honey-dark font-semibold hover:text-honey transition-colors">
            We&apos;d love to hear your story
          </a>
        </p>
      </div>
    </section>
  );
}
