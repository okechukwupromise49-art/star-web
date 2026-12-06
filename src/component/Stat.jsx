
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Users,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

const statistics = [
  {
    id: 1,
    value: 80,
    suffix: "+",
    label: "Successful Projects",
    description: "Projects and solutions delivered",
    icon: BriefcaseBusiness,
  },
  {
    id: 2,
    value: 60,
    suffix: "+",
    label: "Happy Clients",
    description: "Businesses and individuals served",
    icon: Users,
  },
  {
    id: 3,
    value: 3,
    suffix: "+",
    label: "Years of Experience",
    description: "Experience across our services",
    icon: CalendarDays,
  },
];

function AnimatedNumber({ value, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    const duration = 1800;
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      // Smooth easing
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function Stat() {
  return (
    <section className="relative overflow-hidden bg-[#080d18] py-20 sm:py-24 border-y border-white/[0.06]">

      {/* Background lighting */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-600/[0.08] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-[0.25em]">
            Our Impact
          </span>

          <h2 className="text-white text-3xl sm:text-4xl font-bold mt-4">
            Numbers That Reflect Our Journey
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-7">
            Every project represents an opportunity to solve a problem,
            build trust and create meaningful technological impact.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.id}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-8 sm:p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/[0.04]"
              >

                {/* Hover glow */}
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-blue-500/0 group-hover:bg-blue-500/10 blur-[60px] rounded-full transition-all duration-500" />

                <div className="relative">

                  {/* Icon */}
                  <div className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center bg-blue-500/10 border border-blue-400/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  {/* Number */}
                  <h3 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white mt-7 mb-4">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                      <AnimatedNumber
                        value={stat.value}
                        suffix={stat.suffix}
                      />
                    </span>
                  </h3>

                  {/* Label */}
                  <h4 className="text-white font-semibold text-lg">
                    {stat.label}
                  </h4>

                  <p className="text-gray-500 text-sm mt-3">
                    {stat.description}
                  </p>

                  <div className="w-10 h-[2px] bg-blue-500/50 mx-auto mt-7 group-hover:w-20 transition-all duration-500" />

                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom statement */}
        <div className="flex items-center justify-center gap-2 mt-12 text-gray-500 text-xs sm:text-sm">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          Building solutions. Creating impact. Moving businesses forward.
          <ArrowUpRight size={14} className="text-blue-400" />
        </div>

      </div>
    </section>
  );
}
