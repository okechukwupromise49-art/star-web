
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Smartphone,
  BrainCircuit,
  Video,
  Megaphone,
  Palette,
  Sun,
  ShieldCheck,
  Printer,
  CheckCircle2,
} from "lucide-react";


import Solar from "../assets/Felicitysolar.png";
import Machine from "../assets/Machine.jpg";
import Cctv from "../assets/Cctv.jpg";
import App from "../assets/App.png";
import Email from "../assets/Email.png";
import Ads from "../assets/Ads.png";
import AiVideo from "../assets/AiVideo.png";
import Graphic from "../assets/Graphic.png";
import Logoedit from "../assets/Logoedit.png";
import Ml from "../assets/Ml.png";
import Web from "../assets/Web.webp";
import VideoEditing from "../assets/VideoEditing.webp";
import Digital from "../assets/Digital.webp";
import Frontend from "../assets/Frontend.webp";

const serviceGroups = [
  {
    category: "Technology & Development",
    subtitle: "Building digital products that move businesses forward.",
    services: [
      {
        title: "Web Development",
        desc: "Modern, fast and responsive websites designed to turn visitors into customers.",
        img: Web,
        icon: Code2,
      },
      {
        title: "Mobile App Development",
        desc: "Intuitive Android and iOS applications built for performance and usability.",
        img: App,
        icon: Smartphone,
      },
      {
        title: "Frontend & Backend",
        desc: "Complete full-stack applications, APIs and scalable backend systems.",
        img: Frontend,
        icon: Code2,
      },
      {
        title: "AI & Machine Learning",
        desc: "Intelligent applications, automation and data-driven solutions.",
        img: Ml,
        icon: BrainCircuit,
      },
    ],
  },
  {
    category: "Creative & Digital Growth",
    subtitle: "Creative experiences and strategies that grow your brand.",
    services: [
      {
        title: "AI Video Creation",
        desc: "Engaging AI-powered videos for marketing, storytelling and social media.",
        img: AiVideo,
        icon: Video,
      },
      {
        title: "Video Editing",
        desc: "Professional video production and editing for brands and businesses.",
        img: VideoEditing,
        icon: Video,
      },
      {
        title: "Digital Marketing",
        desc: "Digital strategies that increase visibility and attract the right audience.",
        img: Digital,
        icon: Megaphone,
      },
      {
        title: "Ads Management",
        desc: "Strategic advertising campaigns across Google, Facebook and Instagram.",
        img: Ads,
        icon: Megaphone,
      },
      {
        title: "Email Marketing",
        desc: "Email campaigns and automation designed to nurture and convert leads.",
        img: Email,
        icon: Megaphone,
      },
      {
        title: "Graphic Design",
        desc: "Creative visuals, promotional materials and professional brand assets.",
        img: Graphic,
        icon: Palette,
      },
      {
        title: "Logo Design",
        desc: "Distinctive visual identities that make your brand memorable.",
        img: Logoedit,
        icon: Palette,
      },
    ],
  },
  {
    category: "Energy & Security Solutions",
    subtitle: "Reliable infrastructure and technology for everyday life.",
    services: [
      {
        title: "Solar Installation",
        desc: "Efficient solar energy systems for homes, offices and businesses.",
        img: Solar,
        icon: Sun,
      },
      {
        title: "CCTV Installation",
        desc: "Modern surveillance systems for smarter property protection.",
        img: Cctv,
        icon: ShieldCheck,
      },
      {
        title: "Photocopier Repair",
        desc: "Maintenance, troubleshooting and repair of photocopiers and printers.",
        img: Machine,
        icon: Printer,
      },
    ],
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101725] transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-950/30">

      {/* Image */}
      <div className="relative h-52 sm:h-56 overflow-hidden">
        <img
          src={service.img}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101725] via-black/10 to-transparent" />

        {/* Icon */}
        <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/40 text-blue-300 backdrop-blur-md">
          <Icon size={21} />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <h3 className="mb-3 text-xl font-semibold tracking-tight text-white">
          {service.title}
        </h3>

        <p className="min-h-[72px] text-sm leading-7 text-slate-400">
          {service.desc}
        </p>

        <Link
          to={`/apply?service=${encodeURIComponent(service.title)}`}
          className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-semibold text-blue-400 transition-colors hover:text-white"
        >
          Discuss this service
          <ArrowUpRight
            size={19}
            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

export function Service() {
  return (
    <section className="relative overflow-hidden bg-[#080d18] py-20 sm:py-24 lg:py-32">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Hero heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            What We Do
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Solutions built for
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              a smarter future.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            From digital innovation to energy and security solutions,
            we help individuals and businesses turn ambitious ideas
            into meaningful results.
          </p>
        </div>

        {/* Service categories */}
        <div className="space-y-24">
          {serviceGroups.map((group, index) => (
            <div key={group.category}>

              {/* Category heading */}
              <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                    0{index + 1} / Our Expertise
                  </span>

                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    {group.category}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                    {group.subtitle}
                  </p>
                </div>

                <span className="text-sm text-slate-500">
                  {group.services.length} Services
                </span>
              </div>

              {/* Responsive grid */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.services.map((service) => (
                  <ServiceCard
                    key={service.title}
                    service={service}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-24 overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#142541] to-[#0c1422] p-8 text-center sm:p-14">

          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-blue-300">
              <CheckCircle2 size={28} />
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-4xl">
              Have an idea? Let's build it.
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Every great solution starts with a conversation.
              Tell us what you're planning and let's make it happen.
            </p>

            <Link
              to="/apply"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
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
