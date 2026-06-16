import { STEPS } from "../data/landingData";
import { Sparkles, ArrowRight, ClipboardCheck, Dumbbell, Workflow, FolderGit2, Landmark, Trophy } from "lucide-react";

export default function LearningProcess() {
  // Map step numbers to specialized aesthetic icons for an extra-premium feel
  const getStepIcon = (id: number) => {
    switch (id) {
      case 1:
        return <ClipboardCheck className="w-5 h-5 text-cyber-purple" />;
      case 2:
        return <Dumbbell className="w-5 h-5 text-cyber-magenta" />;
      case 3:
        return <Workflow className="w-5 h-5 text-cyber-purple" />;
      case 4:
        return <FolderGit2 className="w-5 h-5 text-cyber-magenta" />;
      case 5:
        return <Landmark className="w-5 h-5 text-cyber-purple" />;
      case 6:
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyber-purple" />;
    }
  };

  return (
    <section id="learning-process" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-1/4 left-1/10 w-[300px] h-[300px] rounded-full radial-glow blur-3xl opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 animate-in fade-in duration-500">
        
        {/* Section Header */}
        <div id="process-header" className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono font-medium text-xs tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            The Career Blueprint
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Our Learning <span className="text-cyber-purple">Process</span>
          </h2>
          <p className="text-gray-400 mt-3 font-light max-w-xl mx-auto text-sm sm:text-base">
            From complete beginner to high-impact creative and marketing professionals in 6 structured milestones.
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyber-purple to-cyber-magenta mx-auto rounded-full mt-4" />
        </div>

        {/* Dynamic Connected Process Path */}
        <div className="relative">
          {/* Central Connecting Dotted Line (Vertical on desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-0.5 border-l-2 border-dashed border-cyber-purple/20 -translate-x-1/2 z-0" />

          {/* Timeline Milestones Grid */}
          <div className="space-y-12 lg:space-y-20 relative z-10">
            {STEPS.map((step, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.id}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-0 ${
                    isEven ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  {/* Card Content Wing */}
                  <div className="w-full lg:w-[45%]">
                    <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 border border-white/5 relative text-left select-none">
                      {/* Step Badge */}
                      <div className="absolute top-4 right-4 flex items-center gap-2 px-2.5 py-1 rounded-md bg-cyber-purple/15 text-cyber-purple font-mono text-[10px] font-bold tracking-widest uppercase">
                        {getStepIcon(step.id)}
                        <span>Part 0{step.id}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-2 pr-12">
                        {step.title}
                      </h3>
                      <p className="text-gray-300 font-light text-xs sm:text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Node Visual Column */}
                  <div className="hidden lg:flex w-[10%] justify-center items-center relative">
                    {/* Pulsing Central Step Circle */}
                    <div className="w-12 h-12 rounded-full bg-cyber-deep border-4 border-cyber-royal flex items-center justify-center font-display font-black text-sm text-cyber-glow shadow-md shadow-cyber-purple/20 transition-all group duration-300 hover:scale-110 hover:border-cyber-purple">
                      <span>{step.id}</span>
                    </div>
                  </div>

                  {/* Empty Spacer Wing on opposite side */}
                  <div className="hidden lg:block w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
