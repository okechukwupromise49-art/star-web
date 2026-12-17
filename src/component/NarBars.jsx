
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  BrainCircuit,
  Bot,
  Video,
  Megaphone,
  Palette,
  Sun,
  ShieldCheck,
  Sparkles,
  Target,
  Layers3,
  CheckCircle2,
  Monitor,
  Lightbulb,
  Building2,
  Zap,
} from "lucide-react";

/* ================= SERVICE DIVISIONS ================= */

const divisions = [
  {
    number: "01",
    icon: Code2,
    title: "Software & Digital Solutions",
    description:
      "We design and develop digital products that help businesses establish an online presence, serve customers and operate more efficiently.",
    services: [
      "Website Development",
      "Mobile Applications",
      "Custom Software Development",
    ],
    tag: "Build Digital Products",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    description:
      "We help businesses explore artificial intelligence, automate repetitive tasks and create smarter technology-driven workflows.",
    services: [
      "AI & Machine Learning",
      "AI Solutions & Automation",
    ],
    tag: "Work Smarter",
  },
  {
    number: "03",
    icon: Palette,
    title: "Creative & Digital Growth",
    description:
      "We help brands communicate professionally, build recognition and connect with their audiences through creative and digital services.",
    services: [
      "Graphic & Logo Design",
      "AI Video Creation",
      "Video Editing",
      "Digital Marketing",
      "Ads Management",
      "Email Marketing",
    ],
    tag: "Grow Your Brand",
  },
  {
    number: "04",
    icon: Sun,
    title: "Energy & Security Solutions",
    description:
      "We provide technology-based infrastructure solutions designed to support reliable power and improved property security.",
    services: [
      "Solar Installation",
      "CCTV Installation",
    ],
    tag: "Power & Protection",
  },
];

/* ================= WHY CHOOSE US ================= */

const benefits = [
  {
    icon: Target,
    title: "Solutions Built Around Your Needs",
    description:
      "We start by understanding your challenges, objectives and expectations before identifying an appropriate solution.",
  },
  {
    icon: Layers3,
    title: "Technology Meets Creativity",
    description:
      "We bring software, intelligent technology and creative thinking together to address practical business needs.",
  },
  {
    icon: Zap,
    title: "Focused on Practical Value",
    description:
      "Our goal is to deliver solutions that help simplify processes, improve experiences and create opportunities for growth.",
  },
];

/* ================= SERVICE CARD ================= */

function ServiceCard({ division }) {
  const Icon = division.icon;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101a2b] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-[#142238] hover:shadow-2xl hover:shadow-blue-950/30">

      <div className="mb-7 flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:bg-blue-500 group-hover:text-white">
          <Icon size={27} strokeWidth={1.7} />
        </div>

        <span className="text-sm font-semibold tracking-widest text-slate-600">
          {division.number}
        </span>
      </div>

      <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400">
        {division.tag}
      </span>

      <h3 className="mb-4 text-xl font-bold leading-snug text-white">
        {division.title}
      </h3>

      <p className="mb-7 text-sm leading-7 text-slate-400">
        {division.description}
      </p>

      <div className="mb-8 space-y-3">
        {division.services.map((service) => (
          <div key={service} className="flex items-start gap-3">
            <CheckCircle2
              size={16}
              className="mt-0.5 shrink-0 text-blue-400"
            />
            <span className="text-sm text-slate-300">
              {service}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto border-t border-white/[0.07] pt-5">
        <Link
          to={`/book?service=${encodeURIComponent(division.title)}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-all hover:gap-4 hover:text-white"
        >
          Discuss this solution
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-300 transition-all duration-500 group-hover:w-full" />
    </article>
  );
}

/* ================= HOMEPAGE ================= */

export function NavBar() {
  return (
    <main className="overflow-hidden bg-[#080d18] text-white">

      {/* ================= HERO ================= */}

      <section className="relative flex min-h-[85vh] items-center border-b border-white/[0.06]">

        <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/[0.12] blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-600/[0.10] blur-[130px]" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-32">

          {/* HERO TEXT */}

          <div className="relative z-10 text-center lg:text-left">

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2">
              <Sparkles size={15} className="text-blue-400" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-300 sm:text-[11px]">
                STARTHERA GROUP · INNOVATION · TECHNOLOGY · SOLUTIONS
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl xl:text-[76px]">
              Technology
              <br />
              That Moves
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Business Forward.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg lg:mx-0">
              STARTHERA GROUP is a technology and digital solutions
              company helping businesses and individuals build websites,
              develop software, leverage artificial intelligence,
              strengthen their brands and access modern technology
              solutions.
            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 lg:mx-0">
              From digital products to intelligent automation,
              creative services, energy and security solutions,
              we turn ideas and everyday challenges into practical solutions.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <Link
                to="/book"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Start a Project
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/service"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-4 font-semibold text-white transition-all hover:border-blue-400/40 hover:bg-white/[0.08]"
              >
                Explore Our Services
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-xs text-slate-400 lg:justify-start">
              {[
                "Business-focused solutions",
                "Modern technology",
                "Customer-centered approach",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-blue-400" />
                  {item}
                </span>
              ))}
            </div>

          </div>

          {/* HERO VISUAL */}

          <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -inset-8 rounded-full bg-blue-500/[0.08] blur-[80px]" />

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101a2b] p-5 shadow-2xl shadow-black/50 sm:p-7">

              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    What We Do
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    Solutions for Real Needs.
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Lightbulb size={25} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">

                {[
                  {
                    icon: Monitor,
                    title: "Software",
                    desc: "Websites & applications",
                  },
                  {
                    icon: BrainCircuit,
                    title: "Artificial Intelligence",
                    desc: "Smart systems & automation",
                  },
                  {
                    icon: Palette,
                    title: "Creative Solutions",
                    desc: "Design & digital growth",
                  },
                  {
                    icon: Sun,
                    title: "Energy & Security",
                    desc: "Power & surveillance",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-4 transition-colors hover:border-blue-400/30"
                    >
                      <Icon size={23} className="mb-5 text-blue-400" />

                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-xs leading-5 text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}

              </div>

              <div className="mt-5 rounded-xl border border-blue-400/10 bg-blue-500/[0.06] p-5">
                <p className="text-sm font-semibold text-white">
                  One vision. Multiple possibilities.
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  We bring technology, creativity and practical thinking
                  together to help turn ideas into solutions.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= IDENTITY STRIP ================= */}

      <section className="border-b border-white/[0.06] bg-[#0b1321] py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-5 px-5 text-center text-xs font-semibold uppercase tracking-[0.13em] text-slate-400 sm:px-8 lg:justify-between lg:px-10">

          <span>Software Development</span>
          <span>Artificial Intelligence</span>
          <span>Creative Services</span>
          <span>Energy & Security</span>

        </div>
      </section>

      {/* ================= ABOUT INTRO ================= */}

      <section className="bg-[#080d18] py-24 sm:py-28">

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          <div>
            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.22em] text-blue-400">
              Who We Are
            </span>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Technology Should
              <span className="block text-blue-400">
                Solve Real Problems.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-300">
              Businesses face different challenges. Some need a professional
              website to reach more customers. Others need software to
              improve their operations, automation to reduce repetitive work,
              or creative solutions to communicate their value.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-400">
              STARTHERA GROUP brings together technology, creativity and
              innovation to help address these needs through practical
              digital and technology solutions.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-3 font-semibold text-blue-400 transition-all hover:gap-5 hover:text-white"
            >
              Learn More About Us
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section className="relative border-t border-white/[0.06] bg-[#0b1321] py-24 sm:py-28">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

            <div className="max-w-2xl">

              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.22em] text-blue-400">
                What We Do
              </span>

              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Our Solutions.
                <span className="block text-blue-400">
                  Your Next Possibility.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
                Explore our four service divisions and discover how
                technology, creativity and innovation can support
                your goals.
              </p>

            </div>

            <Link
              to="/service"
              className="inline-flex items-center gap-3 text-sm font-semibold text-blue-400 transition-all hover:gap-5 hover:text-white"
            >
              View All Services
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {divisions.map((division) => (
              <ServiceCard
                key={division.number}
                division={division}
              />
            ))}

          </div>

        </div>
      </section>

      {/* ================= WHO WE SERVE ================= */}

      <section className="border-t border-white/[0.06] bg-[#080d18] py-24 sm:py-28">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.22em] text-blue-400">
              Who We Work With
            </span>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Built Around
              <span className="text-blue-400"> Your Ambitions.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              Whether you are starting an idea, growing a business
              or managing an established organisation, we can help
              you explore the right technology solutions.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {[
              {
                icon: Lightbulb,
                title: "Individuals & Entrepreneurs",
                description:
                  "For people with ideas, personal projects and ambitions who need technology to bring them to life.",
              },
              {
                icon: Building2,
                title: "Startups & Small Businesses",
                description:
                  "For growing businesses looking to establish their digital presence, improve operations and reach customers.",
              },
              {
                icon: Layers3,
                title: "Established Organisations",
                description:
                  "For organisations exploring modern software, intelligent systems and technology infrastructure.",
              },
            ].map((audience) => {
              const Icon = audience.icon;

              return (
                <div
                  key={audience.title}
                  className="rounded-2xl border border-white/[0.07] bg-[#101a2b] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30"
                >
                  <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 p-3 text-blue-400">
                    <Icon size={25} />
                  </div>

                  <h3 className="mb-4 text-xl font-semibold text-white">
                    {audience.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-400">
                    {audience.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* ================= WHY STARTHERA ================= */}

      <section className="border-t border-white/[0.06] bg-[#0b1321] py-24 sm:py-28">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.22em] text-blue-400">
              The STARTHERA Difference
            </span>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              More Than Technology.
              <span className="block text-blue-400">
                Solutions With Purpose.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              We believe technology should do more than look impressive.
              It should address real needs, improve experiences
              and create meaningful value.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-white/[0.07] bg-[#101a2b] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/[0.08] text-blue-400">
                    <Icon size={26} />
                  </div>

                  <span className="mb-4 block text-xs font-semibold tracking-widest text-blue-400">
                    0{index + 1}
                  </span>

                  <h3 className="mb-4 text-xl font-semibold text-white">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-400">
                    {benefit.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* ================= PORTFOLIO CTA ================= */}

      <section className="border-t border-white/[0.06] bg-[#080d18] py-20">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 sm:px-8 md:flex-row lg:px-10">

          <div>
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Our Work
            </span>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              See What We've Been Building.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Explore our projects and discover the different ways
              we approach technology and creative challenges.
            </p>
          </div>

          <Link
            to="/portfolio"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 font-semibold text-white transition-all hover:border-blue-400/40 hover:bg-white/[0.08]"
          >
            Explore Our Portfolio
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#080d18] px-5 py-24 sm:px-8 sm:py-32">

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-950/30 via-transparent to-indigo-950/20" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <Sparkles size={27} />
          </div>

          <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            Let's Build Something Meaningful
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            Have an Idea?
            <span className="block text-blue-400">
              Let's Make It Happen.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400">
            Tell us about your business, project or challenge.
            Let's explore how the right technology solution
            can help you move forward.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-500"
            >
              Start a Conversation
              <ArrowUpRight size={19} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-4 font-semibold text-white transition-all hover:bg-white/10"
            >
              Discover STARTHERA
              <ArrowRight size={18} />
            </Link>

          </div>

          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            STARTHERA GROUP · BUILDING BEYOND BOUNDARIES
          </p>

        </div>
      </section>

    </main>
  );
}

export default NavBar;
