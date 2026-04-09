import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsSectionProps {
  onContactClick: (title: string, subtitle?: string, service?: string) => void;
}

const testimonials = [
  {
    name: "Rajesh Kumar",
    position: "CEO, TechCorp India",
    company: "TechCorp India Pvt Ltd",
    content:
      "SGS has been our security partner for 3 years. Their professional guards and 24/7 monitoring have given us complete peace of mind. Highly recommended for any business.",
    rating: 5,
    image: "/testimonial_rajesh.jpg",
  },
  {
    name: "Priya Sharma",
    position: "Operations Manager",
    company: "Green Valley Apartments",
    content:
      "Outstanding facility management services. From housekeeping to maintenance, everything is handled professionally. Our residents are very satisfied with the service quality.",
    rating: 5,
    image: "/testimonial_priya.jpg",
  },
  {
    name: "Amit Patel",
    position: "Event Organizer",
    company: "Elite Events Bangalore",
    content:
      "For our corporate events and weddings, SGS provides excellent security personnel. Professional, punctual, and highly trained. They handle crowd management perfectly.",
    rating: 5,
    image: "/testimonial_amit.jpg",
  },
  {
    name: "Dr. Meera Reddy",
    position: "Director",
    company: "City Hospital Bangalore",
    content:
      "Critical infrastructure like hospitals needs reliable security. SGS understands this and provides trained personnel who are also first-aid certified. Excellent service.",
    rating: 5,
    image: "/testimonial_meera.jpg",
  },
];

const TestimonialsSection = ({ onContactClick }: TestimonialsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !cards) return;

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

      // Cards stagger animation
      const cardElements = cards.querySelectorAll(".testimonial-card");
      gsap.fromTo(
        cardElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cards,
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
      className="min-h-screen bg-sgs-navy z-[65] relative py-20 md:py-32"
    >
      <div className="vignette" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="accent-block w-16 h-2 bg-sgs-orange mx-auto mb-6 animate-pulse-glow" />
          <p className="micro-label mb-4 text-sgs-orange">
            Client Testimonials
          </p>
          <h2 className="headline-xl text-sgs-white mb-6">
            TRUSTED BY
            <br />
            <span className="text-sgs-orange">INDUSTRY LEADERS</span>
          </h2>
          <p className="body-text max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients say about
            our security and facility management services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card tile p-6 md:p-8 hover:border-sgs-orange/30 transition-all duration-300 group"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <Quote className="w-8 h-8 text-sgs-orange/40" />
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-sgs-orange text-sgs-orange"
                    />
                  ))}
                </div>
              </div>

              {/* Content */}
              <blockquote className="text-sgs-gray mb-6 leading-relaxed">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-sgs-orange/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sgs-orange font-bold text-sm">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sgs-white text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-sgs-gray">
                    {testimonial.position}
                  </p>
                  <p className="text-xs text-sgs-orange">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-sgs-gray mb-4">
            Ready to join our satisfied clients?
          </p>
          <button
            onClick={() =>
              onContactClick(
                "Get Your Free Quote",
                "Join our satisfied clients with professional security services.",
              )
            }
            className="btn-primary"
          >
            Get Your Free Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
