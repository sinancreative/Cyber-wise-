import { useState } from "react";
import { COURSES } from "../data/landingData";
import { Clock, BookOpen, Layers, CheckCircle2, ChevronDown, ChevronUp, Sparkles, ArrowRight } from "lucide-react";
import { Course } from "../types";

interface CoursesProps {
  onSelectCourse: (courseId: string) => void;
}

export default function Courses({ onSelectCourse }: CoursesProps) {
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const toggleSyllabus = (id: string) => {
    if (expandedCourse === id) {
      setExpandedCourse(null);
    } else {
      setExpandedCourse(id);
    }
  };

  const handleEnquire = (courseTitle: string) => {
    onSelectCourse(courseTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      const offset = 80;
      window.scrollTo({
        top: contactEl.offsetTop - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="courses" className="relative py-24 bg-cyber-deep overflow-hidden">
      {/* Dynamic Glowing Accents */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full radial-glow translate-x-1/3 blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full magenta-radial-glow -translate-x-1/3 blur-3xl opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div id="courses-header" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-magenta/10 border border-cyber-magenta/30 text-cyber-magenta font-mono font-medium text-xs tracking-wider uppercase mb-4 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Career Programs
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            High-Impact <span className="text-cyber-purple">Professional</span> Pathways
          </h2>
          <p className="text-gray-400 mt-3 font-light max-w-xl mx-auto text-sm sm:text-base">
            Handpicked skill tracks integrated with industry standards to make you immediately hireable.
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyber-purple via-cyber-magenta to-cyber-purple mx-auto rounded-full mt-4" />
        </div>

        {/* Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {COURSES.map((course: Course) => (
            <div
              key={course.id}
              className="glass-panel rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-cyber-purple/30 group flex flex-col justify-between"
            >
              {/* Card Image banner with overlay */}
              <div className="relative w-full h-48 sm:h-56 bg-cyber-royal/20 overflow-hidden">
                <img
                  src={course.image}
                  alt={`${course.title} premium illustrative artwork`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150232] via-[#150232]/30 to-transparent" />
                
                {/* Visual Category Badge */}
                <span className="absolute top-4 left-4 inline-flex px-2.5 py-1 rounded-md bg-cyber-deep/80 backdrop-blur-md border border-white/10 text-[11px] font-mono font-bold uppercase tracking-wider text-cyber-glow">
                  {course.category}
                </span>

                {/* Duration & Mode overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#080014]/65 backdrop-blur-sm border border-white/5 text-xs text-white">
                    <Clock className="w-3.5 h-3.5 text-cyber-purple" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#080014]/65 backdrop-blur-sm border border-white/5 text-xs text-white">
                    <BookOpen className="w-3.5 h-3.5 text-cyber-magenta" />
                    <span>{course.mode}</span>
                  </div>
                </div>
              </div>

              {/* Card Contents */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-cyber-purple transition-colors duration-200">
                    {course.title}
                  </h3>
                  <p className="text-gray-300 font-light text-sm mt-3 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Highlights Bullet Badges */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {course.features.map((feat, index) => (
                      <span
                        key={index}
                        className="text-[10px] font-semibold tracking-wider font-mono text-gray-400 bg-cyber-royal/20 border border-cyber-purple/15 rounded-md px-2 py-1 uppercase"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Syllabus Section */}
                  <div className="mt-6 pt-5 border-t border-white/5">
                    <button
                      onClick={() => toggleSyllabus(course.id)}
                      className="w-full flex items-center justify-between text-left text-sm font-semibold text-cyber-glow hover:text-white transition-colors cursor-pointer py-1"
                    >
                      <span className="flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        Explore Syllabus Curriculum
                      </span>
                      {expandedCourse === course.id ? (
                        <ChevronUp className="w-4 h-4 text-cyber-purple" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-cyber-purple animate-bounce" />
                      )}
                    </button>

                    {expandedCourse === course.id && (
                      <div className="mt-4 bg-cyber-deep/65 border border-cyber-purple/10 rounded-xl p-4 sm:p-5 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300 text-left">
                        <p className="text-[10px] font-mono text-cyber-purple uppercase tracking-widest font-bold">What you will master:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {course.syllabus.map((topic, i) => (
                            <div key={i} className="flex items-start gap-2 text-left">
                              <CheckCircle2 className="w-4 h-4 text-cyber-magenta shrink-0 mt-0.5" />
                              <span className="text-[12px] text-gray-300 leading-tight">{topic}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Registration CTA button */}
                <div className="mt-8 flex items-center gap-4">
                  <button
                    onClick={() => handleEnquire(course.title)}
                    className="flex-1 py-3 text-center text-sm font-bold text-white rounded-xl bg-gradient-to-r from-cyber-purple/20 to-cyber-royal/40 border border-cyber-purple/40 hover:border-cyber-purple hover:bg-cyber-purple/10 transition-all duration-300 transform active:scale-98 cursor-pointer shadow-sm flex items-center justify-center gap-2"
                  >
                    Enquire Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
