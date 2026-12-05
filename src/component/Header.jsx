import Logo from "../assets/Logo.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function Heading() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <img 
              src={Logo} 
              alt="Star Tech Logo" 
              className="w-10 h-10 rounded-xl object-cover" 
            />
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Star <span className="text-blue-400">Tech</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
            <span 
              className="hover:text-white transition cursor-pointer"
              onClick={() => navigate('/')}
            >
              Home
            </span>
            <span 
              className="hover:text-white transition cursor-pointer"
              onClick={() => navigate('/about')}
            >
              About
            </span>
            <span 
              className="hover:text-white transition cursor-pointer"
              onClick={() => navigate('/service')}
            >
              Services
            </span>
            <span 
              className="hover:text-white transition cursor-pointer"
              onClick={() => navigate('/clients')}
            >
              Clients
            </span>
            <span 
              className="hover:text-white transition cursor-pointer"
              onClick={() => navigate('/book')}
            >
              Book Now
            </span>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => navigate("/apply")}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-white focus:outline-none"
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0a0a0f] border-t border-white/10 py-6 px-6">
            <div className="flex flex-col space-y-5 text-lg font-medium text-gray-300">
              <span 
                onClick={() => { navigate('/'); setMenuOpen(false); }} 
                className="hover:text-white cursor-pointer"
              >
                Home
              </span>
              <span 
                onClick={() => { navigate('/about'); setMenuOpen(false); }} 
                className="hover:text-white cursor-pointer"
              >
                About
              </span>
              <span 
                onClick={() => { navigate('/service'); setMenuOpen(false); }} 
                className="hover:text-white cursor-pointer"
              >
                Services
              </span>
              <span 
                onClick={() => { navigate('/clients'); setMenuOpen(false); }} 
                className="hover:text-white cursor-pointer"
              >
                Clients
              </span>
              <span 
                onClick={() => { navigate('/book'); setMenuOpen(false); }} 
                className="hover:text-white cursor-pointer"
              >
                Book Now
              </span>

              <button
                onClick={() => { navigate("/apply"); setMenuOpen(false); }}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-semibold mt-4 transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-20"></div>
    </>
  );
}