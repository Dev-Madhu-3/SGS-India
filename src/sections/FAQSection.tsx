import { useRef, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, HelpCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface FAQSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const faqs = [
  {
    question: "What services does SGS India Secure Solutions provide?",
    answer:
      "We provide comprehensive security and facility management services including manned guarding, CCTV surveillance, access control systems, facility maintenance, housekeeping, event security, and emergency response services.",
  },
  {
    question: "Are your security personnel licensed and trained?",
    answer:
      "Yes, all our security personnel are PSARA licensed, undergo extensive training programs, and receive regular refresher training. We conduct background verification and maintain high standards of professionalism.",
  },
  {
    question: "Do you provide 24/7 security services?",
    answer:
      "Absolutely. We offer round-the-clock security services with 24/7 monitoring centers, rapid response teams, and emergency support. Our control rooms are staffed 24/7 to handle any situation.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We serve a wide range of industries including IT companies, residential complexes, hospitals, educational institutions, manufacturing facilities, shopping malls, corporate offices, and event venues.",
  },
  {
    question: "How quickly can you respond to service requests?",
    answer:
      "We typically respond to service inquiries within 24 hours. For emergency situations, our rapid response teams are available 24/7. We also offer same-day assessments for urgent security needs.",
  },
  {
    question: "Do you provide customized security solutions?",
    answer:
      "Yes, we assess each client's specific security requirements and design customized solutions. Every business has unique security needs, and we tailor our services accordingly.",
  },
  {
    question: "What technology do you use for surveillance?",
    answer:
      "We use state-of-the-art CCTV systems, access control systems, intrusion detection, video analytics, and digital reporting platforms. Our systems are integrated with mobile apps for real-time monitoring.",
  },
  {
    question: "How do you ensure quality of service?",
    answer:
      "We maintain quality through regular training, performance monitoring, client feedback systems, and compliance with industry standards. Our quality assurance team conducts regular audits and assessments.",
  },
];

const FAQSection = ({ onContactClick }: FAQSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const faq = faqRef.current;

    if (!section || !title || !faq) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: title,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // FAQ items stagger animation
      const faqElements = faq.querySelectorAll(".faq-item");
      gsap.fromTo(
        faqElements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: faq,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-sgs-navy-light z-[35] relative py-20 md:py-32"
    >
      <div className="vignette" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="accent-block w-16 h-2 bg-sgs-orange mx-auto mb-6 animate-pulse-glow" />
          <p className="micro-label mb-4 text-sgs-orange">
            Frequently Asked Questions
          </p>
          <h2 className="headline-xl text-sgs-white mb-6">
            GOT QUESTIONS?
            <br />
            <span className="text-sgs-orange">WE'VE GOT ANSWERS</span>
          </h2>
          <p className="body-text max-w-2xl mx-auto">
            Find answers to common questions about our security and facility
            management services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div ref={faqRef} className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item tile overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <HelpCircle className="w-6 h-6 text-sgs-orange flex-shrink-0 mt-0.5" />
                    <h3 className="font-heading font-bold text-sgs-white group-hover:text-sgs-orange transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-sgs-gray transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6">
                    <div className="w-full h-px bg-white/10 mb-4" />
                    <p className="text-sgs-gray leading-relaxed pl-10">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <div className="tile p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-heading font-bold text-sgs-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-sgs-gray mb-6">
              Our security experts are here to help. Get personalized answers
              for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() =>
                  onContactClick(
                    "Contact Our Experts",
                    "Get personalized answers for your security needs.",
                  )
                }
                className="btn-primary"
              >
                Contact Our Experts
              </button>
              <button
                onClick={() =>
                  onContactClick(
                    "Schedule a Call",
                    "Book a consultation with our security experts.",
                  )
                }
                className="btn-secondary"
              >
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
