import { useState } from "react";
import { Sparkles, Send, MessageSquare } from "lucide-react";

const FloatingWhatsApp = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const whatsappNumber = "9876543210";
  const whatsappMessage =
    "Hello! I'm interested in SGS India Secure Solutions security services. Can we discuss my requirements?";

  const handleWhatsAppClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 1000);

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-8 right-8 z-[9999]">
      {/* Outer glow effect */}
      <div
        className={`absolute inset-0 w-20 h-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full blur-xl opacity-60 transition-all duration-500 ${isHovered ? "scale-150 opacity-80" : "scale-100"}`}
      ></div>

      {/* Pulsing rings */}
      <div className="absolute inset-0 w-20 h-20">
        <div className="absolute inset-0 rounded-full border-2 border-green-400 animate-ping opacity-20"></div>
        <div className="absolute inset-0 rounded-full border-2 border-green-500 animate-ping animation-delay-200 opacity-20"></div>
      </div>

      {/* Main button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative w-20 h-20 bg-gradient-to-br from-[#25D366] via-[#128C7E] to-[#075E54] rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center group ${isHovered ? "scale-110 rotate-12" : "scale-100 rotate-0"} ${isClicked ? "animate-bounce" : ""}`}
        aria-label="Contact us on WhatsApp"
      >
        {/* Inner shine effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>

        {/* WhatsApp Logo SVG */}
        <svg
          className="w-12 h-12 text-white relative z-10 drop-shadow-lg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>

        {/* Notification dot */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white animate-pulse flex items-center justify-center">
          <span className="text-white text-xs font-bold">1</span>
        </div>

        {/* Hover effect sparkles */}
        {isHovered && (
          <>
            <Sparkles className="absolute -top-2 -left-2 w-4 h-4 text-yellow-300 animate-ping" />
            <Sparkles className="absolute -bottom-2 -right-2 w-4 h-4 text-yellow-300 animate-ping animation-delay-300" />
            <Sparkles className="absolute -top-2 -right-2 w-3 h-3 text-yellow-300 animate-ping animation-delay-500" />
          </>
        )}
      </button>

      {/* Chat bubble tooltip */}
      <div
        className={`absolute bottom-full right-0 mb-4 transition-all duration-300 ${isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}
      >
        <div className="bg-white rounded-2xl shadow-2xl p-4 min-w-[250px] border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm">
                Need help?
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Chat with our security experts
              </p>
              <div className="flex items-center gap-1 mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600 font-medium">
                  Online now
                </span>
              </div>
            </div>
          </div>

          {/* Chat bubble tail */}
          <div className="absolute bottom-0 right-6 transform translate-y-2">
            <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white"></div>
            <div className="absolute top-0 left-[-8px] w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-gray-100 transform -translate-y-[1px]"></div>
          </div>
        </div>
      </div>

      {/* Floating action buttons */}
      {/* <div
        className={`absolute bottom-24 left-0 flex flex-col gap-3 transition-all duration-500 ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"}`}
      >
        <button className="group flex items-center gap-2 bg-white rounded-full shadow-lg px-4 py-2 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <Send className="w-4 h-4 text-green-600 group-hover:rotate-45 transition-transform duration-300" />
          <span className="text-sm font-medium text-gray-700">
            Quick Message
          </span>
        </button>
      </div> */}
    </div>
  );
};

export default FloatingWhatsApp;
