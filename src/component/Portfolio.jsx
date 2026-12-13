
// src/pages/Portfolio.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { projects } from "../data/projects";

function ProjectCard({ project }) {
  // Display the first image from the gallery.
  const coverImage = project.images?.[0]?.src || project.image;

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1423] transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40">

      {/* Project Image */}
      <Link
        to={`/portfolio/${project.slug}`}
        className="relative block h-60 overflow-hidden sm:h-64"
      >
        {coverImage && (
          <img
            src={coverImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#080d18] via-black/10 to-transparent" />

        <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-xs font-semibold text-blue-300 backdrop-blur-md">
          {project.category}
        </span>

        <span className="absolute bottom-5 right-5 text-4xl font-bold text-white/40">
          {project.number}
        </span>

        <div className="absolute bottom-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight size={20} />
        </div>
      </Link>

      {/* Project Information */}
      <div className="p-6 sm:p-7">

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
          {project.category}
        </p>

        <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-blue-400">
          {project.title}
        </h3>

        <p className="text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies?.slice(0, 5).map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project Link */}
        <Link
          to={`/portfolio/${project.slug}`}
          className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-semibold text-blue-400 transition-colors hover:text-cyan-300"
        >
          Explore Project
          <ArrowUpRight size={19} />
        </Link>

      </div>
    </article>
  );
}

export function Portfolio() {
  const [showAll, setShowAll] = useState(false);

  // Initially display only the first three projects.
  const visibleProjects = showAll
    ? projects
    : projects.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-[#080d18] py-24 text-white sm:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.08] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-500/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">

            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />

            Our Work

          </span>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">

            Our Recent Portfolio &

            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Success Stories
            </span>

          </h2>

          <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
            We don't just deliver services. We create solutions
            that solve problems, empower businesses and create
            opportunities for growth.
          </p>

        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">

          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id || project.slug}
              project={project}
            />
          ))}

        </div>

        {/* View All / Show Less */}
        {projects.length > 3 && (
          <div className="mt-12 flex justify-center">

            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-3 rounded-xl border border-blue-500/30 bg-blue-600/10 px-8 py-4 font-semibold text-blue-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-600 hover:text-white"
            >

              {showAll ? "Show Less Projects" : "View All Projects"}

              {showAll ? (
                <ChevronUp size={20} />
              ) : (
                <ChevronDown size={20} />
              )}

            </button>

          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-9 text-center sm:p-14">

          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Have a project in mind?
          </h3>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
            Let's turn your ideas into meaningful digital and
            technological solutions.
          </p>

          <Link
            to="/book"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
          >
            Work With Us
            <ArrowRight size={19} />
          </Link>

        </div>

      </div>
    </section>
  );
}
