import { useState, useEffect } from "react";
import { animate } from "motion";
import { Menu, X, ChevronRight } from "lucide-react";
import cyberwiseLogo from "../assets/images/cyberwise_logo_1781509030679.jpg";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "Home", target: "hero" },
    { label: "About", target: "about-us" },
    { label: "Courses", target: "courses" },
    { label: "Why Us", target: "why-choose-us" },
    { label: "Process", target: "learning-process" },
    { label: "Degree Pathways", target: "degree-pathways" },
    { label: "FAQ", target: "faq" },
    { label: "Contact", target: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection based on section viewports
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.target);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (targetId: string) => {
    setMobileMenuOpen(false);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const offset = 80; // height of Header
      const targetPosition = targetEl.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cyber-deep/80 backdrop-blur-xl border-b border-cyber-purple/20 shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div
          id="header-logo"
          onClick={() => handleScrollTo("hero")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyber-purple to-cyber-magenta p-0.5 shadow-md shadow-cyber-purple/20 transition-transform duration-300 group-hover:scale-110 overflow-hidden">
            <div className="w-full h-full bg-cyber-deep rounded-[10px] flex items-center justify-center overflow-hidden">
              <img
                src={cyberwiseLogo}
                alt="CyberWise Logo"
                className="w-full h-full object-cover rounded-[10px]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Glowing Ring Accent */}
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-cyber-purple to-cyber-magenta opacity-0 group-hover:opacity-45 blur-md transition-opacity duration-300" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display tracking-tight text-white leading-none">
              Cyber<span className="text-cyber-purple">Wise</span>
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] leading-none mt-1">
              Skillversity
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleScrollTo(item.target)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                activeSection === item.target ? "text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
              {activeSection === item.target && (
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyber-purple to-cyber-magenta rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            id="desktop-counseling-cta"
            onClick={() => handleScrollTo("contact")}
            className="cursor-pointer relative overflow-hidden group px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-royal text-white text-sm font-semibold border border-cyber-purple/30 transition-transform active:scale-95 shadow-lg shadow-cyber-purple/10 hover:shadow-cyber-purple/35"
          >
            <span className="relative z-10 flex items-center gap-1.5 transition-colors group-hover:text-white">
              Enroll Now
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-magenta to-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden items-center">
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-cyber-royal/30 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Glassmorphism Overlay) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden absolute top-full left-0 right-0 py-6 px-4 bg-cyber-deep/95 backdrop-blur-2xl border-b border-cyber-purple/20 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300"
        >
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleScrollTo(item.target)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeSection === item.target
                    ? "text-cyber-purple bg-cyber-purple/10"
                    : "text-gray-300 hover:text-white hover:bg-cyber-royal/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            id="mobile-counseling-cta"
            onClick={() => handleScrollTo("contact")}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-magenta text-white font-bold text-center text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
          >
            Book Free Counseling
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
