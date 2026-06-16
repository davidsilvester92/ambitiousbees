import SectionHeading from "./SectionHeading";

const davidQualifications = [
  "Level 3 Advanced Apprenticeship in Health & Social Care",
  "Level 3 Award in Preparing to Teach in the Lifelong Learning Sector (PTLLS)",
  "IOSH Certificate",
  "13 years' experience in learning disability & neurodiversity care",
];

const jenniferQualifications = [
  "Fully qualified in floristry & balloon art",
  "Healthcare experience within the NHS",
  "Extensive personal experience with SEN children",
  "First aid trained",
];

function QualificationList({
  items,
  accent,
}: {
  items: string[];
  accent: "honey" | "sage";
}) {
  const badgeClass =
    accent === "honey" ? "bg-honey/30 text-honey-dark" : "bg-sage/30 text-forest";

  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {items.map((qual) => (
        <li
          key={qual}
          className="flex items-start gap-2 text-sm font-semibold text-forest-light"
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${badgeClass}`}
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          {qual}
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-warm-white">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Who We Are"
          title="Meet the Bees Behind the Buzz"
          description="We're David and Jennifer — partners in life, based in Hertfordshire, building something truly special for SEN families in our community."
        />

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-sage-light via-cream to-sky-light/50 flex items-center justify-center overflow-hidden border-4 border-cream-dark shadow-lg">
              <div className="text-center p-8">
                <div className="flex justify-center gap-4 mb-6">
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-honey/20 border-4 border-honey flex items-center justify-center">
                    <span className="font-display text-3xl md:text-4xl font-bold text-honey-dark">
                      DS
                    </span>
                  </div>
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-sage/30 border-4 border-forest-light flex items-center justify-center">
                    <span className="font-display text-3xl md:text-4xl font-bold text-forest">
                      JF
                    </span>
                  </div>
                </div>
                <p className="font-display text-lg text-forest font-semibold">
                  David Silvester &amp; Jennifer Frost
                </p>
                <p className="text-earth-light text-sm mt-1">Co-Founders · Hertfordshire</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-honey/20 -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-sage-light/60 -z-10" />
          </div>

          <div className="space-y-5 text-earth-light leading-relaxed text-lg">
            <p>
              <strong className="text-forest font-semibold">Ambitious Bees</strong> was
              born from a shared passion: creating events where children with special
              educational needs can thrive, play, and simply be themselves — right here
              in <strong className="text-forest font-semibold">Hertfordshire</strong>.
            </p>
            <p>
              As <strong className="text-forest font-semibold">David Silvester</strong> and{" "}
              <strong className="text-forest font-semibold">Jennifer Frost</strong>, we
              bring together professional experience, empathy, and an unwavering belief
              that every child deserves spaces designed with them in mind.
            </p>
            <p>
              We&apos;re not just event organisers — we&apos;re advocates for change.
              We work alongside families, schools, and colleges across Hertfordshire to
              build a community where difference is celebrated and support is always
              within reach.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["Passionate", "Experienced", "Community-Driven", "Family-Focused"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-sage-light/50 text-forest text-sm font-semibold"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 grid md:grid-cols-2 gap-6 md:gap-8">
          <div className="p-6 md:p-8 rounded-3xl bg-cream border-2 border-cream-dark">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-honey/20 border-2 border-honey flex items-center justify-center flex-shrink-0">
                <span className="font-display text-2xl font-bold text-honey-dark">DS</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-forest mb-1">
                  David Silvester
                </h3>
                <p className="text-sm text-earth-light mb-4">Co-Founder</p>
                <p className="text-earth-light leading-relaxed mb-5">
                  With over 13 years of hands-on care experience specialising in learning
                  disability and neurodiversity, David brings deep professional knowledge
                  and a genuine understanding of what SEN families need.
                </p>
                <QualificationList items={davidQualifications} accent="honey" />
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 rounded-3xl bg-cream border-2 border-cream-dark">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-sage/30 border-2 border-forest-light flex items-center justify-center flex-shrink-0">
                <span className="font-display text-2xl font-bold text-forest">JF</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-forest mb-1">
                  Jennifer Frost
                </h3>
                <p className="text-sm text-earth-light mb-4">Co-Founder</p>
                <p className="text-earth-light leading-relaxed mb-5">
                  Jennifer brings creativity and heart to every event. Fully qualified in
                  floristry and balloon art, with NHS healthcare experience and deep
                  personal understanding of life with SEN children — she knows what
                  makes celebrations and gatherings truly special for every family.
                </p>
                <QualificationList items={jenniferQualifications} accent="sage" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
