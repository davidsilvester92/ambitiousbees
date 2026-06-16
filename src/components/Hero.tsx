import BeeLogo from "./BeeLogo";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bee-pattern honeycomb-bg overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-[10%] w-64 h-64 rounded-full bg-sage-light/30 blur-3xl" />
        <div className="absolute bottom-20 left-[5%] w-80 h-80 rounded-full bg-sky-light/40 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-honey-light/15 blur-3xl" />
      </div>

      <div className="absolute top-28 right-[5%] sm:right-[8%] animate-float pointer-events-none">
        <BeeLogo className="w-12 h-12 sm:w-16 sm:h-16 opacity-50" />
      </div>
      <div
        className="absolute bottom-32 left-[5%] sm:left-[12%] animate-float pointer-events-none hidden sm:block"
        style={{ animationDelay: "1.5s" }}
      >
        <BeeLogo className="w-10 h-10 sm:w-12 sm:h-12 opacity-40" />
      </div>
      <div
        className="absolute top-1/2 right-[15%] animate-fly-2 pointer-events-none hidden md:block"
        style={{ animationDelay: "2s" }}
      >
        <BeeLogo className="w-10 h-10 opacity-35" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-3xl">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-light/60 border border-sage/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-forest-light animate-pulse" />
            <span className="text-sm font-semibold text-forest">
              Inclusive SEN Events · Hertfordshire
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-forest leading-[1.1] mb-6">
            Where every child{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-honey-dark">belongs</span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-honey-light/50 rounded-full -z-0" />
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 text-lg md:text-xl text-earth-light leading-relaxed mb-8 max-w-2xl">
            Ambitious Bees creates joyful, judgement-free environments for children
            with special educational needs — and their families. We adapt the world
            around them, never the other way around.
          </p>

          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-honey text-forest font-display font-bold text-lg hover:bg-honey-dark hover:text-warm-white transition-all shadow-lg shadow-honey/25 hover:shadow-xl hover:shadow-honey/30 hover:-translate-y-0.5"
            >
              Explore Our Events
            </a>
            <a
              href="#ethos"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-warm-white/80 border-2 border-sage text-forest font-display font-bold text-lg hover:bg-sage-light/50 transition-all hover:-translate-y-0.5"
            >
              Our Philosophy
            </a>
          </div>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { value: "100%", label: "Inclusive" },
            { value: "0", label: "Judgement" },
            { value: "∞", label: "Support" },
            { value: "♥", label: "Neuroaffirming" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 md:p-6 rounded-2xl bg-warm-white/70 backdrop-blur-sm border border-cream-dark/60 shadow-sm"
            >
              <div className="font-display text-2xl md:text-3xl font-bold text-honey-dark mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-forest-light">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
