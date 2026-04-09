import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navigation from "./components/Navigation";
import ContactModal from "./components/ContactModal";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import HeroSection from "./sections/HeroSection";
import ServicesMosaicSection from "./sections/ServicesMosaicSection";
import SurveillanceSection from "./sections/SurveillanceSection";
import GuardingSection from "./sections/GuardingSection";
import FacilitySection from "./sections/FacilitySection";
import EventSecuritySection from "./sections/EventSecuritySection";
import TestimonialsSection from "./sections/TestimonialsSection";
import WhyChooseUsSection from "./sections/WhyChooseUsSection";
import CertificationsSection from "./sections/CertificationsSection";
import FAQSection from "./sections/FAQSection";
import ContactSection from "./sections/ContactSection";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [contactModal, setContactModal] = useState({
    isOpen: false,
    title: "",
    subtitle: "",
    service: "",
  });

  const openContactModal = (
    title: string,
    subtitle?: string,
    service?: string,
  ) => {
    setContactModal({
      isOpen: true,
      title,
      subtitle: subtitle || "",
      service: service || "",
    });
  };

  const closeContactModal = () => {
    setContactModal({
      isOpen: false,
      title: "",
      subtitle: "",
      service: "",
    });
  };

  useEffect(() => {
    // Simplified: no complex snapping to avoid performance issues
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-sgs-navy min-h-screen">
      {/* Removed grain overlay for better performance */}

      {/* Navigation */}
      <Navigation
        onContactClick={() =>
          openContactModal(
            "Get In Touch",
            "Ready to secure your business? Let's discuss your security needs.",
          )
        }
      />

      {/* Contact Modal */}
      <ContactModal
        isOpen={contactModal.isOpen}
        onClose={closeContactModal}
        title={contactModal.title}
        subtitle={contactModal.subtitle || ""}
        service={contactModal.service || ""}
      />

      {/* Main content */}
      <main className="relative">
        <HeroSection onContactClick={openContactModal} />
        <ServicesMosaicSection onContactClick={openContactModal} />
        <SurveillanceSection onContactClick={openContactModal} />
        <GuardingSection onContactClick={openContactModal} />
        <FacilitySection onContactClick={openContactModal} />
        <EventSecuritySection onContactClick={openContactModal} />
        <TestimonialsSection onContactClick={openContactModal} />
        <WhyChooseUsSection onContactClick={openContactModal} />
        <CertificationsSection onContactClick={openContactModal} />
        <FAQSection onContactClick={openContactModal} />
        <ContactSection />
      </main>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
