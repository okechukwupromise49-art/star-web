
// src/pages/ProjectDetails.jsx
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
  Target,
  Lightbulb,
  Sparkles,
} from "lucide-react";

import { projects } from "../data/projects";

export function ProjectDetails() {
  const { slug } = useParams();

  const projectIndex = projects.findIndex(
    (project) => project.slug === slug
  );

  const project = projects[projectIndex];

  // Handle invalid project URLs
  if (!project) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#080d18] px-6 text-center text-white">
        <div>
          <h1 className="text-4xl font-bold">
            Project Not Found
          </h1>

          <p className="mt-4 text-gray-400">
            The project you are looking for does not exist.
          </p>

          <Link
            to="/portfolio"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
          >
            <ArrowLeft size={18} />
            Back to Portfolio
          </Link>
        </div>
      </section>
    );
  }

  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];

  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d18] text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 top-[600px] h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16">

        {/* Breadcrumb */}
        {/*<div className="mb-12 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <Link to="/" className="transition hover:text-blue-400">
            Home
          </Link>

          <span>/</span>

          <Link
            to="/portfolio"
            className="transition hover:text-blue-400"
          >
            Portfolio
          </Link>

          <span>/</span>

          <span className="text-blue-400">
            {project.title}
          </span>
        </div>*/}

        {/* Hero heading */}
        <div className="mb-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              <Sparkles size={14} />
              {project.category}
            </span>

            <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
              {project.description}
            </p>
          </div>

          <div className="hidden text-right lg:block">
            <span className="block text-7xl font-bold text-white/[0.06]">
              {project.number}
            </span>

            <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
              Selected Work
            </span>
          </div>
        </div>

        {/* Main image */}
        <div className="group relative mb-16 h-[300px] overflow-hidden rounded-3xl border border-white/10 sm:h-[450px] lg:h-[580px]">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/50 to-transparent" />

          <div className="absolute bottom-6 left-6 rounded-xl border border-white/10 bg-black/50 px-5 py-3 backdrop-blur-lg">
            <p className="text-xs uppercase tracking-widest text-gray-400">
              Project Category
            </p>
            <p className="mt-1 font-semibold text-white">
              {project.category}
            </p>
          </div>
        </div>

        {/* Overview and project information */}
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">

          <div>
            <div className="mb-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <Layers3 size={22} />
                </div>

                <h2 className="text-2xl font-bold">
                  Project Overview
                </h2>
              </div>

              <p className="text-base leading-8 text-gray-400">
                {project.overview}
              </p>
            </div>

            {/* Challenge */}
            <div className="mb-10 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-orange-500/10 p-3 text-orange-400">
                  <Target size={21} />
                </div>

                <h3 className="text-xl font-bold">
                  The Challenge
                </h3>
              </div>

              <p className="leading-8 text-gray-400">
                {project.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="mb-10 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.08] to-transparent p-7">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <Lightbulb size={21} />
                </div>

                <h3 className="text-xl font-bold">
                  Our Approach
                </h3>
              </div>

              <p className="leading-8 text-gray-400">
                {project.solution}
              </p>
            </div>

            {/* Objectives */}
            <div>
              <h3 className="mb-6 text-2xl font-bold">
                Project Objectives
              </h3>

              <div className="space-y-4">
                {project.objectives.map((objective, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-1 shrink-0 text-blue-400"
                    />

                    <p className="leading-7 text-gray-400">
                      {objective}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project sidebar */}
          <aside className="space-y-6">

            <div className="rounded-2xl border border-white/10 bg-[#0c1423] p-7">

              <h3 className="mb-6 text-xl font-bold">
                Project Information
              </h3>

              <div className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    Project
                  </p>
                  <p className="mt-2 font-semibold">
                    {project.title}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    Industry
                  </p>
                  <p className="mt-2 font-semibold">
                    {project.category}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    Reference
                  </p>
                  <p className="mt-2 font-semibold">
                    ST-{project.number}
                  </p>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="rounded-2xl border border-white/10 bg-[#0c1423] p-7">
              <h3 className="mb-5 text-xl font-bold">
                Services Involved
              </h3>

              <div className="space-y-4">
                {project.services.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 text-sm text-gray-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    {service}
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="rounded-2xl border border-white/10 bg-[#0c1423] p-7">
              <h3 className="mb-5 text-xl font-bold">
                Technologies & Expertise
              </h3>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-blue-500/20 bg-blue-500/[0.07] px-3 py-2 text-xs text-blue-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Additional information */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.025] p-8 sm:p-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Looking Ahead
          </span>

          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
            Building for What's Next.
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-gray-400">
            {project.nextSteps}
          </p>
        </div>

        {/* Previous and next project navigation */}
        <div className="mt-20 border-t border-white/10 pt-10">

          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-xl font-bold">
              Explore More Projects
            </h2>

            <Link
              to="/portfolio"
              className="text-sm font-semibold text-blue-400 hover:text-cyan-300"
            >
              All Projects
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <Link
              to={`/portfolio/${previousProject.slug}`}
              className="group rounded-2xl border border-white/10 bg-[#0c1423] p-5 transition hover:border-blue-500/40"
            >
              <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500">
                <ArrowLeft size={15} />
                Previous Project
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={previousProject.image}
                  alt={previousProject.title}
                  className="h-16 w-20 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-blue-400">
                    {previousProject.category}
                  </p>

                  <h3 className="mt-1 font-semibold transition group-hover:text-blue-400">
                    {previousProject.title}
                  </h3>
                </div>

                <ArrowLeft className="shrink-0 text-gray-500 transition group-hover:-translate-x-1 group-hover:text-blue-400" />
              </div>
            </Link>

            <Link
              to={`/portfolio/${nextProject.slug}`}
              className="group rounded-2xl border border-white/10 bg-[#0c1423] p-5 transition hover:border-blue-500/40"
            >
              <div className="mb-4 flex items-center justify-end gap-2 text-xs uppercase tracking-widest text-gray-500">
                Next Project
                <ArrowRight size={15} />
              </div>

              <div className="flex items-center gap-4">
                <div className="min-w-0 flex-1 text-right">
                  <p className="text-xs text-blue-400">
                    {nextProject.category}
                  </p>

                  <h3 className="mt-1 font-semibold transition group-hover:text-blue-400">
                    {nextProject.title}
                  </h3>
                </div>

                <img
                  src={nextProject.image}
                  alt={nextProject.title}
                  className="h-16 w-20 rounded-xl object-cover"
                />

                <ArrowUpRight className="shrink-0 text-gray-500 transition group-hover:translate-x-1 group-hover:text-blue-400" />
              </div>
            </Link>

          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-20 rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/15 to-cyan-500/[0.03] p-9 text-center sm:p-14">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Let's Work Together
          </span>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold sm:text-4xl">
            Have a vision worth building?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-400">
            Let's discuss your next project and create something
            meaningful together.
          </p>

          <Link
            to="/book"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-500"
          >
            Start Your Project
            <ArrowUpRight size={19} />
          </Link>
        </div>

      </div>
    </main>
  );
}
