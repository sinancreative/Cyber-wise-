export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  syllabus: string[];
  duration: string;
  mode: string;
  features: string[];
  image: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  course: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactForm {
  name: string;
  phone: string;
  email: string;
  course: string;
  message: string;
}
