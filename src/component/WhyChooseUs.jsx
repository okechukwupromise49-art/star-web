
import {
  ShieldCheck,
  BrainCircuit,
  Code2,
  Users,
  Rocket,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Target,
  Lightbulb,
  Layers3,
  Handshake,
} from "lucide-react";

import { Link } from "react-router-dom";

/* ================= OUR STRENGTHS ================= */

const strengths = [
  {
    icon: Target,
    number: "01",
    title: "Understanding Your Needs",
    description:
      "We take time to understand your objectives and challenges before recommending a solution. Your needs guide the direction of every project.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Technical & Creative Expertise",
    description:
      "We bring together software development, artificial intelligence, design and modern technology to address different business needs.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Quality-Focused Execution",
    description:
      "We pay attention to the details, functionality and overall experience of the solutions we develop and deliver.",
  },
  {
    icon: BrainCircuit,
    number: "04",
    title: "Innovation & Problem Solving",
    description:
      "We explore modern technologies and practical ideas to help solve problems and create better ways of working.",
  },
  {
    icon: Users,
    number: "05",
    title: "Client-Centred Approach",
    description:
      "We value your input, maintain communication and work towards solutions that reflect your goals and priorities.",
  },
  {
    icon: Handshake,
    number: "06",
    title: "Partnership & Support",
    description:
      "We value lasting professional relationships and believe good communication and continued support matter beyond project delivery.",
  },
];

/* ================= WORKING PRINCIPLES ================= */

const commitments = [
  "We understand the problem before proposing a solution.",
  "We communicate clearly throughout the project.",
  "We prioritise functionality, quality and user experience.",
  "We focus on practical solutions that serve a purpose.",
];

/* ================= CAPABILITIES ================= */

const capabilities = [
  {
    icon: Code2,
    title: "Software Development",
    description: "Websites, applications and digital products.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description: "Intelligent systems and smarter workflows.",
  },
  {
    icon: Lightbulb,
    title: "Creative Solutions",
    description: "Branding, design and digital communication.",
  },
  {
    icon: Layers3,
    title: "Technology Infrastructure",
    description: "Solar energy and security systems.",
  },
];

/* ================= WHY CHOOSE US ================= */

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#080d18] py-24 text-white sm:py-28">

      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/[0.09] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            <Sparkles size={14} />
            The STARTHERA Advantage
          </span>

          <h2 className="mt-7 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Why Choose
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              STARTHERA GROUP?
            </span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
            Choosing a technology partner is about more than finding
            someone to complete a task. It is about working with a team
            that understands your objectives, values quality and focuses
            on delivering solutions that make sense for your needs.
          </p>

        </div>

        {/* MAIN INTRODUCTION */}

        <div className="mb-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}

          <div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Our Approach
            </span>

            <h3 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
              We Don't Just Build Technology.
              <span className="text-blue-400">
                {" "}We Solve Problems.
              </span>
            </h3>

            <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
              Every business has different goals and challenges.
              Some need a website to reach customers. Others need
              software to improve operations, artificial intelligence
              to simplify repetitive tasks, or creative solutions
              to strengthen their brand.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
              At STARTHERA GROUP, we bring together technology,
              creativity and practical problem-solving to help
              individuals and organisations find solutions suited
              to their objectives.
            </p>

            {/* COMMITMENTS */}

            <div className="mt-8 space-y-4">

              {commitments.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-400"
                  />

                  <p className="text-sm leading-6 text-slate-300">
                    {item}
                  </p>
                </div>
              ))}

            </div>

            <Link
              to="/about"
              className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-blue-400 transition-all hover:gap-5 hover:text-cyan-300"
            >
              Discover Our Company
              <ArrowUpRight size={18} />
            </Link>

          </div>

          {/* RIGHT CAPABILITIES PANEL */}

          <div className="relative">

            <div className="absolute -inset-4 rounded-full bg-blue-600/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#101c31] to-[#080d18] p-6 sm:p-9">

              {/* PANEL HEADER */}

              <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-6">

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Our Expertise
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    Four Areas. One Vision.
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                  <BrainCircuit size={25} />
                </div>

              </div>

              {/* CAPABILITY CARDS */}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                {capabilities.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover:border-blue-400/30 hover:bg-blue-500/[0.06]"
                    >

                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-all group-hover:bg-blue-600 group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <span className="text-[10px] font-bold tracking-widest text-blue-400">
                        0{index + 1}
                      </span>

                      <h4 className="mt-2 text-sm font-bold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-xs leading-6 text-slate-400">
                        {item.description}
                      </p>

                    </div>
                  );
                })}

              </div>

              {/* PANEL FOOTER */}

              <div className="mt-6 flex items-center gap-3 rounded-xl border border-blue-400/10 bg-blue-500/[0.06] p-4">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Rocket size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    One Vision. Multiple Possibilities.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Technology and creativity working towards meaningful solutions.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* WHAT SETS US APART */}

        <div className="mb-12">

          <div className="mb-10 max-w-2xl">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Why Work With Us
            </span>

            <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              What Sets Us Apart.
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
              The principles that guide how we understand, approach
              and deliver every project.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {strengths.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101a2b] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-[#142238]"
                >

                  <div className="mb-7 flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-bold tracking-widest text-slate-600">
                      {item.number}
                    </span>

                  </div>

                  <h4 className="mb-3 text-lg font-bold text-white">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-6 h-0.5 w-8 bg-blue-500/50 transition-all duration-500 group-hover:w-16" />

                </article>
              );
            })}

          </div>

        </div>

        {/* FINAL CTA */}

        <div className="relative mt-20 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/15 via-blue-500/[0.06] to-transparent p-8 sm:p-12">

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[90px]" />

          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">

            <div className="max-w-2xl text-center md:text-left">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                Let's Work Together
              </span>

              <h3 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                Have a Challenge to Solve?
                <span className="block text-blue-400">
                  Let's Find the Right Solution.
                </span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                Tell us what you are trying to achieve.
                Let's discuss your project and explore how
                STARTHERA GROUP can help.
              </p>

            </div>

            <Link
              to="/book"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
            >
              Start a Project
              <ArrowUpRight size={19} />
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
