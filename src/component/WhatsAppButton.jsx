
import React from "react";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "2347032177515"; 
  const message = "Hello! I found your portfolio and would love to connect.";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />

      <div className="relative flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-4 text-white shadow-xl shadow-green-500/20 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a]">
        <MessageCircle size={25} strokeWidth={2.5} />

        <span className="font-semibold text-sm">
          Let's Talk
        </span>
      </div>
    </a>
  );
};

export default WhatsAppButton;
