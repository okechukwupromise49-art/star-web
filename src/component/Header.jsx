
import Logo from "../assets/Logo.png";
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/service" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Book Now", path: "/book" },
];

export function Heading() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#080d18]/85 backdrop-blur-2xl">

        {/* Subtle top accent */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-blue-500/70 to-transparent" />

        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* ================= LOGO ================= */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-1 transition-all duration-300 group-hover:border-blue-400/40 group-hover:shadow-lg group-hover:shadow-blue-500/10">
              <img
                src={Logo}
                alt="STARTHERA GROUP"
                className="h-full w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-bold leading-none tracking-tight text-white sm:text-2xl">
                STARTHERA <span className="text-blue-400">GROUP</span>
              </span>

              <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.25em] text-slate-500 sm:text-[9px]">
                Innovation · Technology · Solutions
              </span>
            </div>
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative rounded-lg px-4 py-2.5 text-[13px] font-medium transition-all duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* ================= DESKTOP CTA ================= */}
          <div className="hidden lg:block">
            <Link
              to="/apply"
              className="group inline-flex items-center gap-3 rounded-xl border border-blue-400/20 bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300/40 hover:bg-blue-500 hover:shadow-blue-500/25"
            >
              Let's Talk

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* ================= MOBILE MENU BUTTON ================= */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-all hover:border-blue-400/30 hover:bg-blue-500/10 lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

        {/* ================= MOBILE NAVIGATION ================= */}
        <div
          className={`grid transition-all duration-300 ease-in-out lg:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-white/[0.07] bg-[#080d18]/95 px-5 pb-6 pt-4 sm:px-8">

              {/* Mobile heading */}
              <div className="mb-4 flex items-center gap-2 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                <Sparkles size={13} className="text-blue-400" />
                Navigation
              </div>

              <div className="space-y-1">
                {navItems.map((item, index) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? "border border-blue-400/15 bg-blue-500/10 text-blue-300"
                          : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <span className="text-[10px] text-slate-600">
                            0{index + 1}
                          </span>
                          {item.name}
                        </span>

                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>

              {/* Mobile CTA */}
              <Link
                to="/apply"
                onClick={closeMenu}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-500"
              >
                Start a Project
                <ArrowUpRight size={18} />
              </Link>

              <p className="mt-5 text-center text-[10px] uppercase tracking-[0.2em] text-slate-600">
                STARTHERA GROUP · Building What's Next
              </p>

            </div>
          </div>
        </div>

      </nav>

      {/* Navbar spacing */}
      <div className="h-[78px]" />
    </>
  );
}
