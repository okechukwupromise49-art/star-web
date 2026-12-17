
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
  Bot,
  Layers3,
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
    category: "Software & Digital Solutions",
    subtitle:
      "We design and develop digital products that help businesses operate, connect and grow.",
    services: [
      {
        title: "Web Development",
        desc: "Professional, responsive websites that establish your online presence and help customers discover your business.",
        img: Web,
        icon: Code2,
      },
      {
        title: "Mobile App Development",
        desc: "User-friendly Android and iOS applications designed around your business needs and customer experience.",
        img: App,
        icon: Smartphone,
      },
      {
        title: "Frontend & Backend Development",
        desc: "Complete web applications, interactive interfaces, APIs and backend systems built for functionality and growth.",
        img: Frontend,
        icon: Layers3,
      },
    ],
  },
  {
    category: "AI & Intelligent Automation",
    subtitle:
      "We apply artificial intelligence and automation to make complex tasks more efficient.",
    services: [
      {
        title: "AI & Machine Learning",
        desc: "Intelligent software and data-driven applications that help organisations explore new possibilities.",
        img: Ml,
        icon: BrainCircuit,
      },
      {
        title: "AI Solutions & Automation",
        desc: "Practical AI-powered tools and automated workflows that reduce repetitive work and improve business processes.",
        img: Ml,
        icon: Bot,
      },
    ],
  },
  {
    category: "Creative & Digital Growth",
    subtitle:
      "We help brands communicate better, build recognition and reach their target audiences.",
    services: [
      {
        title: "AI Video Creation",
        desc: "AI-powered visual content for brand storytelling, marketing campaigns and social media.",
        img: AiVideo,
        icon: Video,
      },
      {
        title: "Video Editing",
        desc: "Polished video content for business promotions, social media, presentations and digital campaigns.",
        img: VideoEditing,
        icon: Video,
      },
      {
        title: "Digital Marketing",
        desc: "Digital marketing strategies that help businesses improve visibility and connect with potential customers.",
        img: Digital,
        icon: Megaphone,
      },
      {
        title: "Ads Management",
        desc: "Advertising campaign planning and management across platforms such as Google, Facebook and Instagram.",
        img: Ads,
        icon: Megaphone,
      },
      {
        title: "Email Marketing",
        desc: "Targeted email campaigns that help businesses communicate with customers and nurture potential leads.",
        img: Email,
        icon: Megaphone,
      },
      {
        title: "Graphic Design",
        desc: "Creative graphics and promotional materials that communicate your brand's message clearly.",
        img: Graphic,
        icon: Palette,
      },
      {
        title: "Logo & Brand Identity Design",
        desc: "Distinctive logos and visual brand assets that give your business a recognisable identity.",
        img: Logoedit,
        icon: Palette,
      },
    ],
  },
  {
    category: "Energy & Security Solutions",
    subtitle:
      "We provide practical technology infrastructure for homes, offices and businesses.",
    services: [
      {
        title: "Solar Installation",
        desc: "Solar energy system installation designed to support reliable power for homes, offices and businesses.",
        img: Solar,
        icon: Sun,
      },
      {
        title: "CCTV Installation",
        desc: "Surveillance camera installation to help monitor properties and improve security.",
        img: Cctv,
        icon: ShieldCheck,
      },
      {
        title: "Photocopier Repair",
        desc: "Photocopier and printer troubleshooting, maintenance and repair to keep your office equipment working.",
        img: Machine,
        icon: Printer,
      },
    ],
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101725] transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-950/30">
      <div className="relative h-52 overflow-hidden sm:h-56">
        <img
          src={service.img}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101725] via-black/10 to-transparent" />

        <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/40 text-blue-300 backdrop-blur-md">
          <Icon size={21} />
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="mb-3 text-xl font-semibold tracking-tight text-white">
          {service.title}
        </h3>

        <p className="min-h-[84px] text-sm leading-7 text-slate-400">
          {service.desc}
        </p>

        <Link
          to={`/book?service=${encodeURIComponent(service.title)}`}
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
        {/* Hero */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Our Services
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Technology and solutions
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              for real-world needs.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            STARTHERA GROUP helps individuals, startups and established
            businesses solve problems through software development,
            artificial intelligence, creative services, digital growth,
            energy and security solutions.
          </p>

          <Link
            to="/book"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
          >
            Discuss Your Project
            <ArrowUpRight size={19} />
          </Link>
        </div>

        {/* What we deliver */}
        <div className="mb-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Digital Products",
              desc: "Websites, applications and software.",
              icon: Code2,
            },
            {
              title: "Intelligent Systems",
              desc: "AI solutions and business automation.",
              icon: BrainCircuit,
            },
            {
              title: "Brand Growth",
              desc: "Creative design and digital marketing.",
              icon: Megaphone,
            },
            {
              title: "Technology Infrastructure",
              desc: "Solar, surveillance and office equipment.",
              icon: ShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.08] bg-[#101725]/80 p-5"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                  <Icon size={22} />
                </div>

                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Service divisions */}
        <div className="space-y-24">
          {serviceGroups.map((group, index) => (
            <div key={group.category}>
              <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                    0{index + 1} / Our Expertise
                  </span>

                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    {group.category}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                    {group.subtitle}
                  </p>
                </div>

                <span className="text-sm text-slate-500">
                  {group.services.length} Services
                </span>
              </div>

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

            <h2 className="text-2xl font-bold text-white sm:text-4xl">
              Let's find the right solution for your needs.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Whether you have a business challenge, a new idea or a project
              in mind, our team is ready to discuss how technology can help.
            </p>

            <Link
              to="/book"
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

export default Service;
