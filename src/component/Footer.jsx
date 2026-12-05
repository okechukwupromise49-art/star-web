export function Footer() {
  return (
    <footer className="bg-[#0a0a0f] text-gray-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h2 className="text-white text-3xl font-bold mb-5">
              Star <span className="text-blue-400">Tech</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              We build modern websites, mobile apps, AI solutions, digital marketing systems, and professional solar installations for growing businesses.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300">
                <i className="fa-brands fa-facebook-f text-sm"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300">
                <i className="fa-brands fa-x-twitter text-sm"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300">
                <i className="fa-brands fa-linkedin-in text-sm"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300">
                <i className="fa-brands fa-instagram text-sm"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="/" className="hover:text-blue-400 transition-colors duration-300">Home</a></li>
              <li><a href="/about" className="hover:text-blue-400 transition-colors duration-300">About Us</a></li>
              <li><a href="/service" className="hover:text-blue-400 transition-colors duration-300">Services</a></li>
              <li><a href="/clients" className="hover:text-blue-400 transition-colors duration-300">Clients</a></li>
              <li><a href="/apply" className="hover:text-blue-400 transition-colors duration-300">Get Started</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li>Web & Mobile Development</li>
              <li>AI Video & Video Editing</li>
              <li>Digital Marketing & Ads</li>
              <li>Email Marketing</li>
              <li>Graphic & Logo Design</li>
              <li>Solar Installation</li>
              <li>CCTV & Security Systems</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot mt-1 text-blue-400"></i>
                <span>Abuja, Nigeria</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-envelope mt-1 text-blue-400"></i>
                <a>okechukwupromise49@gmail.com</a> <span>akinolaeniola693@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-phone mt-1 text-blue-400"></i>
                <span>+234 703 2177 515 </span>
                <span>+234 701 577 0041 </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>
            © {new Date().getFullYear()} Star Tech. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}