
import { useState } from "react";

import Solar from "../assets/Solar.jpg";
import Machine from "../assets/Machine.jpg";
import Cctv from "../assets/Cctv.jpg";
import App from "../assets/App.png";
import Ml from "../assets/Ml.jpg";
import Web from "../assets/Web.webp";
import Solor from "../assets/Felicitysolar.png";

const projects = [
  {
    id: 1,
    title: "Solar Energy Solutions",
    category: "Energy & Infrastructure",
    image: Solar,
    description:
      "Reliable solar energy solutions designed to provide efficient power systems for homes, businesses and organizations.",
    challenge:
      "Unreliable electricity can disrupt business operations and everyday activities.",
    solution:
      "This sample project showcases how STARTHERA GROUP approaches solar energy planning, system installation and power solutions based on client requirements.",
    technologies: ["Solar Installation", "Energy Systems", "Power Solutions"],
    number: "01",
  },
  {
    id: 2,
    title: "Industrial Equipment Solutions",
    category: "Technical Services",
    image: Machine,
    description:
      "Technical equipment support and machine solutions focused on helping organizations maintain reliable operations.",
    challenge:
      "Equipment problems can affect productivity and operational efficiency.",
    solution:
      "Our approach focuses on technical assessment, equipment support and practical solutions tailored to operational needs.",
    technologies: ["Technical Support", "Equipment", "Maintenance"],
    number: "02",
  },
  {
    id: 3,
    title: "Smart Security Systems",
    category: "Security & Surveillance",
    image: Cctv,
    description:
      "Modern CCTV and surveillance solutions that help businesses and property owners improve security and visibility.",
    challenge:
      "Businesses and property owners need better visibility and monitoring of their environments.",
    solution:
      "We provide security system planning and CCTV installation designed around the client's property and monitoring needs.",
    technologies: ["CCTV", "Surveillance", "Security Systems"],
    number: "03",
  },
  {
    id: 4,
    title: "Mobile Application Development",
    category: "Software Development",
    image: App,
    description:
      "Modern mobile application experiences designed to simplify everyday tasks and improve digital accessibility.",
    challenge:
      "Users need accessible digital platforms that make services easier to use.",
    solution:
      "We design and develop mobile-first application experiences with a focus on usability, performance and scalability.",
    technologies: ["Mobile Apps", "UI/UX", "Application Development"],
    number: "04",
  },
  {
    id: 5,
    title: "Machine Learning Solutions",
    category: "Artificial Intelligence",
    image: Ml,
    description:
      "Intelligent systems that use data and machine learning techniques to support analysis, predictions and smarter decisions.",
    challenge:
      "Making useful decisions from large amounts of data can be difficult without the right analytical tools.",
    solution:
      "We explore machine learning workflows, data processing and predictive models to solve practical problems.",
    technologies: ["Python", "Machine Learning", "Data Analysis"],
    number: "05",
  },
  {
    id: 6,
    title: "Modern Web Development",
    category: "Web Development",
    image: Web,
    description:
      "Professional websites and digital platforms built to strengthen brand identity and improve business operations.",
    challenge:
      "Businesses need a professional online presence that communicates value and makes it easier for customers to connect.",
    solution:
      "We create responsive websites and web applications with modern interfaces, reliable functionality and room to grow.",
    technologies: ["React", "Node.js", "Web Development"],
    number: "06",
  },
];

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-[#0c1423] border border-white/[0.08] hover:border-blue-500/40 transition-all duration-500">

      {/* Project Image */}
      <div className="relative h-60 sm:h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080d18] via-black/10 to-transparent" />

        <span className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-blue-300 text-xs font-semibold">
          {project.category}
        </span>

        <span className="absolute bottom-5 right-5 text-4xl font-bold text-white/30">
          {project.number}
        </span>
      </div>

      {/* Project Information */}
      <div className="p-6 sm:p-7">

        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm leading-7">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mt-5">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] text-gray-300 text-xs"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Expand Case Study */}
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-7 w-full flex items-center justify-between border-t border-white/10 pt-5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          {expanded ? "Close Case Study" : "Read Full Case Study"}

          <span
            className={`text-xl transition-transform duration-300 ${
              expanded ? "rotate-45" : "group-hover:translate-x-1"
            }`}
          >
            {expanded ? "×" : "↗"}
          </span>
        </button>

        {/* Case Study Content */}
        <div
          className={`grid transition-all duration-500 ${
            expanded
              ? "grid-rows-[1fr] opacity-100 mt-5"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-5 border-t border-white/[0.07] pt-5">

              <div>
                <h4 className="text-white text-sm font-semibold mb-2">
                  The Challenge
                </h4>
                <p className="text-gray-400 text-sm leading-7">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h4 className="text-white text-sm font-semibold mb-2">
                  Our Approach
                </h4>
                <p className="text-gray-400 text-sm leading-7">
                  {project.solution}
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </article>
  );
}

export function Portfolio() {
  return (
    <section className="relative overflow-hidden bg-[#080d18] text-white py-24 sm:py-28">

      {/* Background Effects */}
      <div className="absolute top-20 -left-40 w-96 h-96 bg-blue-600/[0.08] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 -right-40 w-96 h-96 bg-cyan-500/[0.06] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Our Work
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Our Recent Portfolio &
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Success Stories
            </span>
          </h2>

          <p className="text-gray-400 leading-8 mt-6 text-base sm:text-lg">
            We don't just deliver services. We create solutions that solve
            problems, empower businesses and create opportunities for growth.
          </p>

          <p className="text-gray-500 text-sm mt-3">
            Explore some of the projects and solutions that represent our
            capabilities.
          </p>

        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">

          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center border border-white/[0.08] bg-white/[0.02] rounded-3xl p-9 sm:p-14">

          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Have a project in mind?
          </h3>

          <p className="text-gray-400 max-w-xl mx-auto mt-4 leading-7">
            Let's turn your ideas into meaningful digital and technological
            solutions. Tell us what you want to build.
          </p>

          <a
            href="/apply"
            className="inline-flex items-center gap-3 mt-8 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-blue-600/20"
          >
            Work With Us
            <span className="text-lg">↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}
