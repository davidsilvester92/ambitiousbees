import SectionHeading from "./SectionHeading";

const ethosPillars = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: "Neuroaffirming",
    description:
      "We celebrate neurodiversity as a natural and valuable part of human experience. Every brain is different, and every brain is welcome here.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Truly Inclusive",
    description:
      "Our events are designed so that every child and every parent feels they belong. No one is left on the sidelines — everyone has a place.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Judgement-Free",
    description:
      "We create safe spaces where families can relax, connect, and enjoy themselves without fear of judgement or misunderstanding.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.712 4.33a9.027 9.027 0 011.656 1.655 9.027 9.027 0 011.655-1.656M9 12.75l2.25 2.25L15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Support Always",
    description:
      "From sensory adjustments to emotional support, we're here for both children and parents every step of the way.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.665.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
      </svg>
    ),
    title: "Environment First",
    description:
      "We change the environment to fit each child's needs — never asking children to change who they are to fit in.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    title: "Joy & Ambition",
    description:
      "We believe in ambitious goals for every child — paired with fun, nature-inspired experiences that spark joy and confidence.",
  },
];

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

        <div className="mt-20 md:mt-28 pt-16 md:pt-20 border-t border-cream-dark/80">
          <SectionHeading
            label="Our Ethos"
            title="Built on Belonging"
            description="Everything we do is guided by a simple belief: adapt the world, not the child."
          />

          <blockquote className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
            <p className="font-display text-xl md:text-2xl text-forest leading-relaxed italic">
              &ldquo;We don&apos;t ask children to fit our events — we design our events
              around every child.&rdquo;
            </p>
          </blockquote>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ethosPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="group p-6 md:p-7 rounded-2xl bg-cream border-2 border-cream-dark hover:border-sage/50 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-honey/20 text-honey-dark flex items-center justify-center mb-4 group-hover:bg-honey/30 transition-colors">
                  {pillar.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-forest mb-2">
                  {pillar.title}
                </h3>
                <p className="text-earth-light text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
