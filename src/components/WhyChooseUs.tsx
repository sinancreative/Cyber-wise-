import React from "react";
import { FEATURES } from "../data/landingData";
import {
  BookOpen,
  Cpu,
  Layers,
  Compass,
  Users,
  Briefcase,
  TrendingUp,
  Award,
  FileSpreadsheet,
  Lightbulb,
  GraduationCap,
  Sparkles
} from "lucide-react";

// Statically map icon keys to Lucide SVG vectors
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen: BookOpen,
  Cpu: Cpu,
  Layers: Layers,
  Compass: Compass,
  Users: Users,
  Briefcase: Briefcase,
  TrendingUp: TrendingUp,
  Award: Award,
  FileSpreadsheet: FileSpreadsheet,
  Lightbulb: Lightbulb,
  GraduationCap: GraduationCap,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Glow decorative balls */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full radial-glow -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Header */}
        <div id="why-choose-us-header" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-medium text-xs tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Why Choose Our Ecosystem
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Designed for <span className="text-cyber-purple">Market Domination</span>
          </h2>
          <p className="text-gray-400 mt-3 font-light max-w-xl mx-auto text-sm sm:text-base">
            We abandon outdated exams. We build skills, launch physical portfolios, and engineer actual careers.
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyber-purple to-cyber-magenta mx-auto rounded-full mt-4" />
        </div>

        {/* Dynamic Bento-Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {FEATURES.map((feat) => {
            const IconComponent = ICON_MAP[feat.iconName] || BookOpen;
            return (
              <div
                key={feat.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 border border-white/5 flex flex-col gap-4 relative group overflow-hidden"
              >
                {/* Glowing Corner Decor */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-cyber-purple/5 to-transparent rounded-bl-full pointer-events-none group-hover:from-cyber-purple/15 transition-all duration-300" />

                {/* Icon Circle Base */}
                <div className="w-12 h-12 rounded-xl bg-cyber-purple/10 border border-cyber-purple/20 flex items-center justify-center text-cyber-purple group-hover:bg-cyber-purple/20 group-hover:text-white transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Feature Description text */}
                <div className="text-left flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold font-display text-white group-hover:text-cyber-glow transition-colors duration-200">
                      {feat.title}
                    </h3>
                    <p className="text-gray-300 font-light text-xs sm:text-sm mt-2 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>

                {/* Subtle bottom indicator stripe */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-purple via-cyber-magenta to-cyber-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
