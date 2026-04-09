import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Shield,
  Camera,
  Building2,
  Sparkles,
  Users,
  Factory,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ServicesMosaicSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const services = [
  { icon: Shield, label: "Security Guards" },
  { icon: Camera, label: "CCTV & Remote Monitoring" },
  { icon: Building2, label: "Facility Management" },
  { icon: Sparkles, label: "Housekeeping" },
  { icon: Users, label: "Event Security" },
  { icon: Factory, label: "Industrial Security" },
];

const ServicesMosaicSection = ({
  onContactClick,
}: ServicesMosaicSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const tileFRef = useRef<HTMLDivElement>(null);
  const tileGRef = useRef<HTMLDivElement>(null);
  const tileHRef = useRef<HTMLDivElement>(null);
  const tileIRef = useRef<HTMLDivElement>(null);
  const tileJRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const tileF = tileFRef.current;
    const tileG = tileGRef.current;
    const tileH = tileHRef.current;
    const tileI = tileIRef.current;
    const tileJ = tileJRef.current;

    if (!section || !tileF || !tileG || !tileH || !tileI || !tileJ) return;

    const ctx = gsap.context(() => {
      // Smooth entrance animations
      gsap.fromTo(
        [tileF, tileG, tileH, tileI, tileJ],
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

      // Headline word reveal
      const words = tileF.querySelectorAll(".word");
      gsap.fromTo(
        words,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileF,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Services icons stagger
      const serviceItems = tileJ.querySelectorAll(".flex.items-center.gap-2");
      gsap.fromTo(
        serviceItems,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileJ,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleContactClick = () => {
    onContactClick(
      "Explore Our Services",
      "Tell us about your security requirements and we'll provide a customized solution.",
    );
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="min-h-[90vh] bg-sgs-navy z-20 relative"
    >
      <div className="vignette" />

      {/* Tile F - Title Card */}
      <div
        ref={tileFRef}
        className="absolute tile will-change-transform flex flex-col justify-between p-6 md:p-8"
        style={{
          left: "4vw",
          top: "10vh",
          width: "34vw",
          height: "44vh",
        }}
      >
        <div className="accent-block w-12 h-2 top-6 left-6 animate-pulse-glow" />

        <div>
          <h2 className="headline-lg text-sgs-white mb-4">
            <span className="word block">COMPREHENSIVE</span>
            <span className="word block">SECURITY &</span>
            <span className="word block text-sgs-orange">FACILITY</span>
            <span className="word block">SERVICES</span>
          </h2>
          <p className="body-text max-w-sm">
            From manned guarding to smart surveillance and facility care—built
            for businesses, campuses, and critical infrastructure.
          </p>
        </div>

        <button className="btn-secondary w-fit mt-4">
          See All Services
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Tile G - Guard Image */}
      <div
        ref={tileGRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "40vw",
          top: "10vh",
          width: "26vw",
          height: "44vh",
        }}
      >
        <img
          src="/services_guard_patrol.jpg"
          alt="Security Guard Patrol"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/50 via-transparent to-transparent" />
      </div>

      {/* Tile H - Control Room Image */}
      <div
        ref={tileHRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "68vw",
          top: "10vh",
          width: "28vw",
          height: "44vh",
        }}
      >
        <img
          src="/services_control_room.jpg"
          alt="Security Control Room"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/50 via-transparent to-transparent" />
      </div>

      {/* Tile I - Patrol Vehicle Image */}
      <div
        ref={tileIRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "58vh",
          width: "34vw",
          height: "32vh",
        }}
      >
        <img
          src="/services_patrol_vehicle.jpg"
          alt="Security Patrol Vehicle"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/50 via-transparent to-transparent" />
      </div>

      {/* Tile J - Services List */}
      <div
        ref={tileJRef}
        className="absolute tile will-change-transform p-6 md:p-8"
        style={{
          left: "40vw",
          top: "58vh",
          width: "56vw",
          height: "32vh",
        }}
      >
        <div className="accent-block w-8 h-8 top-4 right-4 rounded-full opacity-40 animate-float" />

        <h3 className="text-lg font-heading font-bold text-sgs-white mb-4">
          Core Services
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10 hover:border-sgs-orange/50 transition-all duration-300 group"
            >
              <service.icon className="w-4 h-4 text-sgs-orange group-hover:scale-110 transition-transform" />
              <span className="text-xs text-sgs-gray group-hover:text-sgs-white transition-colors">
                {service.label}
              </span>
            </div>
          ))}
        </div>

        <button onClick={handleContactClick} className="btn-primary text-sm">
          Request Service
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default ServicesMosaicSection;
