import { GraduationCap, Award, ShieldCheck, Landmark, Sparkles, CheckCircle2 } from "lucide-react";

export default function DegreePathways() {
  const pathways = [
    {
      title: "Recognized Degrees",
      desc: "Earn valid, UGC-approved Bachelor / Masters credentials accepted for global visa pathways, public sector recruitment, and governmental jobs.",
      icon: ShieldCheck,
      color: "text-cyber-purple",
      bgColor: "bg-cyber-purple/10",
      borderColor: "border-cyber-purple/30",
    },
    {
      title: "Industry Skills",
      desc: "Replace dusty textbook memorization with deep hands-on studio experience, modern software tools, and active business campaigns.",
      icon: Award,
      color: "text-cyber-magenta",
      bgColor: "bg-cyber-magenta/10",
      borderColor: "border-cyber-magenta/30",
    },
    {
      title: "Career Advancement",
      desc: "Enter the job market 3 years ahead of peers. Graduate with a powerful portfolio, live store launches, and verified client testimonials.",
      icon: Sparkles,
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/5",
      borderColor: "border-yellow-400/20",
    },
    {
      title: "Higher Education Opportunities",
      desc: "Qualify directly for top tier corporate MBA admissions, specialized PG diplomas, master degree paths, or studies abroad.",
      icon: Landmark,
      color: "text-cyber-glow",
      bgColor: "bg-cyber-purple/15",
      borderColor: "border-cyber-purple/40",
    },
  ];

  return (
    <section id="degree-pathways" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/10 w-[450px] h-[450px] rounded-full radial-glow -translate-y-1/2 blur-3xl opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-medium text-xs tracking-wider uppercase mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              Dual-Track Ecosystem
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
              UGC Recognized <span className="text-cyber-purple">Academic Programs</span>
            </h2>
            <p className="text-gray-300 mt-4 font-light text-sm sm:text-base leading-relaxed">
              CyberWise Skillversity integrates skill-based education with UGC-recognized degree pathways, enabling students to gain practical expertise alongside accredited academic qualifications. Why compromise when you can achieve both corporate readiness and academic credibility?
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative p-6 rounded-2xl bg-gradient-to-tr from-[#1f0e42] to-cyber-royal/50 border border-cyber-purple/35 text-left max-w-sm shadow-xl shadow-cyber-purple/10">
              <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyber-magenta animate-bounce" />
                The UGC Integration Benefit
              </h3>
              <p className="text-xs text-gray-300 mt-2.5 leading-relaxed font-light">
                Graduates bypass traditional learning blockages. Our dynamic dual enrollment provides absolute regulatory assurance to parents while making sure students acquire practical, world-class professional expertise.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                {[
                  "Valid UGC accredited pathway degrees",
                  "Over 500 hours of core studio practicals",
                  "Accredited by national institutions",
                  "Recognized for major global hiring markets",
                ].map((item, id) => (
                  <div key={id} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyber-purple shrink-0" />
                    <span className="text-[11px] font-medium text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pathway cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {pathways.map((path, idx) => {
            const IconComp = path.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-5 text-left relative overflow-hidden group"
              >
                {/* Accent icon bg */}
                <div className={`w-11 h-11 rounded-xl ${path.bgColor} border ${path.borderColor} flex items-center justify-center ${path.color} transition-all duration-300 group-hover:scale-110`}>
                  <IconComp className="w-5.5 h-5.5" />
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-white group-hover:text-cyber-glow transition-colors duration-200">
                    {path.title}
                  </h3>
                  <p className="text-gray-300 font-light text-xs sm:text-sm leading-relaxed mt-2">
                    {path.desc}
                  </p>
                </div>

                {/* Corner decorative shimmer */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-[#2d0f5c]/40 rotate-45 translate-x-3 -translate-y-3 shrink-0 pointer-events-none group-hover:bg-cyber-purple/20 transition-all duration-300" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
