import { useState, useEffect, useRef } from "react";
import { X, Send, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  service?: string;
}

const ContactModal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  service,
}: ContactModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    service: service || "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setFormData((prev) => ({ ...prev, service: service || "" }));
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, service]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (
      !/^\+?[\d\s\-()]{10,}$/.test(formData.phone.replace(/\s/g, ""))
    ) {
      newErrors.phone = "Phone number is invalid";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // EmailJS configuration
      const result = await emailjs.send(
        "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          from_phone: formData.phone,
          from_organization: formData.organization,
          service_interest: formData.service,
          message: formData.message,
          to_name: "SGS India Secure Solutions",
          reply_to: formData.email,
        },
        "YOUR_PUBLIC_KEY", // Replace with your EmailJS public key
      );

      if (result.text === "OK") {
        setIsSubmitted(true);
        setTimeout(() => {
          onClose();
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
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      setErrors({ submit: "Failed to send message. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative w-full max-w-lg bg-sgs-navy border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-xl font-heading font-bold text-sgs-white">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-sgs-gray mt-1">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-sgs-gray" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-12">
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <h3 className="text-xl font-heading font-bold text-sgs-white mb-2">
                Message Sent Successfully!
              </h3>
              <p className="text-sgs-gray text-center">
                We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errors.submit && (
                <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <p className="text-sm text-red-400">{errors.submit}</p>
                </div>
              )}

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
                    className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none transition-colors ${
                      errors.name
                        ? "border-red-500/50"
                        : "border-white/10 focus:border-sgs-orange"
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 mt-1">{errors.name}</p>
                  )}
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
                    className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none transition-colors ${
                      errors.email
                        ? "border-red-500/50"
                        : "border-white/10 focus:border-sgs-orange"
                    }`}
                    placeholder="john@company.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400 mt-1">{errors.email}</p>
                  )}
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
                    className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none transition-colors ${
                      errors.phone
                        ? "border-red-500/50"
                        : "border-white/10 focus:border-sgs-orange"
                    }`}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-400 mt-1">{errors.phone}</p>
                  )}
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
                  <option value="assessment" className="bg-sgs-navy">
                    Security Assessment
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-sgs-gray uppercase tracking-wide mb-1">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-sgs-white placeholder-sgs-gray/50 focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? "border-red-500/50"
                      : "border-white/10 focus:border-sgs-orange"
                  }`}
                  placeholder="Tell us about your security needs..."
                />
                {errors.message && (
                  <p className="text-xs text-red-400 mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
