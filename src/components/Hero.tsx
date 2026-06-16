import { ArrowRight, Sparkles, Video, Globe, Award, ShieldAlert, GraduationCap } from "lucide-react";
import heroImage from "../assets/images/cyberwise_hero_1781505614509.jpg";

export default function Hero() {
  const handleScrollTo = (targetId: string) => {
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const offset = 80;
      const targetPosition = targetEl.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden bg-cyber-deep"
    >
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-[450px] h-[450px] rounded-full radial-glow -translate-y-1/2 blur-2xl z-0" />
      <div className="absolute bottom-1/10 right-1/10 w-[500px] h-[500px] rounded-full magenta-radial-glow blur-3xl z-0" />

      {/* Cyber-Matrix Subtle Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text/Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            {/* Live Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-semibold text-xs tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-cyber-magenta animate-pulse" />
              Perinthalmanna's Premier Skill Institute
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight">
              Future-Ready Skills for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple via-cyber-magenta to-white">
                Real-World
              </span>{" "}
              Careers
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl font-light leading-relaxed">
              CyberWise Skillversity bridges academic learning with industry-demanded skills. Master{" "}
              <span className="text-white font-medium">AI-powered Digital Marketing</span>,{" "}
              <span className="text-white font-medium">Professional Videography</span>,{" "}
              <span className="text-white font-medium">E-Commerce Management</span>, and{" "}
              <span className="text-white font-medium">Spoken English</span> while pursuing UGC-recognized degree pathways.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-2">
              <button
                id="hero-explore-courses-btn"
                onClick={() => handleScrollTo("courses")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-magenta text-white font-semibold text-sm tracking-wide shadow-lg shadow-cyber-purple/30 hover:shadow-cyber-magenta/45 cursor-pointer flex items-center justify-center gap-2 transition-transform duration-200 active:scale-98"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                id="hero-book-counseling-btn"
                onClick={() => handleScrollTo("contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#1d0a3d]/70 hover:bg-[#25104d] text-white border border-cyber-purple/40 hover:border-cyber-purple text-sm font-semibold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                Book Free Counseling
              </button>
            </div>

            {/* Visual Credibility Bar */}
            <div className="grid grid-cols-3 gap-6 sm:gap-8 pt-6 border-t border-white/5 w-full mt-4">
              <div>
                <span className="block text-2xl font-bold text-white font-display">80%</span>
                <span className="block text-xs text-gray-400 mt-1">Practical Labs</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-cyber-purple font-display">UGC</span>
                <span className="block text-xs text-gray-400 mt-1">Degree Pathways</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white font-display">100%</span>
                <span className="block text-xs text-gray-400 mt-1">Placement Aid</span>
              </div>
            </div>
          </div>

          {/* Graphic Visuals Column */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            {/* Main Mockup Container with glowing neon edges */}
            <div className="relative group w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-cyber-purple/35 p-1 bg-[#1a0c33]">
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <img
                  src={heroImage}
                  alt="CyberWise modern educational hub, digital skills and studio gear render"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                />
                
                {/* Subtle Image Vignette Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-deep via-transparent to-transparent opacity-60" />
                
                {/* Visual Label Embedded - Content Creation */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3.5 rounded-xl bg-cyber-deep/80 backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyber-magenta animate-ping" />
                    <div>
                      <p className="text-[11px] font-mono text-gray-400">NEXT GENERATION</p>
                      <p className="text-xs font-semibold text-white">Digital Learning Lab</p>
                    </div>
                  </div>
                  <div className="text-[11px] font-mono text-cyber-purple font-bold">MODE: ACTIVE</div>
                </div>
              </div>

              {/* Outside Glow Ring */}
              <div className="absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-cyber-purple via-cyber-magenta to-transparent opacity-30 group-hover:opacity-60 blur-xl transition-opacity duration-300 -z-10" />
            </div>

            {/* Floating Live Tag Badge 1 - Left Offset */}
            <div className="absolute -left-4 top-10 flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-cyber-deep/90 to-[#1e073c]/90 border border-cyber-purple/40 shadow-xl backdrop-blur-md animate-bounce [animation-duration:6s]">
              <div className="bg-cyber-purple/10 p-1.5 rounded-lg text-cyber-purple">
                <Video className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-mono">Videography</p>
                <p className="text-xs font-semibold text-white leading-none">Creative Studio</p>
              </div>
            </div>

            {/* Floating Live Tag Badge 2 - Right Offset */}
            <div className="absolute -right-4 bottom-14 flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-cyber-deep/90 to-[#1e073c]/90 border border-cyber-magenta/40 shadow-xl backdrop-blur-md animate-bounce [animation-duration:8s]">
              <div className="bg-cyber-magenta/10 p-1.5 rounded-lg text-cyber-magenta">
                <Globe className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-mono">E-Commerce</p>
                <p className="text-xs font-semibold text-white leading-none">Global Launchpad</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
