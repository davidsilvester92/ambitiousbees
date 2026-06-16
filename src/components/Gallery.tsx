import SectionHeading from "./SectionHeading";

const galleryItems = [
  {
    title: "SEN Family Days",
    description: "Whole-family fun in a sensory-friendly setting",
    emoji: "🌻",
    gradient: "from-honey-light/60 via-cream to-sage-light/50",
  },
  {
    title: "Sports Clubs",
    description: "Active sessions adapted for every ability",
    emoji: "⚽",
    gradient: "from-sage-light/60 via-cream to-sky-light/40",
  },
  {
    title: "Birthday Parties",
    description: "Magical celebrations tailored to each child",
    emoji: "🎂",
    gradient: "from-sky-light/50 via-cream to-honey-light/40",
  },
  {
    title: "Community Events",
    description: "Bringing SEN families together across Hertfordshire",
    emoji: "🐝",
    gradient: "from-cream-dark/60 via-cream to-sage-light/40",
  },
  {
    title: "Sensory Spaces",
    description: "Quiet zones and calm areas at every event",
    emoji: "🌿",
    gradient: "from-sage-light/50 via-cream to-forest-light/20",
  },
  {
    title: "School Partnerships",
    description: "Working with schools and colleges in our community",
    emoji: "🏫",
    gradient: "from-honey/20 via-cream to-sky-light/30",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-warm-white">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Gallery"
          title="Moments That Matter"
          description="A glimpse into the joy, connection, and belonging we create at every Ambitious Bees event."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item) => (
            <figure
              key={item.title}
              className={`group relative aspect-square rounded-2xl md:rounded-3xl bg-gradient-to-br ${item.gradient} border-2 border-cream-dark overflow-hidden hover:border-honey/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-honey/10`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-6 text-center">
                <span className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </span>
                <figcaption>
                  <p className="font-display font-bold text-forest text-sm md:text-base">
                    {item.title}
                  </p>
                  <p className="text-earth-light text-xs md:text-sm mt-1 leading-snug hidden sm:block">
                    {item.description}
                  </p>
                </figcaption>
              </div>
              <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/5 transition-colors duration-300" />
            </figure>
          ))}
        </div>

        <p className="text-center text-earth-light text-sm mt-10 max-w-lg mx-auto">
          Photos from our events coming soon. Follow us on{" "}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-honey-dark font-semibold hover:text-honey transition-colors"
          >
            Instagram
          </a>{" "}
          for the latest updates.
        </p>
      </div>
    </section>
  );
}
