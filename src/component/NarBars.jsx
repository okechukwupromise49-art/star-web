
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Smartphone,
  BrainCircuit,
  Video,
  Scissors,
  Megaphone,
  Palette,
  Mail,
  Sun,
  Zap,
  ShieldCheck,
  Sparkles,
  Target,
  Layers3,
  Play,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "High-performance websites engineered for modern businesses and ambitious ideas.",
    tag: "Development",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    desc: "Powerful Android and iOS experiences built around your customers.",
    tag: "Development",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    desc: "Intelligent systems, automation and AI-powered business solutions.",
    tag: "Artificial Intelligence",
  },
  {
    icon: Video,
    title: "AI Video Creation",
    desc: "Creative AI-powered visual content that brings your brand to life.",
    tag: "Creative",
  },
  {
    icon: Scissors,
    title: "Video Editing",
    desc: "Professional storytelling and cinematic editing for digital platforms.",
    tag: "Creative",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Strategic digital campaigns designed to expand your reach.",
    tag: "Marketing",
  },
  {
    icon: Target,
    title: "Ads Management",
    desc: "Data-driven advertising campaigns that connect businesses with customers.",
    tag: "Marketing",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    desc: "Automated email campaigns that build relationships and drive conversions.",
    tag: "Marketing",
  },
  {
    icon: Palette,
    title: "Graphic & Logo Design",
    desc: "Distinctive visual identities and creative assets for your business.",
    tag: "Design",
  },
  {
    icon: Sun,
    title: "Solar Installation",
    desc: "Reliable renewable energy solutions for homes and commercial spaces.",
    tag: "Energy",
  },
  {
    icon: ShieldCheck,
    title: "CCTV Installation",
    desc: "Modern security and surveillance systems for your peace of mind.",
    tag: "Security",
  },
  {
    icon: Zap,
    title: "AI Solutions & Automation",
    desc: "Smarter workflows and technology that simplify business operations.",
    tag: "Innovation",
  },
];

const benefits = [
  {
    icon: Layers3,
    title: "Technology Meets Creativity",
    desc: "We combine engineering, design and innovation to create meaningful digital experiences.",
  },
  {
    icon: Target,
    title: "Solutions With Purpose",
    desc: "Every project starts with understanding your business goals and finding the right solution.",
  },
  {
    icon: Zap,
    title: "Built for What's Next",
    desc: "We embrace modern technologies to help businesses stay competitive and grow.",
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e1726] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-[#121f32] hover:shadow-2xl hover:shadow-blue-950/30 sm:p-7">

      <div className="mb-8 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/[0.08] text-blue-400 transition-all duration-300 group-hover:bg-blue-500 group-hover:text-white">
          <Icon size={23} strokeWidth={1.7} />
        </div>

        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          {service.tag}
        </span>
      </div>

      <h3 className="mb-3 text-lg font-semibold tracking-tight text-white sm:text-xl">
        {service.title}
      </h3>

      <p className="min-h-[72px] text-sm leading-7 text-slate-400">
        {service.desc}
      </p>

      <Link
        to={`/apply?service=${encodeURIComponent(service.title)}`}
        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-all hover:gap-3 hover:text-white"
      >
        Explore service
        <ArrowUpRight size={17} />
      </Link>

      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-300 transition-all duration-500 group-hover:w-full" />
    </article>
  );
}

export function NavBar() {
  return (
    <main className="overflow-hidden bg-[#080d18] text-white">

      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[90vh] items-center border-b border-white/[0.06]">

        {/* Background effects */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/[0.12] blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-600/[0.10] blur-[130px]" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-32">

          {/* Left content */}
          <div className="relative z-10 text-center lg:text-left">

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2">
              <Sparkles size={15} className="text-blue-400" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300">
                STARTHERA GROUP · BUILDING BEYOND BOUNDARIES
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl xl:text-[82px]">
              Technology
              <br />
              That Moves
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Business Forward.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg lg:mx-0">
              We engineer digital experiences, intelligent solutions
              and modern technology that help businesses evolve,
              compete and grow in a connected world.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <Link
                to="/book"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Start a Project
                <ArrowUpRight size={19} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                to="/service"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-4 font-semibold text-white transition-all hover:border-blue-400/40 hover:bg-white/[0.08]"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-xs text-slate-500 lg:justify-start">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-blue-400" />
                Innovation driven
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-blue-400" />
                Modern solutions
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-blue-400" />
                Customer focused
              </span>
            </div>

          </div>

          {/* Right visual */}
          <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -inset-8 rounded-full bg-blue-500/[0.08] blur-[80px]" />

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101a2b] p-5 shadow-2xl shadow-black/50 sm:p-7">

              {/* Visual header */}
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Our capabilities
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    Engineering the Future
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <BrainCircuit size={23} />
                </div>
              </div>

              {/* Main visual */}
              <div className="relative mb-5 flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl border border-blue-400/10 bg-gradient-to-br from-[#142b4b] via-[#101c32] to-[#0b1220]">

                <div className="absolute h-44 w-44 rounded-full border border-blue-400/20" />
                <div className="absolute h-32 w-32 rounded-full border border-blue-400/20" />
                <div className="absolute h-20 w-20 rounded-full bg-blue-500/20 blur-2xl" />

                <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-300/30 bg-blue-500/10 text-blue-300 shadow-2xl shadow-blue-500/20">
                  <Code2 size={38} strokeWidth={1.4} />
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-blue-200/70">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                  Ideas into innovation
                </div>

                <Sparkles className="absolute right-8 top-8 text-blue-300/50" size={22} />
              </div>

              {/* Capability cards */}
              <div className="grid grid-cols-2 gap-3">

                {[
                  { icon: Code2, title: "Software", desc: "Digital products" },
                  { icon: BrainCircuit, title: "Artificial Intelligence", desc: "Smart solutions" },
                  { icon: Palette, title: "Creative Design", desc: "Visual identity" },
                  { icon: Sun, title: "Solar Energy", desc: "Power solutions" },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-4 transition-colors hover:border-blue-400/30"
                    >
                      <Icon size={20} className="mb-4 text-blue-400" />
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}

              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-blue-400/10 bg-blue-500/[0.06] p-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    One vision. Multiple possibilities.
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Discover what we can build together.
                  </p>
                </div>
                <Sparkles className="shrink-0 text-blue-400" size={22} />
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= INTRO STRIP ================= */}
      <section className="border-b border-white/[0.06] bg-[#0b1321] py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-5 px-5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 sm:px-8 lg:justify-between lg:px-10">
          <span>Software Engineering</span>
          <span className="hidden h-1 w-1 rounded-full bg-blue-400 sm:block" />
          <span>Artificial Intelligence</span>
          <span className="hidden h-1 w-1 rounded-full bg-blue-400 sm:block" />
          <span>Creative Technology</span>
          <span className="hidden h-1 w-1 rounded-full bg-blue-400 sm:block" />
          <span>Energy Solutions</span>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="relative bg-[#080d18] py-24 sm:py-28">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

            <div className="max-w-2xl">
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.22em] text-blue-400">
                What We Do
              </span>

              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Our Core
                <span className="text-blue-400"> Expertise.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
                A complete ecosystem of technology, creativity and
                innovation designed to solve real-world challenges.
              </p>
            </div>

            <Link
              to="/service"
              className="inline-flex items-center gap-3 text-sm font-semibold text-blue-400 transition-all hover:gap-5 hover:text-white"
            >
              Discover all services
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>

        </div>
      </section>

      {/* ================= WHY STARTHERA GROUP ================= */}
      <section className="border-t border-white/[0.06] bg-[#0b1321] py-24 sm:py-28">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.22em] text-blue-400">
              The STARTHERA GROUP Difference
            </span>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              More Than Technology.
              <span className="block text-blue-400">A Better Way Forward.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              We believe technology should do more than look impressive.
              It should create opportunities, solve problems and deliver value.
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
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative overflow-hidden bg-[#080d18] px-5 py-24 sm:px-8 sm:py-32">

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/30 via-transparent to-indigo-950/20" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <Sparkles size={27} />
          </div>

          <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            Let's Create Something Exceptional
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            Your Next Big Idea
            <span className="block text-blue-400">Starts Here.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400">
            Whether you are launching a business, building a digital
            product or upgrading your infrastructure, we are ready
            to help you take the next step.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-500"
            >
              Let's Work Together
              <ArrowUpRight size={19} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-4 font-semibold text-white transition-all hover:bg-white/10"
            >
              Discover STARTHERA GROUP
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}
