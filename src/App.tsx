import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Statistics from "./components/Statistics";
import Courses from "./components/Courses";
import WhyChooseUs from "./components/WhyChooseUs";
import LearningProcess from "./components/LearningProcess";
import DegreePathways from "./components/DegreePathways";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MessageCircle, X, Sparkles, Send, CheckCircle2 } from "lucide-react";

export default function App() {
  const [selectedCourseTitle, setSelectedCourseTitle] = useState("");
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [whatsappMsg, setWhatsappMsg] = useState("");
  const [whatsappSent, setWhatsappSent] = useState(false);

  // Trigger quick WhatsApp chat link for real-world support, a standard for Kerala institutions
  const handleOpenWhatsAppChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappMsg.trim()) return;

    setWhatsappSent(true);
    setTimeout(() => {
      // Perinthalmanna branch phone mock connection
      const phone = "918590348905";
      const encodedMsg = encodeURIComponent(whatsappMsg);
      const url = `https://wa.me/${phone}?text=${encodedMsg}`;
      window.open(url, "_blank", "noopener,noreferrer");

      // Reset
      setWhatsappMsg("");
      setShowWhatsAppModal(false);
      setWhatsappSent(false);
    }, 1000);
  };

  return (
    <div id="landing-master" className="min-h-screen bg-cyber-deep text-white antialiased flex flex-col">
      {/* Premium Glassmorphism Navigation Bar */}
      <Header />

      {/* Hero Visual Block */}
      <main className="flex-1">
        <Hero />
        
        {/* Institutional Statistics Strip */}
        <Statistics />

        {/* Dynamic Gap-bridging About content */}
        <AboutUs />

        {/* Premium Interactive Program Cards section */}
        <Courses onSelectCourse={(title) => setSelectedCourseTitle(title)} />

        {/* Feature Bento Card Grid section */}
        <WhyChooseUs />

        {/* Linear Step Timeline Section */}
        <LearningProcess />

        {/* Academic UGC Degrees Dual-Enrollment pathways */}
        <DegreePathways />

        {/* High-fidelity student reviews carousel */}
        <Testimonials />

        {/* Accordions support Q&As block */}
        <FAQ />

        {/* Interactive enrollment counseling register Form */}
        <Contact selectedCourseTitle={selectedCourseTitle} />
      </main>

      {/* Professional Footer legal block & map anchors */}
      <Footer />

      {/* Floating Interactive Widget: Floating Chat (WhatsApp Helpdesk) */}
      <div id="whatsapp-widget-parent" className="fixed bottom-6 right-6 z-40">
        <button
          id="whatsapp-trigger-btn"
          onClick={() => setShowWhatsAppModal(!showWhatsAppModal)}
          className="relative group w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/20 active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="Open support chat"
        >
          <MessageCircle className="w-7 h-7" />
          {/* Subtle live indicator point */}
          <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white animate-pulse" />
        </button>
      </div>

      {/* WhatsApp Chat Form Drawer (Glassmorphism overlay) */}
      {showWhatsAppModal && (
        <div
          id="whatsapp-chat-modal"
          className="fixed bottom-24 right-6 z-40 w-80 rounded-2xl border border-emerald-500/30 bg-cyber-deep/95 backdrop-blur-xl p-5 shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          <button
            onClick={() => setShowWhatsAppModal(false)}
            className="absolute top-3 right-3 p-1 rounded hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close Whatsapp modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5 pb-3 border-b border-white/5 text-left mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <MessageCircle className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">CyberWise Admission office</p>
              <p className="text-[10px] text-emerald-400 font-mono">Status: Online • Perinthalmanna</p>
            </div>
          </div>

          <form onSubmit={handleOpenWhatsAppChat} className="space-y-3.5 text-left">
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              Hello! Want to learn about our degree pathways or dynamic skill slots? Type a WhatsApp message to chat in real-time.
            </p>
            <input
              type="text"
              required
              value={whatsappMsg}
              onChange={(e) => setWhatsappMsg(e.target.value)}
              placeholder="e.g. Hi, details on Marketing Course?"
              className="w-full px-3 py-2.5 rounded-xl bg-[#080017] border border-white/10 text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={whatsappSent}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-98"
            >
              {whatsappSent ? (
                <span>Redirecting...</span>
              ) : (
                <>
                  <span>Chat on WhatsApp</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
