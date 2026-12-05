import { useNavigate } from "react-router-dom";

export function NavBar() {
  const navigate = useNavigate();

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
        {/* Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#0a0a0f]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-blue-400 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              Star Tech Solar & Dev Solutions
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Digital</span> Experiences
            </h1>

            <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
              From websites & mobile apps to AI video, digital marketing, and professional design — we help small businesses grow with modern technology and creative solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => navigate("/apply")}
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-1"
              >
                Get Started Now
              </button>
              <button
                onClick={() => navigate("/services")}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-2xl text-lg font-medium transition-all duration-300"
              >
                View Services
              </button>
            </div>
          </div>

          {/* Right Side - Service Highlights */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-blue-500/40 transition-all">
              <div className="text-3xl mb-3">💻</div>
              <h3 className="text-white font-semibold">Web & Mobile</h3>
              <p className="text-gray-400 text-sm mt-1">Frontend • Backend • Apps</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-purple-500/40 transition-all mt-8">
              <div className="text-3xl mb-3">🎬</div>
              <h3 className="text-white font-semibold">AI Video</h3>
              <p className="text-gray-400 text-sm mt-1">Creation & Editing</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-pink-500/40 transition-all">
              <div className="text-3xl mb-3">📢</div>
              <h3 className="text-white font-semibold">Digital Marketing</h3>
              <p className="text-gray-400 text-sm mt-1">Ads • Email • Growth</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-yellow-500/40 transition-all mt-8">
              <div className="text-3xl mb-3">🎨</div>
              <h3 className="text-white font-semibold">Design</h3>
              <p className="text-gray-400 text-sm mt-1">Logo • Graphics • UI/UX</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="bg-[#0a0a0f] py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Core <span className="text-blue-400">Services</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Everything you need to grow your business  from development to marketing and design.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Service Cards */}
            {[
              { icon: "🌐", title: "Website Building", desc: "Modern, fast & fully responsive websites" },
              { icon: "📱", title: "Mobile App Development", desc: "iOS & Android apps with clean UI" },
              { icon: "⚙️", title: "Frontend & Backend", desc: "Full-stack development with MERN & more" },
              { icon: "🎬", title: "AI Video Creation", desc: "High-quality AI-generated videos" },
              { icon: "✂️", title: "Video Editing", desc: "Professional editing for ads & content" },
              { icon: "📢", title: "Digital Marketing", desc: "Strategy, campaigns & growth systems" },
              { icon: "💰", title: "Ads Management", desc: "Facebook, Instagram, Google Ads" },
              { icon: "📧", title: "Email Marketing", desc: "Automated email sequences that convert" },
              { icon: "🎨", title: "Graphic Design", desc: "Social media graphics & branding" },
              { icon: "✏️", title: "Logo Design", desc: "Memorable logos that build brand identity" },
              { icon: "☀️", title: "Solar Installation", desc: "Professional solar energy solutions" },
              { icon: "🤖", title: "AI Solutions", desc: "Custom AI tools & automation" },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 p-7 rounded-2xl hover:border-blue-500/40 hover:bg-white/[0.07] transition-all duration-300"
              >
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-[#0a0a0f] py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose <span className="text-blue-400">Star Tech</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-white mb-3">All-in-One Partner</h3>
              <p className="text-gray-400">Development, design, marketing and solar solutions under one roof.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold text-white mb-3">Built for Growth</h3>
              <p className="text-gray-400">We focus on scalable solutions that help small businesses grow faster.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-white mb-3">Results Driven</h3>
              <p className="text-gray-400">Clean design + smart strategy = real business results.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}