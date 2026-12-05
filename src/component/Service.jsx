import Solar from "../assets/Solar.jpg";
import Machine from "../assets/Machine.jpg";
import Cctv from "../assets/Cctv.jpg";
import App from "../assets/App.png";
import Ml from "../assets/Ml.jpg";
import Web from "../assets/Web.png";

export function Service() {
  const services = [
    {
      title: "Web Development",
      desc: "Fast, modern, and fully responsive websites built with the latest technologies.",
      img: Web,
    },
    {
      title: "Mobile App Development",
      desc: "Native & cross-platform mobile apps for Android and iOS with excellent UX.",
      img: App,
    },
    {
      title: "Frontend & Backend",
      desc: "Complete full-stack solutions using MERN, React, Node.js and modern APIs.",
      img: Web,
    },
    {
      title: "AI / Machine Learning",
      desc: "Intelligent solutions using AI and ML to automate processes and unlock insights.",
      img: Ml,
    },
    {
      title: "AI Video Creation",
      desc: "High-quality AI-generated videos for marketing, social media, and business use.",
      img: Ml,
    },
    {
      title: "Video Editing",
      desc: "Professional video editing for ads, content, and promotional materials.",
      img: Ml,
    },
    {
      title: "Digital Marketing",
      desc: "Complete digital marketing strategies to grow your brand and reach customers.",
      img: Web,
    },
    {
      title: "Ads Management",
      desc: "Facebook, Instagram, Google Ads campaigns that deliver real results.",
      img: Web,
    },
    {
      title: "Email Marketing",
      desc: "Automated email sequences and campaigns that convert leads into customers.",
      img: Web,
    },
    {
      title: "Graphic Design",
      desc: "Social media graphics, banners, posters and complete visual branding.",
      img: App,
    },
    {
      title: "Logo Design",
      desc: "Memorable and professional logos that build strong brand identity.",
      img: App,
    },
    {
      title: "Solar Installation",
      desc: "Reliable and efficient solar power solutions for homes and businesses.",
      img: Solar,
    },
    {
      title: "CCTV Installation",
      desc: "Professional security camera systems with 24/7 surveillance.",
      img: Cctv,
    },
    {
      title: "Photocopier Repair",
      desc: "Expert maintenance and repair services for photocopiers and printers.",
      img: Machine,
    },
  ];

  return (
    <section className="bg-[#0a0a0f] py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-blue-400">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From development and design to marketing and solar solutions — everything your business needs to grow.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/40 hover:bg-white/[0.07] transition-all duration-300"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>

                <button className="w-full bg-blue-600/90 hover:bg-blue-500 text-white font-medium py-3 rounded-xl transition-all duration-300 text-sm">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-gray-400 mb-6 text-lg">
            Have a custom project in mind?
          </p>
          <button
            onClick={() => (window.location.href = "/apply")}
            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-1"
          >
            Get a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}