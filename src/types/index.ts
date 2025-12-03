export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  color: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  images: {
    before: string;
    after: string;
  };
  technologies: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Dashboard {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tools: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  expertise: string[];
  image: string;
}
