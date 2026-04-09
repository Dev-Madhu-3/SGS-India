import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Building, Trash2, Bug, Wind } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const tags = [
  { icon: Building, label: "Office Cleaning" },
  { icon: Trash2, label: "Waste Management" },
  { icon: Bug, label: "Pest Control" },
  { icon: Wind, label: "Electrical & HVAC Checks" },
];

interface FacilitySectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const FacilitySection = ({ onContactClick }: FacilitySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const tileSRef = useRef<HTMLDivElement>(null);
  const tileTRef = useRef<HTMLDivElement>(null);
  const tileURef = useRef<HTMLDivElement>(null);
  const tileVRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const tileS = tileSRef.current;
    const tileT = tileTRef.current;
    const tileU = tileURef.current;
    const tileV = tileVRef.current;

    if (!section || !tileS || !tileT || !tileU || !tileV) return;

    const ctx = gsap.context(() => {
      // Smooth entrance animations
      gsap.fromTo(
        [tileS, tileT, tileU, tileV],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Tags stagger scale
      const tagItems = tileV.querySelectorAll(".tag-item");
      gsap.fromTo(
        tagItems,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileV,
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
      className="min-h-[90vh] bg-sgs-navy z-50 relative"
    >
      <div className="vignette" />

      {/* Tile S - Housekeeping Image */}
      <div
        ref={tileSRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "10vh",
          width: "44vw",
          height: "56vh",
        }}
      >
        <img
          src="/facility_housekeeping.jpg"
          alt="Housekeeping Services"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sgs-navy/40 via-transparent to-transparent" />
      </div>

      {/* Tile T - Title Card */}
      <div
        ref={tileTRef}
        className="absolute tile will-change-transform flex flex-col justify-between p-6 md:p-8"
        style={{
          left: "50vw",
          top: "10vh",
          width: "46vw",
          height: "56vh",
        }}
      >
        <div className="accent-block w-14 h-2 top-6 right-6 animate-pulse-glow" />
        <div className="accent-block w-6 h-6 bottom-28 right-16 rounded-full opacity-50 animate-float" />

        <div className="mt-auto">
          <p className="micro-label mb-3">Professional Upkeep</p>
          <h2 className="headline-lg text-sgs-white mb-4">
            <span className="block">FACILITY</span>
            <span className="block text-sgs-orange">MANAGEMENT</span>
            <span className="block">&</span>
            <span className="block">HOUSEKEEPING</span>
          </h2>
          <p className="body-text max-w-md mb-6">
            Hygiene, maintenance, and compliance—handled end-to-end so your
            teams can focus on work.
          </p>
          <button
            onClick={() =>
              onContactClick(
                "Facility Management Services",
                "Comprehensive facility care and maintenance solutions.",
                "Facility Management",
              )
            }
            className="btn-primary"
          >
            Book Facility Care
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tile U - Maintenance Image */}
      <div
        ref={tileURef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "70vh",
          width: "44vw",
          height: "20vh",
        }}
      >
        <img
          src="/facility_maintenance.jpg"
          alt="Facility Maintenance"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/60 via-transparent to-transparent" />
      </div>

      {/* Tile V - Service Tags */}
      <div
        ref={tileVRef}
        className="absolute tile will-change-transform p-6"
        style={{
          left: "50vw",
          top: "70vh",
          width: "46vw",
          height: "20vh",
        }}
      >
        <div className="flex flex-wrap gap-2 content-center h-full">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="tag-item flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-sgs-orange/50 hover:bg-sgs-orange/10 transition-all duration-300 cursor-pointer group"
            >
              <tag.icon className="w-4 h-4 text-sgs-orange group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono text-sgs-gray uppercase tracking-wide group-hover:text-sgs-white transition-colors">
                {tag.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitySection;
