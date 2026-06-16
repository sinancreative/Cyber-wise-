import React from "react";
import { STATS } from "../data/landingData";
import { GraduationCap, Briefcase, Smile, MapPin, Sparkles } from "lucide-react";
import { Stat } from "../types";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap: GraduationCap,
  Briefcase: Briefcase,
  Smile: Smile,
  MapPin: MapPin,
};

export default function Statistics() {
  return (
    <section className="relative py-20 bg-[#0e0225] overflow-hidden border-y border-cyber-purple/10">
      {/* Visual background rings */}
      <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Metric Boxes Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {STATS.map((stat: Stat) => {
            const IconComponent = ICON_MAP[stat.iconName] || GraduationCap;
            return (
              <div
                key={stat.id}
                className="flex flex-col items-center justify-center p-6 rounded-2xl bg-cyber-deep/40 border border-cyber-purple/10 hover:border-cyber-purple/25 transition-all duration-300 group select-none relative"
              >
                {/* Floating Icon Decoration */}
                <div className="w-10 h-10 rounded-xl bg-cyber-purple/5 border border-cyber-purple/15 flex items-center justify-center text-cyber-glow group-hover:bg-cyber-purple/10 group-hover:text-white transition-all duration-300 mb-4 scale-95 group-hover:scale-100">
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Animated Stat Value */}
                <div className="text-4xl sm:text-5xl font-black font-display tracking-tight text-white flex items-baseline justify-center">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d8b4fe] to-cyber-purple">
                    {stat.value}
                  </span>
                  <span className="text-cyber-magenta ml-0.5">{stat.suffix}</span>
                </div>

                {/* Stat Label */}
                <p className="text-xs sm:text-sm font-semibold tracking-wider font-mono text-gray-400 uppercase mt-3 group-hover:text-white transition-colors duration-200">
                  {stat.label}
                </p>

                {/* Small indicator light */}
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-cyber-purple/5 opacity-0 group-hover:opacity-100 group-hover:bg-cyber-magenta transition-all duration-300" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
