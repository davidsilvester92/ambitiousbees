import Image from "next/image";

const LOGO_SRC = "/media/ambee1.png";
const LOGO_ALT =
  "Ambitious Bees — Big Fun. Inclusive Adventures. Everyone Welcome";

type LogoVariant = "header" | "footer" | "hero";

const variantStyles: Record<
  LogoVariant,
  { image: string; priority: boolean }
> = {
  header: {
    image: "h-11 sm:h-12 md:h-14 w-auto",
    priority: true,
  },
  footer: {
    image: "h-20 sm:h-24 md:h-28 w-auto",
    priority: false,
  },
  hero: {
    image:
      "w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl 2xl:max-w-3xl h-auto drop-shadow-lg",
    priority: true,
  },
};

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
}

export default function Logo({ variant = "header", className = "" }: LogoProps) {
  const styles = variantStyles[variant];

  return (
    <span
      className={`inline-flex items-center justify-center transition-transform group-hover:scale-[1.02] ${className}`}
    >
      <Image
        src={LOGO_SRC}
        alt={LOGO_ALT}
        width={6250}
        height={6250}
        priority={styles.priority}
        unoptimized
        className={`object-contain ${styles.image}`}
      />
    </span>
  );
}
