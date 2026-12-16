
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Mail,
  Send,
  Clock3,
  BriefcaseBusiness,
  Lightbulb,
  ClipboardCheck,
  MessageCircle,
} from "lucide-react";

const EMAIL_ADDRESS = "starthera7@gmail.com";
const WHATSAPP_NUMBER = "2349049153775";

export function BookNow() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const services = [
    "Web Development",
    "Mobile App Development",
    "Frontend & Backend",
    "AI / Machine Learning",
    "AI Video Creation",
    "Video Editing",
    "Digital Marketing",
    "Ads Management",
    "Email Marketing",
    "Graphic Design",
    "Logo Design",
    "Solar Installation",
    "CCTV Installation",
    "Photocopier Repair",
    "Other / Custom Project",
  ];

  const steps = [
    {
      number: "01",
      title: "Tell us your idea",
      description:
        "Share your vision, goals and the problem you want to solve.",
      icon: Lightbulb,
    },
    {
      number: "02",
      title: "Discuss your requirements",
      description:
        "We'll review your enquiry and explore the right solution.",
      icon: BriefcaseBusiness,
    },
    {
      number: "03",
      title: "Plan the next steps",
      description:
        "We'll discuss the project scope, timeline and expectations.",
      icon: ClipboardCheck,
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Send project enquiry to WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*NEW PROJECT ENQUIRY — STARTHERA*
================================

*CLIENT DETAILS*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

*PROJECT INFORMATION*
Service Required: ${formData.service}
Estimated Budget: ${formData.budget || "Not specified"}

*PROJECT DESCRIPTION*
${formData.message}

================================
Sent through the STARTHERA website.
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#080f1d] px-4 py-4 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-300 hover:border-white/20 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  const labelClass =
    "mb-2.5 block text-sm font-medium text-gray-300";

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#060a13] px-4 pb-24 pt-28 text-white sm:px-6 lg:px-8">

      {/* Background glow effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 top-[35%] h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-indigo-600/10 blur-[120px]" />

      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Page heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.08] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 shadow-lg shadow-blue-500/5">
            <Sparkles size={15} />
            Let's Build Something Great
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your Next Big Idea

            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Starts With A Conversation.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Every great solution starts somewhere. Tell us what
            you're planning, what you want to achieve, and let's
            explore how STARTHERA can help bring it to life.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-500 sm:gap-8">

            <span className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-blue-400" />
              Professional consultation
            </span>

            <span className="flex items-center gap-2">
              <Clock3 size={16} className="text-cyan-400" />
              Clear project discussions
            </span>

          </div>
        </div>

        {/* Main content */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT PANEL */}
          <div className="space-y-6">

            {/* Introduction card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#101a2b] to-[#0a101c] p-7 shadow-2xl shadow-black/20 md:p-9">

              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative">

                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Start a Conversation
                </span>

                <h2 className="mt-5 text-3xl font-bold leading-tight">
                  Have a project
                  <span className="block text-gray-400">
                    in mind?
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  Whether you're a business owner looking to grow,
                  a startup building something new, or an individual
                  with an idea, we're ready to listen.
                </p>

                {/* Process steps */}
                <div className="mt-9 space-y-7">

                  {steps.map((step) => {
                    const Icon = step.icon;

                    return (
                      <div
                        key={step.number}
                        className="group flex gap-4"
                      >

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:border-blue-400/40 group-hover:bg-blue-500/20">
                          <Icon size={21} />
                        </div>

                        <div className="pt-0.5">

                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold tracking-widest text-blue-400">
                              {step.number}
                            </span>

                            <h3 className="text-sm font-semibold text-white">
                              {step.title}
                            </h3>
                          </div>

                          <p className="mt-2 text-sm leading-6 text-gray-500">
                            {step.description}
                          </p>

                        </div>
                      </div>
                    );
                  })}

                </div>
              </div>
            </div>

            {/* Email contact card */}
            <div className="group relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/[0.15] via-[#101a2b] to-cyan-500/[0.07] p-7">

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-500/10 blur-3xl transition duration-500 group-hover:bg-blue-500/20" />

              <div className="relative">

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-400">
                    <Mail size={25} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">
                      Prefer Email?
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      Reach our team directly.
                    </p>
                  </div>

                </div>

                <p className="mt-5 break-all text-sm text-blue-300">
                  {EMAIL_ADDRESS}
                </p>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-500/10"
                >
                  Email Our Team

                  <ArrowUpRight
                    size={19}
                    className="text-blue-400"
                  />
                </a>

              </div>
            </div>

            {/* Privacy note */}
            <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-5 text-xs leading-6 text-gray-500">

              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              <p>
                Your project information is used to respond to
                your enquiry and discuss your requirements.
              </p>

            </div>

          </div>

          {/* RIGHT PANEL - BOOKING FORM */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c1422]/95 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 md:p-10">

            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-blue-500/[0.06] blur-[90px]" />

            <div className="relative">

              {submitted ? (

                /* SUCCESS SCREEN */
                <div className="flex min-h-[600px] flex-col items-center justify-center py-12 text-center">

                  <div className="mb-7 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-green-500/20 bg-green-500/10 text-green-400 shadow-lg shadow-green-500/10">
                    <CheckCircle2 size={45} />
                  </div>

                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-400">
                    WhatsApp Enquiry Prepared
                  </span>

                  <h2 className="mt-5 text-3xl font-bold">
                    You're One Step

                    <span className="block text-blue-400">
                      Closer!
                    </span>
                  </h2>

                  <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
                    WhatsApp should have opened with your project
                    details already prepared. Please review the
                    message and click Send to complete your enquiry.
                  </p>

                  <div className="mt-8 w-full max-w-md rounded-2xl border border-green-500/20 bg-green-500/[0.05] p-5 text-left">

                    <div className="flex items-center gap-3">

                      <MessageCircle
                        className="text-green-400"
                        size={23}
                      />

                      <div>
                        <p className="text-xs text-gray-500">
                          Your enquiry is addressed to
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          +234 904 915 3775
                        </p>
                      </div>

                    </div>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-green-500"
                    >
                      Open WhatsApp Again

                      <ArrowUpRight size={17} />
                    </a>

                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        service: "",
                        budget: "",
                        message: "",
                      });

                      setSubmitted(false);
                    }}
                    className="mt-8 flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-white"
                  >
                    <ArrowRight
                      size={16}
                      className="rotate-180"
                    />

                    Submit Another Enquiry
                  </button>

                </div>

              ) : (

                <>
                  {/* Form heading */}
                  <div className="mb-9">

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                      <Send size={22} />
                    </div>

                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                      Project Consultation
                    </span>

                    <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                      Tell Us About Your Project
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Complete the form below and send your
                      project details directly to our WhatsApp.
                    </p>

                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >

                    {/* Name and email */}
                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>
                        <label
                          htmlFor="name"
                          className={labelClass}
                        >
                          Full Name *
                        </label>

                        <input
                          id="name"
                          type="text"
                          name="name"
                          required
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className={labelClass}
                        >
                          Email Address *
                        </label>

                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className={inputClass}
                        />
                      </div>

                    </div>

                    {/* Phone and service */}
                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>
                        <label
                          htmlFor="phone"
                          className={labelClass}
                        >
                          Phone Number *
                        </label>

                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          required
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+234 800 000 0000"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="service"
                          className={labelClass}
                        >
                          Service Required *
                        </label>

                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className={`${inputClass} appearance-none`}
                        >
                          <option value="" disabled>
                            Select a service
                          </option>

                          {services.map((service) => (
                            <option
                              key={service}
                              value={service}
                            >
                              {service}
                            </option>
                          ))}

                        </select>
                      </div>

                    </div>

                    {/* Budget */}
                    <div>
                      <label
                        htmlFor="budget"
                        className={labelClass}
                      >
                        Estimated Project Budget
                      </label>

                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`${inputClass} appearance-none`}
                      >
                        <option value="">
                          Select budget range
                        </option>

                        <option>Under ₦100,000</option>
                        <option>₦100,000 - ₦300,000</option>
                        <option>₦300,000 - ₦700,000</option>
                        <option>₦700,000 - ₦1.5M</option>
                        <option>Above ₦1.5M</option>
                        <option>Not sure yet</option>

                      </select>

                      <p className="mt-2 text-xs text-gray-600">
                        Not sure about your budget? That's okay.
                        You can discuss it with our team.
                      </p>
                    </div>

                    {/* Project description */}
                    <div>
                      <label
                        htmlFor="message"
                        className={labelClass}
                      >
                        Tell Us About Your Project *
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        required
                        minLength={10}
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your idea, project goals, requirements and what you want us to help you achieve..."
                        className={`${inputClass} resize-none`}
                      />

                      <p className="mt-2 text-xs text-gray-600">
                        Give us enough details to understand
                        what you have in mind.
                      </p>
                    </div>

                    {/* WhatsApp submit button */}
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 px-6 py-4 font-semibold text-white shadow-xl shadow-green-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-green-500/30"
                    >
                      <MessageCircle size={20} />

                      Continue to WhatsApp

                      <ArrowRight
                        size={19}
                        className="transition duration-300 group-hover:translate-x-1"
                      />
                    </button>

                    {/* Form footer */}
                    <div className="flex items-center justify-center gap-2 text-center text-xs leading-6 text-gray-500">

                      <ShieldCheck
                        size={15}
                        className="shrink-0 text-blue-400"
                      />

                      Your information is used to respond to your enquiry.

                    </div>

                  </form>
                </>

              )}

            </div>
          </div>

        </div>

        {/* Bottom section */}
        <div className="mt-16 border-t border-white/[0.07] pt-8 text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-600">
            STARTHERA GROUP
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Innovation · Technology · Solutions
          </p>

          <p className="mt-2 text-xs text-gray-600">
            Building Beyond Boundaries.
          </p>

        </div>

      </div>
    </section>
  );
}

export default BookNow;