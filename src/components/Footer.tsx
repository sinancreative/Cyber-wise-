import { useState } from "react";
import { GraduationCap, Mail, Phone, MapPin, Instagram, Youtube, Facebook, Linkedin, ArrowUp, X, Sparkles } from "lucide-react";
import cyberwiseLogo from "../assets/images/cyberwise_logo_1781509030679.jpg";

export default function Footer() {
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer id="site-footer" className="relative bg-[#090014] text-gray-400 pt-20 pb-8 border-t border-cyber-purple/10">
      
      {/* Decorative gradient glowing lines */}
      <div className="absolute inset-0 bg-radial-glow opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 select-none">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5 text-left">
          
          {/* Column 1 - Brand Info (Col span 5) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 group cursor-pointer" onClick={handleScrollToTop}>
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyber-purple to-cyber-magenta p-0.5 overflow-hidden">
                <div className="w-full h-full bg-[#090014] rounded-[10px] flex items-center justify-center overflow-hidden">
                  <img
                    src={cyberwiseLogo}
                    alt="CyberWise Logo"
                    className="w-full h-full object-cover rounded-[10px]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <h1 className="text-xl font-bold font-display tracking-tight text-white leading-none">
                Cyber<span className="text-cyber-purple">Wise</span>
              </h1>
            </div>

            <p className="text-sm font-light leading-relaxed text-gray-300">
              "Where Education Meets Industry and Careers Begin"
            </p>
            <p className="text-xs font-light text-gray-400 leading-relaxed max-w-sm">
              CyberWise Skillversity, Perinthalmanna, Kerala, is a next-generation career-focused learning ecosystem combining UGC accredited degree pathways with high-demand tech and creative studio skills.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Instagram, url: "https://instagram.com/cyberwise", label: "Instagram" },
                { icon: Youtube, url: "https://youtube.com/cyberwise", label: "YouTube" },
                { icon: Facebook, url: "https://facebook.com/cyberwise", label: "Facebook" },
                { icon: Linkedin, url: "https://linkedin.com/cyberwise", label: "LinkedIn" },
              ].map((soc, idx) => {
                const IconComp = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-cyber-deep border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyber-purple hover:bg-cyber-royal/30 transition-all active:scale-95"
                    aria-label={soc.label}
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 - Quick links (Col span 3) */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-white font-bold font-display text-sm uppercase tracking-wider">
              Quick Navigation
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm font-light">
              {[
                { label: "Home Base", target: "hero" },
                { label: "About Skillversity", target: "about-us" },
                { label: "Professional Courses", target: "courses" },
                { label: "Our Core Features", target: "why-choose-us" },
                { label: "UGC Path Degrees", target: "degree-pathways" },
                { label: "Interactive FAQ", target: "faq" },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleScrollToSection(link.target)}
                    className="hover:text-cyber-glow transition-colors text-left bg-transparent border-none cursor-pointer p-0"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Quick Contact info (Col span 4) */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-white font-bold font-display text-sm uppercase tracking-wider">
              Campus Coordinates
            </h3>
            <div className="space-y-4 text-xs sm:text-sm font-light">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyber-purple shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Perinthalmanna, Malappuram, Kerala, India - Pin 679322
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-cyber-magenta shrink-0" />
                <span>+91 85903 48905</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyber-purple shrink-0" />
                <span>info@cyberwise.edu.in</span>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => handleScrollToSection("contact")}
                  className="px-4 py-2 text-xs font-mono font-bold tracking-wider uppercase border border-cyber-purple/35 hover:border-cyber-purple text-cyber-glow hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  Book Free Visit &rarr;
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer summary */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono tracking-wide text-gray-500">
          
          {/* Copyright description */}
          <p>© 2026 CyberWise Skillversity. All Rights Reserved.</p>

          {/* Policy interactive tags */}
          <div className="flex items-center gap-6 text-[11px]">
            <button
              onClick={() => setLegalModal("privacy")}
              className="hover:text-cyber-glow transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <button
              onClick={() => setLegalModal("terms")}
              className="hover:text-cyber-glow transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            {/* Scroll back up */}
            <button
              onClick={handleScrollToTop}
              className="font-bold flex items-center gap-1 hover:text-white transition-colors cursor-pointer shrink-0"
              aria-label="Scroll back to top"
            >
              TOP <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

      {/* Legal terms absolute overlay modals */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass-panel max-w-2xl w-full rounded-2xl p-6 sm:p-8 text-left relative flex flex-col gap-5 border border-white/10">
            
            {/* Modal Exit */}
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-cyber-purple" />
              <h4 className="text-lg font-bold font-display text-white">
                {legalModal === "privacy" ? "Privacy & Records Policy" : "Admissions Terms & Conditions"}
              </h4>
            </div>

            {/* Scrollable document box */}
            <div className="text-xs sm:text-sm text-gray-300 font-light space-y-4 max-h-[400px] overflow-y-auto pr-2 leading-relaxed">
              {legalModal === "privacy" ? (
                <>
                  <p className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono text-cyber-purple">Effective Date: June 2026</p>
                  <p>CyberWise Skillversity, Perinthalmanna, Kerala manages your submission coordinates with strict respect to regulatory benchmarks.</p>
                  <h5 className="font-bold text-white mt-4">1. Information Capturing</h5>
                  <p>We process candidate contact phone coordinates, names, email points, and course interest profiles exclusively to customize digital career assessments and guide counselor communications.</p>
                  <h5 className="font-bold text-white mt-4">2. Database Shielding</h5>
                  <p>Our database operates under durable environment encryption rules. No credentials or personal identities are shared with outsourced marketing organizations or third-party marketing brokers.</p>
                  <h5 className="font-bold text-white mt-4">3. Candidates Rights</h5>
                  <p>Students can request complete deletion of their inquiry submissions from our admission registers at any time by mailing info@cyberwise.edu.in.</p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono text-cyber-purple">Academic Year 2026 - 2027</p>
                  <p>By interacting with the CyberWise registration portals and booking free counseling, candidates acknowledge our operational codes:</p>
                  <h5 className="font-bold text-white mt-4">1. Enrolment Eligibility</h5>
                  <p>Pathway programs combined with UGC recognized degrees require standard regulatory school pass certifications. High school certificates must show compliant values from approved boards.</p>
                  <h5 className="font-bold text-white mt-4">2. Studio Operations Access</h5>
                  <p>Advanced videography and creative editing bays represent expensive industrial equipment. Students agree to operate gimbals, lights, and professional cameras under mentor supervisions.</p>
                  <h5 className="font-bold text-white mt-4">3. Career Placements Guidelines</h5>
                  <p>While placement drives are actively supplied, successful career placements depend on student portfolio development, curriculum attendance levels, and successful interview presentation skills.</p>
                </>
              )}
            </div>

            <div className="flex justify-end pt-2 border-t border-white/5">
              <button
                onClick={() => setLegalModal(null)}
                className="px-5 py-2.5 rounded-lg bg-cyber-purple text-white text-xs font-mono font-bold tracking-wider uppercase cursor-pointer"
              >
                Close Document
              </button>
            </div>

          </div>
        </div>
      )}
    </footer>
  );
}
