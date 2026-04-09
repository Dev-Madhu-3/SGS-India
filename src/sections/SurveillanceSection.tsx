import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Video, Radio, Bell, Cloud } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Video, label: "HD & Night-Vision Cameras" },
  { icon: Radio, label: "Remote Monitoring Center" },
  { icon: Bell, label: "Instant Alert Protocols" },
  { icon: Cloud, label: "Cloud & On-Premise Storage" },
];

interface SurveillanceSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const SurveillanceSection = ({ onContactClick }: SurveillanceSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const tileKRef = useRef<HTMLDivElement>(null);
  const tileLRef = useRef<HTMLDivElement>(null);
  const tileMRef = useRef<HTMLDivElement>(null);
  const tileNRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const tileK = tileKRef.current;
    const tileL = tileLRef.current;
    const tileM = tileMRef.current;
    const tileN = tileNRef.current;

    if (!section || !tileK || !tileL || !tileM || !tileN) return;

    const ctx = gsap.context(() => {
      // Smooth entrance animations
      gsap.fromTo(
        [tileK, tileL, tileM, tileN],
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

      // Bullets stagger reveal
      const bullets = tileN.querySelectorAll(".bullet");
      gsap.fromTo(
        bullets,
        { opacity: 0, x: -15 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileN,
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
      className="min-h-[90vh] bg-sgs-navy z-30 relative"
    >
      <div className="vignette" />

      {/* Tile K - Server Room Image */}
      <div
        ref={tileKRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "10vh",
          width: "44vw",
          height: "56vh",
        }}
      >
        <img
          src="/surveillance_server_room.jpg"
          alt="Server Room"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sgs-navy/40 via-transparent to-transparent" />
      </div>

      {/* Tile L - Title Card */}
      <div
        ref={tileLRef}
        className="absolute tile will-change-transform flex flex-col justify-between p-6 md:p-8"
        style={{
          left: "50vw",
          top: "10vh",
          width: "46vw",
          height: "56vh",
        }}
      >
        <div className="accent-block w-16 h-2 top-6 right-6 animate-pulse-glow" />
        <div className="accent-block w-6 h-6 bottom-24 right-12 rounded-full opacity-50 animate-float" />

        <div className="mt-auto">
          <p className="micro-label mb-3">Technology-Led Protection</p>
          <h2 className="headline-lg text-sgs-white mb-4">
            <span className="block">ADVANCED</span>
            <span className="block text-sgs-orange">SURVEILLANCE</span>
            <span className="block">SYSTEMS</span>
          </h2>
          <p className="body-text max-w-md mb-6">
            24/7 monitoring, real-time alerts, and incident-ready footage—so
            you're never in the dark.
          </p>
          <button
            onClick={() =>
              onContactClick(
                "CCTV & Surveillance Solutions",
                "Get a customized surveillance system for your property.",
                "CCTV & Surveillance",
              )
            }
            className="btn-primary"
          >
            Explore CCTV Solutions
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tile M - Camera Close-up Image */}
      <div
        ref={tileMRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "70vh",
          width: "44vw",
          height: "20vh",
        }}
      >
        <img
          src="/surveillance_camera_closeup.jpg"
          alt="CCTV Camera"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/60 via-transparent to-transparent" />
      </div>

      {/* Tile N - Feature Bullets */}
      <div
        ref={tileNRef}
        className="absolute tile will-change-transform p-6"
        style={{
          left: "50vw",
          top: "70vh",
          width: "46vw",
          height: "20vh",
        }}
      >
        <div className="grid grid-cols-2 gap-3 h-full content-center">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bullet flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="w-8 h-8 rounded-lg bg-sgs-orange/20 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-4 h-4 text-sgs-orange" />
              </div>
              <span className="text-xs font-mono text-sgs-gray uppercase tracking-wide">
                {feature.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SurveillanceSection;
