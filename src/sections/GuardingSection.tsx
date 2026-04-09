import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, UserCheck, ClipboardList, Siren } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { icon: UserCheck, label: "Background-verified personnel" },
  { icon: ClipboardList, label: "Daily shift logs & reporting" },
  { icon: Siren, label: "Emergency response ready" },
];

interface GuardingSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const GuardingSection = ({ onContactClick }: GuardingSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const tileORef = useRef<HTMLDivElement>(null);
  const tilePRef = useRef<HTMLDivElement>(null);
  const tileQRef = useRef<HTMLDivElement>(null);
  const tileRRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const tileO = tileORef.current;
    const tileP = tilePRef.current;
    const tileQ = tileQRef.current;
    const tileR = tileRRef.current;

    if (!section || !tileO || !tileP || !tileQ || !tileR) return;

    const ctx = gsap.context(() => {
      // Smooth entrance animations
      gsap.fromTo(
        [tileO, tileP, tileQ, tileR],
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-[90vh] bg-sgs-navy z-40 relative"
    >
      <div className="vignette" />

      {/* Tile O - Guard Portrait Image */}
      <div
        ref={tileORef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "10vh",
          width: "44vw",
          height: "56vh",
        }}
      >
        <img
          src="/guarding_portrait.jpg"
          alt="Security Guard Portrait"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sgs-navy/40 via-transparent to-transparent" />
      </div>

      {/* Tile P - Title Card */}
      <div
        ref={tilePRef}
        className="absolute tile will-change-transform flex flex-col justify-between p-6 md:p-8"
        style={{
          left: "50vw",
          top: "10vh",
          width: "46vw",
          height: "56vh",
        }}
      >
        <div className="accent-block w-12 h-2 top-6 right-6 animate-pulse-glow" />
        <div className="accent-block w-8 h-8 bottom-32 right-8 rounded-full opacity-40 animate-float" />

        <div className="mt-auto">
          <p className="micro-label mb-3">Human Presence & Trust</p>
          <h2 className="headline-lg text-sgs-white mb-4">
            <span className="block">TRAINED</span>
            <span className="block text-sgs-orange">GUARDS.</span>
            <span className="block">RELIABLE</span>
            <span className="block">PATROLS.</span>
          </h2>
          <p className="body-text max-w-md mb-6">
            Uniformed professionals, verified protocols, and visible deterrence—
            on your site and on schedule.
          </p>
          <button
            onClick={() =>
              onContactClick(
                "Security Guarding Services",
                "Get professional security personnel for your property.",
                "Security Guarding",
              )
            }
            className="btn-primary"
          >
            Hire Security Staff
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tile Q - Night Patrol Image */}
      <div
        ref={tileQRef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "70vh",
          width: "44vw",
          height: "20vh",
        }}
      >
        <img
          src="/guarding_patrol_night.jpg"
          alt="Night Patrol"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/60 via-transparent to-transparent" />
      </div>

      {/* Tile R - Quick Facts */}
      <div
        ref={tileRRef}
        className="absolute tile will-change-transform p-6"
        style={{
          left: "50vw",
          top: "70vh",
          width: "46vw",
          height: "20vh",
        }}
      >
        <div className="flex flex-col justify-center h-full gap-3">
          {facts.map((fact, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="w-8 h-8 rounded-lg bg-sgs-orange/20 flex items-center justify-center flex-shrink-0">
                <fact.icon className="w-4 h-4 text-sgs-orange" />
              </div>
              <span className="text-xs font-mono text-sgs-gray uppercase tracking-wide">
                {fact.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuardingSection;
