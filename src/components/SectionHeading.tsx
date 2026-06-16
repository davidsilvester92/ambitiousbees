interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
      <span
        className={`inline-block font-display text-sm font-semibold tracking-widest uppercase mb-3 ${
          light ? "text-honey-light" : "text-honey"
        }`}
      >
        {label}
      </span>
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight ${
          light ? "text-warm-white" : "text-forest"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-lg leading-relaxed ${
            light ? "text-sage-light/90" : "text-earth-light"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
