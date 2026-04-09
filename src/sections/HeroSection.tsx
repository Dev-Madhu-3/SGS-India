import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Phone, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const HeroSection = ({ onContactClick }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const tileARef = useRef<HTMLDivElement>(null);
  const tileBRef = useRef<HTMLDivElement>(null);
  const tileCRef = useRef<HTMLDivElement>(null);
  const tileDRef = useRef<HTMLDivElement>(null);
  const tileERef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const tileA = tileARef.current;
    const tileB = tileBRef.current;
    const tileC = tileCRef.current;
    const tileD = tileDRef.current;
    const tileE = tileERef.current;
    const headline = headlineRef.current;

    if (!section || !tileA || !tileB || !tileC || !tileD || !tileE || !headline)
      return;

    const ctx = gsap.context(() => {
      // Smooth entrance animations
      gsap.fromTo(
        tileA,
        { opacity: 0, scale: 1.05 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileA,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        tileB,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileB,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        tileC,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileC,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        tileD,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileD,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        tileE,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tileE,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Headline word reveal
      const words = headline.querySelectorAll(".word");
      gsap.fromTo(
        words,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headline,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Scroll-driven fade out
      gsap.fromTo(
        [tileA, tileB, tileC, tileD, tileE],
        { opacity: 1 },
        {
          opacity: 0,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      // Simple parallax for hero image
      gsap.fromTo(
        tileA.querySelector("img"),
        { y: 0 },
        {
          y: "-10vh",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    const element = document.querySelector("#services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactClick = () => {
    onContactClick('Get In Touch', 'Ready to secure your business? Let\'s discuss your security needs.');
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-[90vh] bg-sgs-navy z-10 relative"
    >
      {/* Vignette overlay */}
      <div className="vignette" />

      {/* Tile A - Hero Image */}
      <div
        ref={tileARef}
        className="absolute rounded-xl overflow-hidden shadow-tile will-change-transform"
        style={{
          left: "4vw",
          top: "10vh",
          width: "62vw",
          height: "56vh",
        }}
      >
        <img
          src="/hero_guard_closeup.jpg"
          alt="Security Guard"
          className="image-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sgs-navy/60 via-transparent to-transparent" />
      </div>

      {/* Tile B - Headline Block */}
      <div
        ref={tileBRef}
        className="absolute tile will-change-transform flex flex-col justify-between p-6 md:p-8"
        style={{
          left: "68vw",
          top: "10vh",
          width: "28vw",
          height: "56vh",
        }}
      >
        {/* Accent blocks */}
        <div className="accent-block w-16 h-2 top-6 right-6 animate-pulse-glow" />
        <div className="accent-block w-8 h-8 bottom-20 right-8 rounded-full opacity-60 animate-float" />

        <div ref={headlineRef} className="mt-auto">
          <p className="micro-label mb-4">
            Guarding · Surveillance · Facility Management
          </p>
          <h1 className="headline-xl text-sgs-white mb-6">
            <span className="word block">YOUR</span>
            <span className="word block text-sgs-orange">SECURITY</span>
            <span className="word block mt-2">OUR</span>
            <span className="word block">COMMITMENT</span>
          </h1>
          <button onClick={scrollToServices} className="btn-primary">
            Explore Services
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tile C - Logo/Brand */}
      <div
        ref={tileCRef}
        className="absolute tile-dark will-change-transform flex flex-col justify-center items-center p-6"
        style={{
          left: "4vw",
          top: "70vh",
          width: "22vw",
          height: "20vh",
        }}
      >
        <div className="w-16 h-16 rounded-xl bg-sgs-orange flex items-center justify-center mb-3">
          <Shield className="w-10 h-10 text-white" />
        </div>
        <span className="text-2xl font-heading font-bold text-sgs-white">
          SGS
        </span>
        <span className="text-xs font-mono text-sgs-gray uppercase tracking-widest">
          India Secure Solutions
        </span>
      </div>

      {/* Tile D - CTA */}
      <div
        ref={tileDRef}
        className="absolute tile will-change-transform flex flex-col justify-center p-6"
        style={{
          left: "28vw",
          top: "70vh",
          width: "22vw",
          height: "20vh",
        }}
      >
        <button onClick={handleContactClick} className="btn-primary w-full mb-3">
          Request a Quote
        </button>
        <p className="text-xs font-mono text-sgs-gray text-center">
          Response within 24 hours
        </p>
      </div>

      {/* Tile E - Nav */}
      <div
        ref={tileERef}
        className="absolute tile-dark will-change-transform flex flex-col justify-center p-6"
        style={{
          left: "52vw",
          top: "70vh",
          width: "44vw",
          height: "20vh",
        }}
      >
        <div className="flex flex-wrap gap-4 justify-center">
          {["Services", "About", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => {
                const el = document.querySelector(`#${item.toLowerCase()}`);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-4 py-2 text-sm font-medium text-sgs-gray hover:text-sgs-white border border-white/10 hover:border-sgs-orange/50 rounded-lg transition-all duration-300"
            >
              {item}
            </button>
          ))}
          <button
            onClick={handleContactClick}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-sgs-orange border border-sgs-orange/30 rounded-lg hover:bg-sgs-orange/10 transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            98455 44238
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
