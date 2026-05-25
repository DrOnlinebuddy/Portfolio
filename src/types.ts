export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  date: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
  link?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatar: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  image: string;
  readTime: string;
  description: string;
}
