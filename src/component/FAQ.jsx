
import { useState } from "react";
import {
  Plus,
  Minus,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const faqs = [
  {
    category: "General",
    question: "What is STARTHERA GROUP and what services do you offer?",
    answer:
      "STARTHERA GROUP is a technology and solutions company focused on helping individuals and businesses grow through innovation. Our services include website and mobile application development, AI and machine learning solutions, digital marketing, graphic design, video production, solar installation, CCTV and security systems.",
  },
  {
    category: "Projects & Services",
    question: "Can STARTHERA GROUP build a custom website or mobile application?",
    answer:
      "Yes. We develop customized websites, web applications and mobile application solutions based on your business goals, audience and requirements. We work with clients from the planning stage through development, testing and deployment.",
  },
  {
    category: "Pricing",
    question: "How much does it cost to work with STARTHERA GROUP?",
    answer:
      "Our pricing depends on the type, complexity and requirements of each project. After understanding your needs, we provide a suitable proposal and quotation before work begins. Contact us for a project assessment.",
  },
  {
    category: "Projects & Services",
    question: "How long does it take to complete a project?",
    answer:
      "Project timelines depend on the scope and complexity of the work. A simple website may take less time than a complex web application or integrated AI solution. We discuss milestones and expected delivery timelines before starting.",
  },
  {
    category: "Payments",
    question: "Do you require payment before starting a project?",
    answer:
      "Our projects follow an agreed payment structure. Depending on the project, an initial deposit may be required before development begins, with the remaining payment tied to agreed milestones or delivery terms. All payment arrangements are communicated clearly in the project agreement.",
  },
  {
    category: "Projects & Services",
    question: "Does STARTHERA GROUP provide AI and automation solutions?",
    answer:
      "Yes. We explore and develop AI-powered solutions, machine learning applications, intelligent automation and AI integrations that help businesses improve workflows, make better use of data and deliver better experiences.",
  },
  {
    category: "Support",
    question: "Will STARTHERA GROUP provide support after project delivery?",
    answer:
      "Yes. We can provide post-delivery support and maintenance based on the support arrangement agreed upon for your project. This may include troubleshooting, updates, improvements and technical assistance.",
  },
  {
    category: "Energy & Security",
    question: "Does STARTHERA GROUP handle solar installation and CCTV projects?",
    answer:
      "Yes. We provide solar energy and CCTV/security system services. Each project begins with understanding the client's requirements and assessing the appropriate solution for the property or business.",
  },
  {
    category: "Working With Us",
    question: "Can startups and small businesses work with STARTHERA GROUP?",
    answer:
      "Absolutely. We welcome individuals, startups, small businesses and established organizations. Our solutions are designed around each client's needs, available budget and growth objectives.",
  },
  {
    category: "Working With Us",
    question: "How do I get started with STARTHERA GROUP?",
    answer:
      "Getting started is simple. Reach out through our contact page, WhatsApp or email. Tell us about your idea or business challenge, and our team will discuss your requirements and the next steps.",
  },
];

const categories = [
  "All Questions",
  "General",
  "Projects & Services",
  "Pricing",
  "Payments",
  "Support",
  "Energy & Security",
  "Working With Us",
];

export function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs =
    activeCategory === "All Questions"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  const whatsappNumber = "2347032177515";

  return (
    <section className="relative overflow-hidden bg-[#080d18] text-white py-24 sm:py-28">

      {/* Background Effects */}
      <div className="absolute top-20 -left-40 w-96 h-96 bg-blue-600/[0.08] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 -right-40 w-96 h-96 bg-cyan-500/[0.06] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
            <Sparkles size={14} />
            FAQ Centre
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-7 leading-tight">
            Frequently Asked
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Questions
            </span>
          </h2>

          <p className="text-gray-400 mt-6 leading-8 text-sm sm:text-base">
            Have questions about our services, pricing or how we work?
            Find answers to some of the most common questions about STARTHERA GROUP.
          </p>
        </div>

        {/* FAQ Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-16">

          {/* Categories */}
          <aside>
            <h3 className="text-white font-semibold mb-5">
              Browse Categories
            </h3>

            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setOpenIndex(0);
                  }}
                  className={`shrink-0 text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "bg-white/[0.03] border border-white/[0.06] text-gray-400 hover:text-white hover:border-blue-500/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Contact Card */}
            <div className="hidden lg:block mt-10 p-6 rounded-2xl bg-gradient-to-br from-blue-600/15 to-transparent border border-blue-500/20">
              <MessageCircle size={25} className="text-blue-400 mb-4" />

              <h4 className="text-white font-semibold">
                Still have questions?
              </h4>

              <p className="text-gray-400 text-sm leading-6 mt-2 mb-5">
                Our team is ready to discuss your project and help you find
                the right solution.
              </p>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 text-sm font-semibold hover:text-blue-300"
              >
                Chat with us
                <ArrowUpRight size={16} />
              </a>
            </div>
          </aside>

          {/* Questions */}
          <div className="space-y-4">

            {filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-blue-500/[0.06] border-blue-500/30"
                      : "bg-white/[0.025] border-white/[0.08] hover:border-white/20"
                  }`}
                >

                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? -1 : index)
                    }
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-5 p-5 sm:p-7 text-left"
                  >
                    <div>
                      <span className="text-blue-400 text-[10px] uppercase tracking-widest font-bold">
                        {faq.category}
                      </span>

                      <h3 className="text-white font-semibold text-sm sm:text-base leading-7 mt-2">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-blue-600 text-white rotate-180"
                          : "bg-white/[0.06] text-gray-400"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={17} />
                      ) : (
                        <Plus size={17} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-7 pb-7 text-gray-400 text-sm leading-8 border-t border-white/[0.06] pt-5">
                        {faq.answer}
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <p className="text-gray-400 text-center py-10">
                No questions found in this category.
              </p>
            )}

          </div>
        </div>

        {/* Mobile Contact Card */}
        <div className="lg:hidden mt-10 p-7 rounded-2xl bg-blue-600/[0.08] border border-blue-500/20 text-center">
          <MessageCircle size={28} className="text-blue-400 mx-auto mb-4" />

          <h3 className="text-white font-semibold text-lg">
            Still have questions?
          </h3>

          <p className="text-gray-400 text-sm mt-3 leading-7">
            Let's talk about your ideas and how we can help.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 text-blue-400 font-semibold text-sm"
          >
            Chat with STARTHERA GROUP
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
