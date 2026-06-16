import { useState } from "react";
import { FAQS } from "../data/landingData";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1"); // Default open first FAQ

  const toggleFAQ = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section id="faq" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Visual neon circles */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full radial-glow -translate-x-1/2 blur-3xl opacity-35 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div id="faq-header" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-medium text-xs tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Curriculum Intel & Support
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Frequently Asked <span className="text-cyber-purple">Questions</span>
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyber-purple to-cyber-magenta mx-auto rounded-full mt-4" />
        </div>

        {/* Accordion Layout Container */}
        <div className="space-y-4">
          {FAQS.map((faq: FAQItem) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#1d0d3d]/50 border-cyber-purple/45 shadow-lg shadow-cyber-purple/5"
                    : "bg-cyber-deep/60 border-white/5 hover:border-cyber-purple/20"
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between px-6 py-5 sm:px-8 sm:py-6 text-left text-white font-bold text-sm sm:text-base cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3.5 select-none pr-8">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-300 ${isOpen ? "bg-cyber-magenta scale-125 animate-pulse" : "bg-cyber-purple"}`} />
                    {faq.question}
                  </span>
                  
                  {/* Icon rotation animation */}
                  <span className={`p-1.5 rounded-lg bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-glow transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180 text-white border-cyber-purple/40" : ""}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Collapsible Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] border-t border-white/5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 py-5 sm:px-8 sm:py-6 text-sm text-gray-300 font-light leading-relaxed text-left">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div id="faq-help-box" className="mt-12 text-center p-6 border border-cyber-purple/15 rounded-xl bg-cyber-deep/40 backdrop-blur-sm max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm text-gray-400">
            Still have some unresolved questions? Ask us directly in our counselor section below!
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
            }}
            className="text-cyber-glow hover:text-white font-bold font-mono uppercase text-xs tracking-wider mt-2 bg-transparent border-0 cursor-pointer inline-flex items-center gap-1 transition-colors"
          >
            Direct Counseling Enquiries &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
