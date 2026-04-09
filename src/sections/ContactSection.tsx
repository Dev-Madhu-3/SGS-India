import { useRef, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Instagram,
  Facebook,
  Mail as MailIcon,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageTileRef = useRef<HTMLDivElement>(null);
  const formTileRef = useRef<HTMLDivElement>(null);
  const infoRowRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const imageTile = imageTileRef.current;
    const formTile = formTileRef.current;
    const infoRow = infoRowRef.current;

    if (!section || !imageTile || !formTile || !infoRow) return;

    const ctx = gsap.context(() => {
      // Image tile parallax
      gsap.fromTo(
        imageTile,
        { y: 0 },
        {
          y: "-4vh",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      // Form tile slide in
      gsap.fromTo(
        formTile,
        { x: "8vw", opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formTile,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Info columns stagger
      const infoCols = infoRow.querySelectorAll(".info-col");
      gsap.fromTo(
        infoCols,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: infoRow,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        organization: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Bangalore (HQ)",
      lines: [
        "#001, Ground Floor, Survey No. 420,",
        "Green View Glass Factory Layout,",
        "Electronic City, Bangalore – 560 100",
      ],
    },
    {
      icon: Phone,
      title: "Phone",
      lines: ["98455 44238", "Mon - Sat: 9:00 AM - 6:00 PM"],
    },
    {
      icon: Mail,
      title: "Email",
      lines: ["kantharaj.j@gmail.com", "Response within 24 hours"],
    },
    {
      icon: Clock,
      title: "Support",
      lines: ["24/7 Emergency Support", "Always available"],
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-sgs-navy-light z-[70] py-20 md:py-32"
    >
      <div className="vignette" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Top Section - Image + Form */}
        <div className="flex flex-col lg:flex-row gap-6 mb-16">
          {/* Image Tile */}
          <div
            ref={imageTileRef}
            className="lg:w-1/2 rounded-xl overflow-hidden shadow-tile"
          >
            <div className="relative h-64 lg:h-full min-h-[400px]">
              <img
                src="/contact_support_office.jpg"
                alt="Support Office"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-sgs-navy/60 via-transparent to-sgs-navy/40" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="micro-label mb-2 text-sgs-orange">Get In Touch</p>
                <h2 className="headline-lg text-sgs-white">
                  GET A FREE
                  <br />
                  <span className="text-sgs-orange">SECURITY</span>
                  <br />
                  ASSESSMENT
                </h2>
              </div>
            </div>
          </div>

          {/* Form Tile */}
          <div ref={formTileRef} className="lg:w-1/2 tile p-6 md:p-8">
            <p className="body-text mb-6">
              Tell us what you need. We'll respond within 24 hours with a plan
              and pricing.
            </p>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-96">
                <CheckCircle className="w-16 h-16 text-sgs-orange mb-4" />
                <h3 className="text-xl font-heading font-bold text-sgs-white mb-2">
                  Request Submitted!
                </h3>
                <p className="text-sgs-gray text-center">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-sgs-gray uppercase tracking-wide mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none focus:border-sgs-orange transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-sgs-gray uppercase tracking-wide mb-1">
                      Organization
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none focus:border-sgs-orange transition-colors"
                      placeholder="Company Name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-sgs-gray uppercase tracking-wide mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none focus:border-sgs-orange transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-sgs-gray uppercase tracking-wide mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none focus:border-sgs-orange transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-sgs-gray uppercase tracking-wide mb-1">
                    Service Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sgs-white focus:outline-none focus:border-sgs-orange transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-sgs-navy">
                      Select a service
                    </option>
                    <option value="security-guards" className="bg-sgs-navy">
                      Security Guards
                    </option>
                    <option value="cctv" className="bg-sgs-navy">
                      CCTV & Surveillance
                    </option>
                    <option value="facility" className="bg-sgs-navy">
                      Facility Management
                    </option>
                    <option value="housekeeping" className="bg-sgs-navy">
                      Housekeeping
                    </option>
                    <option value="event" className="bg-sgs-navy">
                      Event Security
                    </option>
                    <option value="industrial" className="bg-sgs-navy">
                      Industrial Security
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-sgs-gray uppercase tracking-wide mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none focus:border-sgs-orange transition-colors resize-none"
                    placeholder="Tell us about your security needs..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Submit Request
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Info Row */}
        <div
          ref={infoRowRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="info-col tile p-6 hover:border-sgs-orange/30 transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-sgs-orange/20 flex items-center justify-center mb-4">
                <info.icon className="w-5 h-5 text-sgs-orange" />
              </div>
              <h4 className="text-sm font-heading font-bold text-sgs-white mb-2">
                {info.title}
              </h4>
              {info.lines.map((line, i) => (
                <p key={i} className="text-xs text-sgs-gray">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-sgs-orange flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-sm font-heading font-bold text-sgs-white">
                SGS India Secure Solutions
              </span>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-4">
              <a
                href="mailto:kantharaj.j@gmail.com"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-sgs-orange/20 flex items-center justify-center transition-colors group"
                aria-label="Email us"
              >
                <MailIcon className="w-5 h-5 text-sgs-gray group-hover:text-sgs-orange transition-colors" />
              </a>
              <a
                href="https://instagram.com/sgsindiaservices" // Replace with actual Instagram handle
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-sgs-orange/20 flex items-center justify-center transition-colors group"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-sgs-gray group-hover:text-sgs-orange transition-colors" />
              </a>
              <a
                href="https://facebook.com/sgsindiaservices" // Replace with actual Facebook page
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-sgs-orange/20 flex items-center justify-center transition-colors group"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5 text-sgs-gray group-hover:text-sgs-orange transition-colors" />
              </a>
            </div>

            <p className="text-xs text-sgs-gray">
              © 2026 SGS India Secure Solutions. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-xs text-sgs-gray hover:text-sgs-orange transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs text-sgs-gray hover:text-sgs-orange transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
