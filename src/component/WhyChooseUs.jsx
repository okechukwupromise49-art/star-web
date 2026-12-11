
import {
  ShieldCheck,
  BrainCircuit,
  Code2,
  Users,
  Rocket,
  Headset,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const strengths = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "Technical Competence",
    description:
      "We bring technical knowledge and practical problem-solving together to develop solutions that address real business challenges.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Multi-Disciplinary Expertise",
    description:
      "From software and web development to AI, digital solutions, solar energy and security systems, we work across multiple technology fields.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Quality & Reliability",
    description:
      "We approach every project with attention to detail, structured execution and a commitment to delivering dependable solutions.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Innovation-Driven Thinking",
    description:
      "We embrace modern tools, emerging technologies and creative thinking to help clients stay competitive in a changing world.",
  },
  {
    icon: Users,
    number: "05",
    title: "Client-Centred Approach",
    description:
      "We listen, understand your objectives and develop solutions around your actual needs, priorities and business goals.",
  },
  {
    icon: Headset,
    number: "06",
    title: "Long-Term Partnership",
    description:
      "Our relationship does not have to end at delivery. We value communication, ongoing support and opportunities to improve what we build.",
  },
];

const commitments = [
  "Understanding your needs before proposing solutions",
  "Clear communication throughout project execution",
  "Professional project planning and implementation",
  "Solutions designed around real-world requirements",
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#080d18] text-white py-24 sm:py-28">

      {/* Background Effects */}
      <div className="absolute top-10 -left-40 w-96 h-96 bg-blue-600/[0.09] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-cyan-500/[0.06] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
            <Sparkles size={14} />
            The STARTHERA GROUP Advantage
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-7 leading-tight">
            Why Choose
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              STARTHERA GROUP?
            </span>
          </h2>

          <p className="text-gray-400 mt-6 leading-8 text-sm sm:text-base">
            Competence. Innovation. Execution. We combine technical
            expertise, creative thinking and a commitment to quality
            to deliver solutions that move businesses forward.
          </p>
        </div>

        {/* Main Competency Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">

          <div>
            <span className="text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
              More Than Technology
            </span>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mt-5">
              We have the competence to turn complex ideas into
              <span className="text-blue-400"> meaningful solutions.</span>
            </h3>

            <p className="text-gray-400 leading-8 mt-6 text-sm sm:text-base">
              At STARTHERA GROUP, we believe technology should do more than
              look impressive. It should solve problems, improve
              efficiency and create measurable value.
            </p>

            <p className="text-gray-400 leading-8 mt-4 text-sm sm:text-base">
              Our approach combines technical understanding, strategic
              thinking and practical execution. Whether you need a
              digital product, an intelligent solution, business technology
              or an energy and security system, we focus on delivering
              solutions that serve a real purpose.
            </p>

            <div className="space-y-4 mt-8">
              {commitments.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="text-blue-400 shrink-0 mt-0.5"
                  />
                  <p className="text-gray-300 text-sm leading-6">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 mt-9 text-blue-400 hover:text-cyan-300 font-semibold text-sm transition-colors"
            >
              Discover Our Company
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Visual Capability Panel */}
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-600/10 blur-3xl rounded-full" />

            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#101c31] to-[#080d18] p-7 sm:p-10">

              <div className="flex items-center justify-between mb-10">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-widest">
                    Our Philosophy
                  </p>
                  <h3 className="text-white text-xl font-bold mt-2">
                    Built on Competence
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center">
                  <BrainCircuit className="text-blue-400" size={25} />
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Technical Excellence", width: "95%" },
                  { label: "Innovation & Creativity", width: "90%" },
                  { label: "Problem Solving", width: "92%" },
                  { label: "Client Collaboration", width: "96%" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 text-sm">
                        {item.label}
                      </span>
                      <span className="text-blue-400 text-xs">
                        Our Focus
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        style={{ width: item.width }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-300"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 mt-10">
                <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-5">
                  <Code2 className="text-blue-400 mb-3" size={23} />
                  <h4 className="text-white font-semibold text-sm">
                    Engineering
                  </h4>
                  <p className="text-gray-500 text-xs mt-2">
                    Practical technical solutions
                  </p>
                </div>

                <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-5">
                  <Rocket className="text-cyan-400 mb-3" size={23} />
                  <h4 className="text-white font-semibold text-sm">
                    Innovation
                  </h4>
                  <p className="text-gray-500 text-xs mt-2">
                    Forward-thinking execution
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-white/10 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <p className="text-gray-400 text-xs">
                  Technology with purpose. Solutions with impact.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Six Competency Cards */}
        <div className="mb-12">
          <div className="mb-9">
            <h3 className="text-2xl sm:text-3xl font-bold">
              What Sets Us Apart
            </h3>
            <p className="text-gray-400 text-sm mt-3">
              The principles behind the way we work and deliver solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {strengths.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group relative p-7 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-7">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <Icon size={23} />
                    </div>

                    <span className="text-gray-600 text-sm font-bold">
                      {item.number}
                    </span>
                  </div>

                  <h4 className="text-white text-lg font-bold mb-3">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 text-sm leading-7">
                    {item.description}
                  </p>

                  <div className="w-8 h-0.5 bg-blue-500/50 mt-6 group-hover:w-16 transition-all duration-500" />
                </div>
              );
            })}

          </div>
        </div>

        {/* Final CTA */}
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/15 via-blue-500/[0.06] to-transparent p-8 sm:p-12 mt-20">

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">



            <div className="text-center md:text-left max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Choose competence. Choose innovation.
              </h3>

              <p className="text-gray-400 mt-4 leading-7 text-sm sm:text-base">
                Let's discuss your next project and discover how STARTHERA GROUP
                can help turn your objectives into practical solutions.
              </p>
            </div>

            <Link
              to="/apply"
              className="shrink-0 inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-blue-600/20"
            >
              Work With Us
              <ArrowUpRight size={19} />
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
