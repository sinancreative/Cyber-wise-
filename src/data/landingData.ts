import { Course, Feature, Step, Stat, Testimonial, FAQItem } from "../types";

// Import the generated premium visuals
import heroImg from "../assets/images/cyberwise_hero_1781505614509.jpg";
import marketingImg from "../assets/images/marketing_thumbnail_1781505631393.jpg";
import videographyImg from "../assets/images/videography_thumbnail_1781505648278.jpg";
import ecommerceImg from "../assets/images/ecommerce_thumbnail_1781505664699.jpg";
import englishImg from "../assets/images/english_thumbnail_1781505710110.jpg";

export const IMAGES = {
  hero: heroImg,
  marketing: marketingImg,
  videography: videographyImg,
  ecommerce: ecommerceImg,
  english: englishImg,
};

export const COURSES: Course[] = [
  {
    id: "marketing",
    title: "AI-Powered Digital Marketing",
    category: "Marketing & Strategy",
    description: "Accelerate business growth with next-gen digital marketing methodologies. Master standard organic and paid tactics infused with powerful AI systems for automation, content generation, and advanced metric analytics.",
    syllabus: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing (SMM)",
      "Google Ads & PPC Campaigns",
      "Content Marketing & Copywriting",
      "Email Marketing Strategies",
      "AI Marketing Tools & Automation",
      "Advanced Analytics & Performance Reporting"
    ],
    duration: "4 Months",
    mode: "Hybrid (Online / Offline)",
    features: ["Hands-on Live Projects", "Meta & Google Certifications", "AI Copilot Integration"],
    image: marketingImg
  },
  {
    id: "videography",
    title: "Professional Videography & Content Creation",
    category: "Media & Arts",
    description: "Go from storyboard to cinematic screening. Gain full technical competency with professional cameras, stabilizer gimbals, multi-source lighting, and editing software to produce striking brand content and YouTube reels.",
    syllabus: [
      "Professional Videography Foundations",
      "Camera Mechanics & Manual Photography",
      "Cinematic Lighting & Sound Recording",
      "Advanced Video Editing (Premiere Pro / DaVinci)",
      "Visual Storytelling & Scriptboarding",
      "YouTube Content Creation & Algorithm SEO",
      "Instagram Reels & High-Impact Form Videos",
      "Commercial Brand Content Production"
    ],
    duration: "6 Months",
    mode: "100% Practical In-Studio",
    features: ["Full Studio Gear Access", "Bespoke Portfolio Shoot", "Industry Internships"],
    image: videographyImg
  },
  {
    id: "ecommerce",
    title: "E-Commerce & Online Business",
    category: "Business & Venturing",
    description: "Formulate, structure, launch, scale and automate your own digital venture. From selecting winning products, designing high-converting product pages, deploying supply chains, to driving viral traffic.",
    syllabus: [
      "Shopify & WooCommerce Infrastructure",
      "Sleek Online Store Architecture & Design",
      "Product Sourcing & White-Label Branding",
      "Digital Sales Funnel Engineering",
      "Precision Customer Acquisition",
      "Automated Order Fulfillment Systems",
      "Business Scaling & Operations Automation"
    ],
    duration: "3 Months",
    mode: "Hybrid Mode",
    features: ["True Dropship Launchpad", "Payment Gateways Setup", "Mentored Live Stores"],
    image: ecommerceImg
  },
  {
    id: "english",
    title: "Spoken English & Communication",
    category: "Professional Development",
    description: "Harness language as a powerful career tool. Break communication blockages, refine your accent, confidently face any audience, and craft clear corporate messages to fit into modern international corporate structures.",
    syllabus: [
      "Confidence-Linked Spoken English",
      "Corporate & Business Correspondence",
      "Polished Public Speaking & Body Language",
      "Slick Interview Simulator & Mock Reviews",
      "Personality Decimation & Social Etiquette",
      "Inclusive Workplace Communication",
      "Accent Neutralization & Voice Delivery"
    ],
    duration: "2 Months",
    mode: "Interactive Cohorts",
    features: ["Intimate Speaking Clubs", "Job-Ready CV Audit", "Confidence Bootcamps"],
    image: englishImg
  }
];

export const FEATURES: Feature[] = [
  {
    id: "curriculum",
    title: "Industry-Oriented Curriculum",
    description: "Forget static theory. Every course element maps directly to modern market requirements and real job roles.",
    iconName: "BookOpen"
  },
  {
    id: "ai-learning",
    title: "AI Integrated Learning",
    description: "Leverage AI tools (Gemini, ChatGPT) across all disciplines to increase productive speed and output quality.",
    iconName: "Cpu"
  },
  {
    id: "projects",
    title: "Live Projects",
    description: "Work on genuine brand mandates, advertising campaigns, and real business stores during your learning phase.",
    iconName: "Layers"
  },
  {
    id: "training",
    title: "Practical Training",
    description: "Over 80% hands-on learning in labs and studios with real cameras, editing bays, and marketing dashboards.",
    iconName: "Compass"
  },
  {
    id: "mentors",
    title: "Expert Mentors",
    description: "Learn under industry practitioners, seasoned business founders, creative directors, and ad veterans.",
    iconName: "Users"
  },
  {
    id: "internships",
    title: "Internship Opportunities",
    description: "Gain live marketplace validation and hands-on professional experiences with partner companies in Kerala.",
    iconName: "Briefcase"
  },
  {
    id: "guidance",
    title: "Career Guidance",
    description: "Receive personalized strategic advice from leaders to construct an ideal pathway matching your raw talents.",
    iconName: "TrendingUp"
  },
  {
    id: "placement",
    title: "Placement Assistance",
    description: "Comprehensive mock interview drills, active recruiter placement drives, and direct resume sharing channels.",
    iconName: "Award"
  },
  {
    id: "portfolio",
    title: "Portfolio Development",
    description: "Complete your training with a beautiful digital portfolio, a live store, or a polished videography showreel.",
    iconName: "FileSpreadsheet"
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship Support",
    description: "Launch guides, company registration workflows, legal counseling, and funding networking for entrepreneurs.",
    iconName: "Lightbulb"
  },
  {
    id: "ugc",
    title: "UGC Accredited Pathways",
    description: "Integrate specialized career courses with standard UGC accredited university degree pathways for a secure future.",
    iconName: "GraduationCap"
  }
];

export const STEPS: Step[] = [
  {
    id: 1,
    title: "Enroll & Career Assessment",
    description: "Begin with a customized professional evaluation to match your personal interests, skills, and career dreams with the best pathway options."
  },
  {
    id: 2,
    title: "Skill-Based Training",
    description: "Dive into structured classes, focusing strongly on direct physical application, studio operations, digital tools, and industry software."
  },
  {
    id: 3,
    title: "Live Projects & Experience",
    description: "Work on actual client jobs and active digital stores, gaining true situational problem-solvings and modern design constraints."
  },
  {
    id: 4,
    title: "Portfolio Development",
    description: "Publish your best course works into a showcase-ready digital directory, YouTube showreel, or digital e-commerce store catalog."
  },
  {
    id: 5,
    title: "Internship & Placement Support",
    description: "Bridge directly into real business spaces via our verified client connections, recruitment events, and mock panel presentations."
  },
  {
    id: 6,
    title: "Career Success",
    description: "Graduate with high-caliber accredited pathways, a powerful job portfolio, and land high-paying roles or build your own startup."
  }
];

export const STATS: Stat[] = [
  {
    id: "students",
    label: "Students Trained",
    value: 500,
    suffix: "+",
    iconName: "GraduationCap"
  },
  {
    id: "projects",
    label: "Industry Projects",
    value: 50,
    suffix: "+",
    iconName: "Briefcase"
  },
  {
    id: "satisfaction",
    label: "Student Satisfaction",
    value: 95,
    suffix: "%",
    iconName: "Smile"
  },
  {
    id: "placements",
    label: "Career Placements",
    value: 100,
    suffix: "+",
    iconName: "MapPin"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Afsal Hussain",
    role: "Placement Recipient - Digital Marketing Specialist",
    course: "AI-Powered Digital Marketing",
    text: "The practical exposure at CyberWise Skillversity is unmatched. Instead of just studying slides, we ran mock ad budgets, analyzed real analytics, and learned how to optimize live websites. Today, I work at a prominent digital agency in Kochi, completely confident in my skills!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "test-2",
    name: "Meera Krishnan",
    role: "Freelance Creative & YouTube Director",
    course: "Professional Videography & Content Creation",
    text: "Access to professional level cameras, advanced lights, and industry standard gimbals transformed my creativity. The focus on short-form brand content and reels production helped me acquire actual freelance clients in Kerala before my curriculum even finished!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "test-3",
    name: "Rohit K. V.",
    role: "E-Commerce Merchant & Founder",
    course: "E-Commerce & Online Business",
    text: "I wanted to start my own local Kerala online craft brand. CyberWise guided me in configuring my Shopify store, integrating secure billing, and launching high-converting Meta funnels. I recorded an impressive amount of retail orders within 30 days of opening my doors!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "test-4",
    name: "Shreya Susan",
    role: "Admitted IT Consultant",
    course: "Spoken English & Communication",
    text: "I had dry technical skills but completely lacked confidence during interviews and group discussions. The speaking simulations, accent adjustments, and public presentation challenges broke my performance anxiety. I cracked my dream MNC career on my first interview try!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What courses are available?",
    answer: "We offer highly practical premium training programs in AI-Powered Digital Marketing, Professional Videography & Content Creation, E-Commerce & Online Business, and Spoken English & Communication. In addition, we coordinate comprehensive dual UGC-recognized Degree pathways."
  },
  {
    id: "faq-2",
    question: "Are certificates provided?",
    answer: "Yes, graduates receive professional project accomplishment credentials from CyberWise Skillversity. Additionally, our digital marketing courses prepare you directly to achieve globally acclaimed certificates from Google, Microsoft, and Meta."
  },
  {
    id: "faq-3",
    question: "Do you offer placement assistance?",
    answer: "Absolutely. We provide mock interviews, professional portfolio formatting sessions, CV writing assistance, and conduct direct recruitment events connecting our skilled students with local, regional, and national employers."
  },
  {
    id: "faq-4",
    question: "Are internships available?",
    answer: "Yes, internships are directly built into our professional training programs. Eligible students will collaborate with Kerala's top businesses on real operational metrics to earn valuable work credentials."
  },
  {
    id: "faq-5",
    question: "Can I pursue a degree alongside skill programs?",
    answer: "Yes! This is one of our key features. Our UGC-recognized Academic Pathways combine standard accredited graduation programs with advanced on-hands expertise, allowing you to graduate with BOTH a university degree and solid, high-income digital job skills."
  },
  {
    id: "faq-6",
    question: "Is the training practical?",
    answer: "More than 80% of our instructional timeline is project-based and practical. Our labs and editing studios are fully operational workspaces. There are no paper-based memorization curves; you develop actual live ads, build real stores, edit real client clips, and engage in real audience interactions."
  }
];
