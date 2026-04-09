import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Users, Clock, Award, Heart, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface WhyChooseUsSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const reasons = [
  {
    icon: Shield,
    title: "Licensed & Certified",
    description:
      "PSARA licensed security agency with trained and certified personnel meeting industry standards.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Over 15 years of experience in security and facility management across various industries.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description:
      "Round-the-clock monitoring and support with rapid response times for any emergencies.",
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description:
      "Regular training programs, background verification, and performance monitoring for all staff.",
  },
  {
    icon: Zap,
    title: "Technology Integration",
    description:
      "Modern surveillance systems, access control, and digital reporting integrated with traditional security.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Tailored solutions based on your specific security and facility management requirements.",
  },
];

const stats = [
  { number: "500+", label: "Clients Served" },
  { number: "1000+", label: "Security Personnel" },
  { number: "15+", label: "Years Experience" },
  { number: "99%", label: "Client Satisfaction" },
];

const WhyChooseUsSection = ({ onContactClick }: WhyChooseUsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const reasonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const reasons = reasonsRef.current;
    const stats = statsRef.current;

    if (!section || !title || !reasons || !stats) return;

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

      // Reasons stagger animation
      const reasonElements = reasons.querySelectorAll(".reason-card");
      gsap.fromTo(
        reasonElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: reasons,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Stats counter animation
      const statElements = stats.querySelectorAll(".stat-number");
      statElements.forEach((stat) => {
        const target = parseInt(stat.textContent?.replace(/\D/g, "") || "0");
        gsap.fromTo(
          stat,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stats,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-sgs-navy-light z-[55] relative py-20 md:py-32"
    >
      <div className="vignette" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="accent-block w-16 h-2 bg-sgs-orange mx-auto mb-6 animate-pulse-glow" />
          <p className="micro-label mb-4 text-sgs-orange">Why Choose SGS</p>
          <h2 className="headline-xl text-sgs-white mb-6">
            WHY BUSINESSES
            <br />
            <span className="text-sgs-orange">CHOOSE US</span>
          </h2>
          <p className="body-text max-w-2xl mx-auto">
            We combine traditional security expertise with modern technology to
            deliver comprehensive protection and facility management solutions.
          </p>
        </div>

        {/* Reasons Grid */}
        <div
          ref={reasonsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="reason-card tile p-6 hover:border-sgs-orange/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-sgs-orange/20 flex items-center justify-center mb-4 group-hover:bg-sgs-orange/30 transition-colors">
                <reason.icon className="w-6 h-6 text-sgs-orange" />
              </div>
              <h3 className="text-lg font-heading font-bold text-sgs-white mb-3">
                {reason.title}
              </h3>
              <p className="text-sgs-gray leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="bg-sgs-navy rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="group">
                <div className="stat-number text-4xl md:text-5xl font-heading font-bold text-sgs-orange mb-2 group-hover:scale-110 transition-transform">
                  {stat.number}
                </div>
                <p className="text-sgs-gray text-sm uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-sgs-gray mb-4">
            Ready to experience the SGS difference?
          </p>
          <button
            onClick={() =>
              onContactClick(
                "Start Your Security Journey",
                "Experience professional security and facility management services.",
              )
            }
            className="btn-primary"
          >
            Start Your Security Journey
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
