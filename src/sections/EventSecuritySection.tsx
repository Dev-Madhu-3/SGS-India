import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  DoorOpen,
  ShoppingBag,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface EventSecuritySectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const capabilities = [
  { icon: DoorOpen, label: "Entry & access control" },
  { icon: ShoppingBag, label: "Bag & badge checks" },
  { icon: ShieldCheck, label: "Perimeter & VIP protection" },
  { icon: AlertTriangle, label: "Emergency evacuation support" },
];

const EventSecuritySection = ({
  onContactClick,
}: EventSecuritySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const tileWRef = useRef<HTMLDivElement>(null);
  const tileXRef = useRef<HTMLDivElement>(null);
  const tileYRef = useRef<HTMLDivElement>(null);
  const tileZRef = useRef<HTMLDivElement>(null);
  const tileAARef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const tileW = tileWRef.current;
    const tileX = tileXRef.current;
    const tileY = tileYRef.current;
    const tileZ = tileZRef.current;
    const tileAA = tileAARef.current;

    if (!section || !tileW || !tileX || !tileY || !tileZ || !tileAA) return;

    const ctx = gsap.context(() => {
      // Smooth entrance animations
      gsap.fromTo(
        [tileW, tileX, tileY, tileZ, tileAA],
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
    }, section);

    return () => ctx.revert();
  }, []);

  const handleContactClick = () => {
    onContactClick(
      "Event Security Services",
      "Professional security for your events and gatherings.",
      "Event Security",
    );
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-[90vh] bg-sgs-navy z-[60] relative"
    >
      <div className="vignette" />

      {/* Tile W - Title Card */}
      <div
        ref={tileWRef}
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
          <p className="micro-label mb-3">High-Energy Protection</p>
          <h2 className="headline-lg text-sgs-white mb-4">
            <span className="block">EVENT</span>
            <span className="block text-sgs-orange">SECURITY</span>
            <span className="block">& CROWD</span>
            <span className="block">CONTROL</span>
          </h2>
          <p className="body-text max-w-sm mb-4">
            Entry management, bag checks, and perimeter control—planned, polite,
            and precise.
          </p>
          <button onClick={handleContactClick} className="btn-secondary">
            Plan Your Event Security
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tile X - Crowd Image */}
      <div
        ref={tileXRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "40vw",
          top: "10vh",
          width: "26vw",
          height: "44vh",
        }}
      >
        <img src="/event_crowd.jpg" alt="Event Crowd" className="image-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/50 via-transparent to-transparent" />
      </div>

      {/* Tile Y - Entry Check Image */}
      <div
        ref={tileYRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "68vw",
          top: "10vh",
          width: "28vw",
          height: "44vh",
        }}
      >
        <img
          src="/event_entry_check.jpg"
          alt="Event Entry Check"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/50 via-transparent to-transparent" />
      </div>

      {/* Tile Z - Event Guard Image */}
      <div
        ref={tileZRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "58vh",
          width: "34vw",
          height: "32vh",
        }}
      >
        <img
          src="/event_guard_profile.jpg"
          alt="Event Security Guard"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/50 via-transparent to-transparent" />
      </div>

      {/* Tile AA - Capabilities */}
      <div
        ref={tileAARef}
        className="absolute tile will-change-transform p-6 md:p-8"
        style={{
          left: "40vw",
          top: "58vh",
          width: "56vw",
          height: "32vh",
        }}
      >
        <div className="accent-block w-6 h-6 top-4 right-4 rounded-full opacity-40 animate-float" />

        <h3 className="text-lg font-heading font-bold text-sgs-white mb-4">
          What We Cover
        </h3>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {capabilities.map((cap, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="w-8 h-8 rounded-lg bg-sgs-orange/20 flex items-center justify-center flex-shrink-0">
                <cap.icon className="w-4 h-4 text-sgs-orange" />
              </div>
              <span className="text-xs font-mono text-sgs-gray uppercase tracking-wide">
                {cap.label}
              </span>
            </div>
          ))}
        </div>

        <button onClick={handleContactClick} className="btn-primary text-sm">
          Get an Event Quote
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default EventSecuritySection;
