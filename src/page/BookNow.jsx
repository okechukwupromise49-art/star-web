
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*NEW PROJECT ENQUIRY — STARTHERA*

*Client Details*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

*Project Information*
Service: ${formData.service}
Budget: ${formData.budget || "Not specified"}

*Project Description*
${formData.message}

Sent through the STARTHERA website.
    `.trim();

    const whatsappURL = `https://wa.me/2347032177515?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3.5 text-white placeholder:text-gray-600 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-300";

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#070b14] px-5 pb-24 pt-28 text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            <Sparkles size={14} />
            Let's Build Something Great
          </div>

          <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Let's Bring Your
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Vision to Life.
            </span>
          </h1>

          <p className="mx-auto max-w-xl text-base leading-7 text-gray-400 md:text-lg">
            Every great solution starts with a conversation.
            Tell us about your project, and let's explore how
            STARTHERA can help you move forward.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left information panel */}
          <div className="space-y-6">

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-8">

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                Start a Conversation
              </span>

              <h2 className="mt-4 text-2xl font-bold leading-snug">
                Have a project in mind?
                <span className="text-gray-400"> We are ready to listen.</span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Whether you need a digital product, intelligent
                automation, creative solutions, or technical
                infrastructure, our team is ready to discuss
                your requirements.
              </p>

              <div className="mt-8 space-y-5">

                {[
                  {
                    title: "Tell us your idea",
                    desc: "Describe your vision and what you want to achieve.",
                  },
                  {
                    title: "Discuss your requirements",
                    desc: "We'll review your needs and discuss possible solutions.",
                  },
                  {
                    title: "Plan the next steps",
                    desc: "We'll discuss scope, timeline and project expectations.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-sm font-bold text-blue-400">
                      0{index + 1}
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}

              </div>
            </div>

            <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/15 to-cyan-500/5 p-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-500/10 p-3 text-green-400">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">Prefer WhatsApp?</h3>
                  <p className="text-sm text-gray-400">
                    Talk to our team directly.
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/2347032177515"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:border-green-500/40 hover:bg-green-500/10"
              >
                Chat With Us
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="flex items-center gap-3 px-2 text-xs text-gray-500">
              <ShieldCheck size={17} className="text-blue-400" />
              Your project information is used to respond to your enquiry.
            </div>
          </div>

          {/* Booking form */}
          <div className="rounded-3xl border border-white/10 bg-[#0d1422]/90 p-6 shadow-2xl shadow-black/20 md:p-10">

            {submitted ? (
              <div className="py-16 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10 text-green-400">
                  <CheckCircle2 size={34} />
                </div>

                <h2 className="text-2xl font-bold">
                  Your enquiry is ready!
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-400">
                  WhatsApp should have opened with your project
                  details. Please send the message there to
                  complete your enquiry.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:bg-white/5"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold">
                    Project Enquiry
                  </h2>
                  <p className="mt-2 text-sm text-gray-500">
                    Fill in the details below to get started.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234 800 000 0000"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Service Required *</label>
                      <select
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
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Estimated Project Budget
                    </label>

                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Select budget range</option>
                      <option>Under ₦100,000</option>
                      <option>₦100,000 - ₦300,000</option>
                      <option>₦300,000 - ₦700,000</option>
                      <option>₦700,000 - ₦1.5M</option>
                      <option>Above ₦1.5M</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Tell Us About Your Project *
                    </label>

                    <textarea
                      name="message"
                      required
                      minLength={10}
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your project, goals, requirements and any important details..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-500"
                  >
                    Continue to WhatsApp
                    <ArrowRight
                      size={19}
                      className="transition group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-xs leading-6 text-gray-500">
                    By submitting, you agree to be contacted
                    about your project enquiry.
                  </p>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}