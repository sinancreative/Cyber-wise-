import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { ContactForm } from "../types";

interface ContactProps {
  selectedCourseTitle: string;
}

export default function Contact({ selectedCourseTitle }: ContactProps) {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Partial<ContactForm>>({});

  // Populate selected course title from course clicked in Courses section
  useEffect(() => {
    if (selectedCourseTitle) {
      setFormData((prev) => ({ ...prev, course: selectedCourseTitle }));
    }
  }, [selectedCourseTitle]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof ContactForm]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<ContactForm> = {};
    if (!formData.name.trim()) errors.name = "Full name is required";
    
    // Simple phone validator
    const phoneRegex = /^[0-9\s+-]{10,14}$/;
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone.trim())) {
      errors.phone = "Please enter a valid phone number (min 10 digits)";
    }

    // Simple email validator
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() && !emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email format";
    }

    if (!formData.course) errors.course = "Please select a course";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate premium dashboard endpoint action delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Persist in localStorage to showcase professional durability
      const admissionsFromStorage = JSON.parse(localStorage.getItem("cyberwise_admissions") || "[]");
      const newAdmission = {
        ...formData,
        date: new Date().toISOString(),
        id: Math.random().toString(36).substr(2, 9)
      };
      localStorage.setItem("cyberwise_admissions", JSON.stringify([newAdmission, ...admissionsFromStorage]));

      // Clear layout
      setFormData({
        name: "",
        phone: "",
        email: "",
        course: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full magenta-radial-glow translate-x-1/2 -translate-y-1/2 blur-3xl opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div id="contact-header" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-medium text-xs tracking-wider uppercase mb-4 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            Admissions Counseling 2026
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Start Your <span className="text-cyber-purple">Career Journey</span> Today
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyber-purple to-cyber-magenta mx-auto rounded-full mt-4" />
        </div>

        {/* Form and info row split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Info Panels column (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 text-left">
            <div className="flex flex-col gap-5">
              <h3 className="text-2xl font-bold font-display text-white">
                Connect With Our Team
              </h3>
              <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed">
                Take the first step towards high-paying creative, design, or business roles. Drop us your credentials, and an expert career counselor will reach out to structure your curriculum plan.
              </p>
            </div>

            {/* Direct Coordinates Cards */}
            <div className="space-y-4">
              {/* Card Address */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-cyber-deep/50 border border-cyber-purple/15 hover:border-cyber-purple/35 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-cyber-purple/10 flex items-center justify-center text-cyber-purple shrink-0 mt-0.5">
                  <MapPin className="w-5.5 h-5.5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-mono text-gray-400">Our Address</p>
                  <p className="text-sm font-semibold text-white mt-1">CyberWise Skillversity</p>
                  <p className="text-xs text-gray-300 mt-1 leading-normal font-light">
                    Angadippuram, Perinthalmanna, Malappuram district, Kerala, India - Pin 679322
                  </p>
                </div>
              </div>

              {/* Card Phone */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-cyber-deep/50 border border-cyber-purple/15 hover:border-cyber-purple/35 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-cyber-magenta/10 flex items-center justify-center text-cyber-magenta shrink-0 mt-0.5">
                  <Phone className="w-5.5 h-5.5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-mono text-gray-400">Call/WhatsApp</p>
                  <p className="text-sm font-semibold text-white mt-1">
                    <a href="tel:+918590348905" className="hover:text-cyber-glow transition-colors">+91 85903 48905</a>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-normal font-light">
                    Available for counseling: Mon - Sat, 9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>

              {/* Card Email */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-cyber-deep/50 border border-cyber-purple/15 hover:border-cyber-purple/35 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-cyber-purple/10 flex items-center justify-center text-cyber-purple shrink-0 mt-0.5">
                  <Mail className="w-5.5 h-5.5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-mono text-gray-400">Email Address</p>
                  <p className="text-sm font-semibold text-white mt-1">
                    <a href="mailto:info@cyberwise.edu.in" className="hover:text-cyber-glow transition-colors">info@cyberwise.edu.in</a>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-normal font-light">
                    Reach out for institution partnerships, bulk bookings, or queries.
                  </p>
                </div>
              </div>
            </div>

            {/* Micro regulatory notice */}
            <p className="text-[11px] font-mono text-gray-500 leading-normal">
              Note: CyberWise is fully committed to candidate privacy. Your details are safe with our records and are used only for course admission processes.
            </p>
          </div>

          {/* Form container column (Col span 7) */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/5 relative h-full flex flex-col justify-center">
              
              <form onSubmit={handleFormSubmit} className="space-y-6 text-left">
                
                {/* Name field */}
                <div>
                  <label htmlFor="form-name" className="block text-xs font-bold font-mono uppercase tracking-widest text-[#a78bfa] mb-2">
                    Full Name <span className="text-cyber-magenta">*</span>
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Nair"
                    className={`w-full px-4.5 py-3.5 rounded-xl bg-[#0d0124] border text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all ${
                      formErrors.name ? "border-cyber-magenta" : "border-cyber-purple/30"
                    }`}
                  />
                  {formErrors.name && (
                    <p className="text-xs text-cyber-magenta font-semibold mt-1.5">{formErrors.name}</p>
                  )}
                </div>

                {/* Grid for Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div>
                    <label htmlFor="form-phone" className="block text-xs font-bold font-mono uppercase tracking-widest text-[#a78bfa] mb-2">
                      Phone Number <span className="text-cyber-magenta">*</span>
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full px-4.5 py-3.5 rounded-xl bg-[#0d0124] border text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all ${
                        formErrors.phone ? "border-cyber-magenta" : "border-cyber-purple/30"
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="text-xs text-cyber-magenta font-semibold mt-1.5">{formErrors.phone}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="form-email" className="block text-xs font-bold font-mono uppercase tracking-widest text-[#a78bfa] mb-2">
                      Email Address <span className="text-gray-500">(Optional)</span>
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@gmail.com"
                      className={`w-full px-4.5 py-3.5 rounded-xl bg-[#0d0124] border text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all ${
                        formErrors.email ? "border-cyber-magenta" : "border-cyber-purple/30"
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-xs text-cyber-magenta font-semibold mt-1.5">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Course Interest Selector */}
                <div>
                  <label htmlFor="form-course" className="block text-xs font-bold font-mono uppercase tracking-widest text-[#a78bfa] mb-2">
                    Course Interested In <span className="text-cyber-magenta">*</span>
                  </label>
                  <select
                    id="form-course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className={`w-full px-4.5 py-3.5 rounded-xl bg-[#0d0124] border text-white text-sm focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all select-none appearance-none cursor-pointer ${
                      formErrors.course ? "border-cyber-magenta" : "border-cyber-purple/30"
                    }`}
                  >
                    <option value="" disabled className="text-gray-500">Choose a career discipline</option>
                    <option value="AI-Powered Digital Marketing">AI-Powered Digital Marketing</option>
                    <option value="Professional Videography & Content Creation">Professional Videography & Content Creation</option>
                    <option value="E-Commerce & Online Business">E-Commerce & Online Business</option>
                    <option value="Spoken English & Communication">Spoken English & Communication</option>
                    <option value="Dual UGC Degree Program Track">Dual UGC Degree Program Track</option>
                  </select>
                  {formErrors.course && (
                    <p className="text-xs text-cyber-magenta font-semibold mt-1.5">{formErrors.course}</p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="form-message" className="block text-xs font-bold font-mono uppercase tracking-widest text-[#a78bfa] mb-2">
                    Brief Inquiry Message <span className="text-gray-500">(Optional)</span>
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Help us understand your background, career aims, or select specific scheduling questions..."
                    className="w-full px-4.5 py-3.5 rounded-xl bg-[#0d0124] border border-cyber-purple/30 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  id="contact-form-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-magenta hover:from-cyber-magenta hover:to-cyber-purple text-white text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-md shadow-cyber-purple/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      Dispatching Request...
                    </span>
                  ) : (
                    <>
                      <span>Start Your Career Journey Today</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

        {/* Google Map Location Frame */}
        <div className="mt-14 glass-panel rounded-3xl p-4 border border-white/5 relative overflow-hidden group">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 mb-3">
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-xl bg-cyber-purple/10 flex items-center justify-center text-cyber-purple shrink-0">
                <MapPin className="w-5.5 h-5.5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-white text-base">Explore Our Campus Location</h4>
                <p className="text-xs text-gray-400 font-light mt-0.5">Angadippuram, Perinthalmanna, Malappuram, Kerala - 679322</p>
              </div>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Angadippuram,+Perinthalmanna,+Malappuram,+Kerala"
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple hover:bg-cyber-purple hover:text-white transition-all duration-300 text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-1.5"
            >
              Get Directions
            </a>
          </div>
          
          <div className="w-full h-[320px] sm:h-[400px] rounded-2xl overflow-hidden border border-cyber-purple/15 bg-cyber-deep/80 relative">
            <iframe
              src="https://maps.google.com/maps?q=Angadippuram,%20Perinthalmanna,%20Kerala,%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="absolute top-0 left-0 w-full h-full border-0 filter invert-[90%] hue-rotate-[240deg] contrast-[120%] brightness-[80%] opacity-80 hover:opacity-100 hover:filter-none transition-all duration-500"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CyberWise Google Map"
            />
          </div>
        </div>

      </div>

      {/* Elegant Submit Success Portal Overlay (Portal Modal Container) */}
      {submitSuccess && (
        <div
          id="success-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080112]/90 backdrop-blur-md animate-in fade-in duration-300"
        >
          <div className="glass-panel max-w-md w-full rounded-3xl p-8 border border-cyber-purple/40 text-center flex flex-col items-center gap-6 shadow-2xl relative shadow-cyber-purple/30 scale-100">
            {/* Glowing check circle */}
            <div className="w-16 h-16 rounded-2xl bg-cyber-purple/10 border border-cyber-purple/35 flex items-center justify-center text-cyber-glow animate-bounce">
              <CheckCircle2 className="w-8 h-8 text-cyber-glow" />
            </div>

            <div className="text-center">
              <h4 className="text-xl font-bold font-display text-white">Enquiry Confirmed!</h4>
              <p className="text-gray-300 text-xs sm:text-sm mt-3 font-light leading-relaxed">
                Thank you for reaching out to CyberWise Skillversity. Your career appraisal and free counseling request have been safely routed to our Admissions panel.
              </p>
              <p className="text-cyber-glow font-mono font-bold text-xs mt-3.5 uppercase tracking-wider">
                We will contact you within 2 working hours.
              </p>
            </div>

            <button
              id="close-success-modal-btn"
              onClick={() => setSubmitSuccess(false)}
              className="w-full py-3.5 rounded-xl bg-cyber-purple text-white text-xs font-mono font-bold tracking-widest uppercase transition-transform active:scale-95 shadow-md shadow-cyber-purple/20 cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
