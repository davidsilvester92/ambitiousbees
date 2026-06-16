import BeeLogo from "./BeeLogo";

interface BeeConfig {
  className: string;
  size: string;
  animation: string;
  mobile?: boolean;
}

const bees: BeeConfig[] = [
  {
    className: "top-[12%] left-[4%] sm:left-[8%]",
    size: "w-10 h-10 sm:w-14 sm:h-14",
    animation: "animate-fly-1",
    mobile: true,
  },
  {
    className: "top-[22%] right-[6%] sm:right-[12%]",
    size: "w-8 h-8 sm:w-11 sm:h-11",
    animation: "animate-fly-2",
    mobile: true,
  },
  {
    className: "top-[45%] left-[2%] sm:left-[5%]",
    size: "w-7 h-7 sm:w-10 sm:h-10",
    animation: "animate-fly-3",
    mobile: true,
  },
  {
    className: "top-[60%] right-[3%] sm:right-[8%]",
    size: "w-9 h-9 sm:w-12 sm:h-12",
    animation: "animate-fly-1",
    mobile: true,
  },
  {
    className: "top-[78%] left-[10%] sm:left-[15%]",
    size: "w-8 h-8 sm:w-10 sm:h-10",
    animation: "animate-fly-2",
  },
  {
    className: "top-[35%] right-[2%] sm:right-[4%]",
    size: "w-12 h-12 sm:w-16 sm:h-16",
    animation: "animate-float",
  },
  {
    className: "top-[88%] right-[20%] sm:right-[25%]",
    size: "w-7 h-7 sm:w-9 sm:h-9",
    animation: "animate-fly-3",
  },
  {
    className: "top-[52%] left-[85%] sm:left-[88%]",
    size: "w-6 h-6 sm:w-8 sm:h-8",
    animation: "animate-fly-2",
  },
];

export default function FlyingBees() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[1]"
      aria-hidden="true"
    >
      {bees.map((bee, i) => (
        <div
          key={i}
          className={`absolute opacity-50 sm:opacity-60 ${bee.className} ${bee.animation} ${
            bee.mobile ? "" : "hidden sm:block"
          }`}
          style={{ animationDelay: `${i * 0.7}s` }}
        >
          <BeeLogo className={bee.size} />
        </div>
      ))}
    </div>
  );
}
