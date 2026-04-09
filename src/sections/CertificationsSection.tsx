import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Shield, CheckCircle, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CertificationsSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const certifications = [
  {
    title: "PSARA License",
    description: "Private Security Agency Regulation Act License",
    issuer: "Ministry of Home Affairs, India",
    year: "2024",
    icon: Shield,
    color: "text-blue-400",
  },
  {
    title: "ISO 9001:2015",
    description: "Quality Management Systems Certification",
    issuer: "International Organization for Standardization",
    year: "2023",
    icon: Award,
    color: "text-green-400",
  },
  {
    title: "ISO 45001:2018",
    description: "Occupational Health & Safety Management",
    issuer: "International Organization for Standardization",
    year: "2023",
    icon: CheckCircle,
    color: "text-yellow-400",
  },
  {
    title: "BSI Certification",
    description: "Business Security Industry Certification",
    issuer: "British Standards Institution",
    year: "2024",
    icon: Star,
    color: "text-purple-400",
  },
];

const achievements = [
  "15+ Years of Excellence",
  "500+ Satisfied Clients",
  "1000+ Trained Personnel",
  "24/7 Emergency Response",
  "Modern Technology Integration",
  "Industry Leading Standards",
];

const CertificationsSection = ({
  onContactClick,
}: CertificationsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<HTMLDivElement>(null);
  const achievementsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const certs = certsRef.current;
    const achievements = achievementsRef.current;

    if (!section || !title || !certs || !achievements) return;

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

      // Certifications stagger animation
      const certElements = certs.querySelectorAll(".cert-card");
      gsap.fromTo(
        certElements,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: certs,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Achievements stagger animation
      const achievementElements =
        achievements.querySelectorAll(".achievement-item");
      gsap.fromTo(
        achievementElements,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: achievements,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-sgs-navy z-[45] relative py-20 md:py-32"
    >
      <div className="vignette" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="accent-block w-16 h-2 bg-sgs-orange mx-auto mb-6 animate-pulse-glow" />
          <p className="micro-label mb-4 text-sgs-orange">
            Certifications & Recognition
          </p>
          <h2 className="headline-xl text-sgs-white mb-6">
            TRUSTED &<br />
            <span className="text-sgs-orange">CERTIFIED</span>
          </h2>
          <p className="body-text max-w-2xl mx-auto">
            Our commitment to excellence is validated by industry-leading
            certifications and regulatory compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Certifications */}
          <div ref={certsRef}>
            <h3 className="text-2xl font-heading font-bold text-sgs-white mb-8">
              Industry Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="cert-card tile p-6 hover:border-sgs-orange/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors`}
                    >
                      <cert.icon className={`w-6 h-6 ${cert.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-heading font-bold text-sgs-white mb-1">
                        {cert.title}
                      </h4>
                      <p className="text-sgs-gray text-sm mb-2">
                        {cert.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-sgs-orange">
                          {cert.issuer}
                        </span>
                        <span className="text-xs text-sgs-gray">
                          {cert.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div ref={achievementsRef}>
            <h3 className="text-2xl font-heading font-bold text-sgs-white mb-8">
              Our Achievements
            </h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="achievement-item flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-sgs-orange/30 transition-colors"
                >
                  <CheckCircle className="w-5 h-5 text-sgs-orange flex-shrink-0" />
                  <span className="text-sgs-white font-medium">
                    {achievement}
                  </span>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="mt-8 p-6 bg-sgs-orange/10 border border-sgs-orange/20 rounded-xl">
              <h4 className="font-heading font-bold text-sgs-white mb-2">
                Ready to Partner with Excellence?
              </h4>
              <p className="text-sgs-gray text-sm mb-4">
                Join hundreds of businesses that trust SGS for their security
                needs.
              </p>
              <button
                onClick={() =>
                  onContactClick(
                    "Get Certified Protection",
                    "Partner with a certified security agency for your business needs.",
                  )
                }
                className="btn-primary w-full"
              >
                Get Certified Protection
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
