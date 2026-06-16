import { Target, Eye, Sparkles, MapPin, CheckCircle, GraduationCap } from "lucide-react";

export default function AboutUs() {
  return (
    <section id="about-us" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full radial-glow -translate-x-1/2 -translate-y-1/2 blur-2xl z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div id="about-us-header" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-medium text-xs tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering Modern Kerala
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            About <span className="text-cyber-purple">CyberWise</span> Skillversity
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyber-purple to-cyber-magenta mx-auto rounded-full mt-4" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Main Content Card (Col-Span 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-panel rounded-2xl p-8 sm:p-10 border border-white/5 relative">
            <div className="flex flex-col gap-6">
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                Bridging The Gap Between Tradition & Modern Careers
              </h3>
              
              <div className="space-y-4 text-gray-300 font-light text-sm sm:text-base leading-relaxed">
                <p>
                  CyberWise Skillversity is a next-generation career-focused learning institution dedicated to bridging the gap between traditional academic education and real-world industry opportunities.
                </p>
                <p>
                  We empower students, graduates, entrepreneurs, and working professionals with future-ready skills that align with today's rapidly evolving digital economy.
                </p>
                <p>
                  Our programs combine practical training, live projects, industry mentorship, and hands-on learning experiences to ensure every student becomes industry-ready.
                </p>
              </div>
            </div>

            {/* Micro details with Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 mt-8 border-t border-white/5">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cyber-purple shrink-0" />
                <span className="text-sm font-medium text-gray-200">80% Hands-On Practical Exercises</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cyber-magenta shrink-0" />
                <span className="text-sm font-medium text-gray-200">Premium Professional Photo & Video Studios</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cyber-purple shrink-0" />
                <span className="text-sm font-medium text-gray-200">Expert Practicing Mentors</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cyber-magenta shrink-0" />
                <span className="text-sm font-medium text-gray-200">UGC Accredited Degree Integrations</span>
              </div>
            </div>
          </div>

          {/* Mission & Vision Cards (Col-Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Mission Card */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-8 border border-white/5 flex flex-col gap-5 relative group overflow-hidden flex-1">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-purple group-hover:bg-cyber-purple/20 transition-colors">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#a78bfa]">Our Anchor</h4>
                  <h3 className="text-lg font-bold font-display text-white">Mission</h3>
                </div>
              </div>
              <p className="text-sm text-gray-300 font-light leading-relaxed">
                To transform education by integrating academic excellence with industry-relevant skills, enabling learners to build successful careers in the digital era.
              </p>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-purple/5 to-transparent rounded-bl-full pointer-events-none" />
            </div>

            {/* Vision Card */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-8 border border-white/5 flex flex-col gap-5 relative group overflow-hidden flex-1">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyber-magenta/10 border border-cyber-magenta/20 text-cyber-magenta group-hover:bg-cyber-magenta/20 transition-colors">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-cyber-magenta">Our Horizon</h4>
                  <h3 className="text-lg font-bold font-display text-white">Vision</h3>
                </div>
              </div>
              <p className="text-sm text-gray-300 font-light leading-relaxed">
                To become Kerala's leading skill-based higher education ecosystem where innovation, technology, and practical learning create globally competent professionals.
              </p>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-magenta/10 to-transparent rounded-bl-full pointer-events-none" />
            </div>

          </div>

        </div>

        {/* Location / Campus Node Badge */}
        <div id="about-campus-badge" className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-[#170a2f]/50 border border-cyber-purple/25 backdrop-blur-sm max-w-4xl mx-auto">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-10 h-10 rounded-xl bg-cyber-purple/15 flex items-center justify-center text-cyber-purple">
              <MapPin className="w-5.5 h-5.5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Convenient Campus Location</p>
              <p className="text-xs text-gray-400">Located in the vibrant education hub of Perinthalmanna, Malappuram, Kerala, India.</p>
            </div>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
            }}
            className="px-5 py-2.5 rounded-xl bg-cyber-purple/10 hover:bg-cyber-purple/20 border border-cyber-purple/35 text-xs text-cyber-glow font-mono font-bold tracking-wider uppercase transition-colors shrink-0 cursor-pointer"
          >
            Visit Our Campus
          </button>
        </div>

      </div>
    </section>
  );
}
