import { useState, useEffect } from "react";
import { TESTIMONIALS } from "../data/landingData";
import { Quote, Star, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Testimonial } from "../types";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-scrolling interval
  useEffect(() => {
    const slideInterval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(slideInterval);
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial: Testimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute bottom-0 right-1/10 w-[500px] h-[500px] rounded-full magenta-radial-glow blur-3xl opacity-30 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div id="testimonials-header" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-medium text-xs tracking-wider uppercase mb-4 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            Vocalizing Our Success
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Hear From Our <span className="text-cyber-purple">Graduates</span>
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyber-purple to-cyber-magenta mx-auto rounded-full mt-4" />
        </div>

        {/* Dynamic Interactive Card Carrier */}
        <div className="relative">
          
          {/* Main Showcase Showcase panel */}
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/5 relative flex flex-col items-center sm:items-start text-center sm:text-left gap-8 overflow-hidden min-h-[350px] transition-all duration-300">
            {/* Massive Decore Quote symbol with absolute position */}
            <Quote className="absolute top-10 right-10 w-28 h-28 text-cyber-purple/5 pointer-events-none -scale-110" />

            <div className="flex flex-col sm:flex-row gap-8 items-center w-full">
              {/* Student Portrait Avatar */}
              <div className="relative shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden p-0.5 bg-gradient-to-tr from-cyber-purple via-cyber-magenta to-transparent shadow-lg shadow-cyber-purple/20">
                  <img
                    src={currentTestimonial.avatar}
                    alt={`${currentTestimonial.name} student headshot`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-[14px]"
                  />
                </div>
                {/* Visual badge inside image boundary */}
                <div className="absolute -bottom-2 -right-2 bg-cyber-purple p-1.5 rounded-lg border border-cyber-deep">
                  <Quote className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              {/* Professional Review Copy */}
              <div className="flex-1 flex flex-col justify-center text-left">
                {/* Course Tag */}
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-cyber-glow bg-cyber-purple/10 border border-cyber-purple/20 px-2.5 py-1 rounded-md self-start mb-3">
                  {currentTestimonial.course}
                </span>

                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base text-gray-200 font-light italic leading-relaxed">
                  "{currentTestimonial.text}"
                </p>

                {/* Student Personal Info */}
                <div className="mt-6 pt-5 border-t border-white/5 flex flex-col">
                  <span className="text-base font-bold text-white font-display">
                    {currentTestimonial.name}
                  </span>
                  <span className="text-xs text-cyber-purple mt-0.5">
                    {currentTestimonial.role}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Navigational controls wrapper */}
          <div className="flex items-center justify-between sm:justify-end gap-4 mt-6">
            <div className="flex gap-2.5">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-xl bg-[#180a31] border border-cyber-purple/30 text-cyber-glow hover:text-white hover:border-cyber-purple hover:bg-[#200c42] transition-colors flex items-center justify-center cursor-pointer active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-xl bg-[#180a31] border border-cyber-purple/30 text-cyber-glow hover:text-white hover:border-cyber-purple hover:bg-[#200c42] transition-colors flex items-center justify-center cursor-pointer active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Pagination Bullet nodes */}
            <div className="flex gap-1.5 pt-1.5">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === index ? "w-6 bg-cyber-purple" : "w-1.5 bg-cyber-purple/20"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
