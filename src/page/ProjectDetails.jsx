
// src/pages/ProjectDetails.jsx

import { useState } from "react";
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
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

import { projects } from "../data/projects";

export function ProjectDetails() {
  const { slug } = useParams();

  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const projectIndex = projects.findIndex(
    (project) => project.slug === slug
  );

  const project = projects[projectIndex];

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

  // Backwards compatibility for projects that still have image instead of images
  const gallery =
    project.images?.length > 0
      ? project.images
      : [{ src: project.image, caption: project.title }];

  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];

  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  const showPreviousImage = () => {
    setActiveImage((current) =>
      current === 0 ? gallery.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setActiveImage((current) =>
      current === gallery.length - 1 ? 0 : current + 1
    );
  };

  const currentImage = gallery[activeImage];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d18] text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 top-[600px] h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16">

        {/* Breadcrumb */}
        <div className="mb-12 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>

          <span>/</span>

          <Link to="/portfolio" className="hover:text-blue-400">
            Portfolio
          </Link>

          <span>/</span>

          <span className="text-blue-400">
            {project.title}
          </span>
        </div>

        {/* Project Header */}
        <div className="mb-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              <Sparkles size={14} />
              {project.category}
            </span>

            <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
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

        {/* MULTI-IMAGE GALLERY */}
        <section className="mb-20">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <Images className="text-blue-400" size={22} />

                <h2 className="text-xl font-bold">
                  Project Gallery
                </h2>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Explore images from this project.
              </p>
            </div>

            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-400">
              {activeImage + 1} / {gallery.length} Images
            </span>
          </div>

          {/* Main Image */}
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c1423]">

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="block h-[300px] w-full cursor-zoom-in sm:h-[450px] lg:h-[580px]"
              aria-label="Enlarge project image"
            >
              <img
                key={currentImage.src}
                src={currentImage.src}
                alt={currentImage.caption || project.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
              />
            </button>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Image caption */}
            <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-blue-300">
                  {project.category}
                </p>

                <p className="mt-2 text-lg font-semibold text-white">
                  {currentImage.caption || project.title}
                </p>
              </div>

              <span className="rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-xs text-white backdrop-blur-md">
                Click to enlarge
              </span>
            </div>

            {/* Gallery controls */}
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPreviousImage}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-blue-600"
                >
                  <ChevronLeft size={23} />
                </button>

                <button
                  type="button"
                  onClick={showNextImage}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-blue-600"
                >
                  <ChevronRight size={23} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Gallery */}
          {gallery.length > 1 && (
            <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">

              {gallery.map((item, index) => (
                <button
                  key={`${item.caption}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`group relative h-24 overflow-hidden rounded-xl border-2 transition-all sm:h-28 ${
                    activeImage === index
                      ? "border-blue-500"
                      : "border-white/10 hover:border-white/40"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.caption || `${project.title} image ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className={`absolute inset-0 transition ${
                    activeImage === index
                      ? "bg-blue-500/10"
                      : "bg-black/30 group-hover:bg-transparent"
                  }`} />

                  <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-[10px] text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              ))}

            </div>
          )}

          {/* Image counter */}
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>{currentImage.caption || project.title}</span>
            <span>{gallery.length} project images</span>
          </div>
        </section>

        {/* Lightbox */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-red-500"
            >
              <X size={23} />
            </button>

            <div
              className="relative flex max-h-[90vh] w-full max-w-6xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentImage.src}
                alt={currentImage.caption || project.title}
                className="max-h-[78vh] max-w-full rounded-xl object-contain"
              />

              <div className="mt-5 text-center">
                <p className="font-semibold text-white">
                  {currentImage.caption || project.title}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  {activeImage + 1} of {gallery.length}
                </p>
              </div>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    aria-label="Previous image"
                    className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-blue-600 sm:-left-14"
                  >
                    <ChevronLeft size={25} />
                  </button>

                  <button
                    type="button"
                    onClick={showNextImage}
                    aria-label="Next image"
                    className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-blue-600 sm:-right-14"
                  >
                    <ChevronRight size={25} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* PROJECT INFORMATION */}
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
                <Target size={22} className="text-orange-400" />
                <h3 className="text-xl font-bold">
                  The Challenge
                </h3>
              </div>

              <p className="leading-8 text-gray-400">
                {project.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="mb-10 rounded-2xl border border-blue-500/20 bg-blue-500/[0.06] p-7">
              <div className="mb-4 flex items-center gap-3">
                <Lightbulb size={22} className="text-blue-400" />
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
                  <div key={index} className="flex items-start gap-3">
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

          {/* Sidebar */}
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

            <div className="rounded-2xl border border-white/10 bg-[#0c1423] p-7">
              <h3 className="mb-5 text-xl font-bold">
                Services Involved
              </h3>

              <div className="space-y-4">
                {project.services.map((service) => (
                  <div key={service} className="flex items-center gap-3 text-sm text-gray-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    {service}
                  </div>
                ))}
              </div>
            </div>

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

        {/* Looking Ahead */}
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

        {/* Previous and Next Projects */}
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
                  src={previousProject.images?.[0]?.src || previousProject.image}
                  alt={previousProject.title}
                  className="h-16 w-20 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-blue-400">
                    {previousProject.category}
                  </p>
                  <h3 className="mt-1 font-semibold group-hover:text-blue-400">
                    {previousProject.title}
                  </h3>
                </div>

                <ArrowLeft className="shrink-0 text-gray-500" />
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
                  <h3 className="mt-1 font-semibold group-hover:text-blue-400">
                    {nextProject.title}
                  </h3>
                </div>

                <img
                  src={nextProject.images?.[0]?.src || nextProject.image}
                  alt={nextProject.title}
                  className="h-16 w-20 rounded-xl object-cover"
                />

                <ArrowUpRight className="shrink-0 text-gray-500" />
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
            Let's discuss your next project and create something meaningful together.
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
