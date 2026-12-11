
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  MoveUpRight,
  Menu,
  
} from "lucide-react";

const services = [
  "Web & Mobile Development",
  "AI & Machine Learning",
  "AI Video & Video Editing",
  "Digital Marketing & Ads",
  "Graphic & Logo Design",
  "Solar Installation",
  "CCTV & Security Systems",
];

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/service" },
  { name: "Our Clients", path: "/clients" },
  { name: "Get Started", path: "/apply" },
];

const socialLinks = [
  { name: "Facebook", label: "f", url: "#" },
  { name: "X", label: "𝕏", url: "#" },
  { name: "LinkedIn", label: "in", url: "#" },
  { name: "Instagram", label: "◎", url: "#" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#070b14] text-gray-400 border-t border-white/[0.07]">

      {/* Background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/[0.07] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* CTA Section */}
        <div className="py-16 md:py-20 border-b border-white/[0.08]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">

            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-5">
                <Sparkles size={14} />
                Let's build something remarkable
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
                Have a vision?
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Let's bring it to life.
                </span>
              </h2>

              <p className="text-gray-400 mt-5 max-w-xl leading-7">
                From innovative software and AI solutions to digital growth,
                solar energy and security systems, STARTHERA GROUP is ready to help
                you move forward.
              </p>
            </div>

            <Link
              to="/apply"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1"
            >
              Start a Project
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>
        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-16">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-1 mb-6">
              <span className="text-3xl font-extrabold tracking-tight text-white">
                STARTHERA
              </span>
              <span className="text-3xl font-extrabold tracking-tight text-blue-400">
                GROUP
              </span>
              <span className="text-blue-400 text-2xl">.</span>
            </Link>

            <p className="text-sm leading-7 text-gray-400 max-w-sm">
              Technology, creativity and innovation working together to
              solve real-world problems and help businesses grow.
            </p>

            <div className="flex items-center gap-3 mt-7">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  aria-label={social.name}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-300"
                >
                  <span className="font-bold text-sm">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-7">
              Explore
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm hover:text-blue-400 transition-colors duration-300"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-7">
              What We Do
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-sm hover:text-blue-400 transition-colors duration-300"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-base mb-7">
              Contact Us
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <MapPin size={17} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium mb-1">
                    Location
                  </p>
                  <p className="text-sm leading-6">
                    Abuja, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Mail size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium mb-2">
                    Email Address
                  </p>
                  <a
                    href="mailto:okechukwupromise49@gmail.com"
                    className="block text-sm break-all hover:text-blue-400 transition-colors mb-2"
                  >
                    okechukwupromise49@gmail.com
                  </a>
                  <a
                    href="mailto:akinolaeniola693@gmail.com"
                    className="block text-sm break-all hover:text-blue-400 transition-colors"
                  >
                    akinolaeniola693@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Phone size={17} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium mb-2">
                    Phone Numbers
                  </p>
                  <a
                    href="tel:+2347032177515"
                    className="block text-sm hover:text-blue-400 transition-colors mb-2"
                  >
                    +234 703 2177 515
                  </a>
                  <a
                    href="tel:+2347015770041"
                    className="block text-sm hover:text-blue-400 transition-colors"
                  >
                    +234 701 577 0041
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.08] py-7 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-xs text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} STARTHERA GROUP. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6 text-xs">
            <Link
              to="/privacy"
              className="hover:text-blue-400 transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-blue-400 transition-colors"
            >
              Terms of Service
            </Link>

            <a
              href="#top"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              Back to top
              <MoveUpRight size={14} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
