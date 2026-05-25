import { ServiceItem, ExperienceItem, ProjectItem, TestimonialItem, BlogPostItem } from "./types";

export const designerInfo = {
  name: "Jenny",
  role: "Product Designer",
  experienceYears: 10,
  rating: 5.0,
  bio: "Jenny's exceptional product design ensures our website's success. Highly Recommended.",
  stats: [
    { label: "Project Completed", value: "450+" },
    { label: "Happy Clients", value: "320+" },
  ],
  heroImage: "/src/assets/images/jenny_hero_1779682745276.png",
  whyHireMeImage: "/src/assets/images/jenny_working_1779682762070.png",
};

export const servicesData: ServiceItem[] = [
  {
    id: "ui-ux",
    title: "UI/ UX Design",
    description: "Designing interface systems that feel modern, natural, and intuitively simple for global digital products.",
    icon: "lucide:Smartphone",
    image: "/src/assets/images/project_mobile_1779682783238.png",
  },
  {
    id: "web-design",
    title: "Web Design",
    description: "Creating highly expressive, responsive website designs that deliver performance, impact, and elegant brand storytelling.",
    icon: "lucide:Monitor",
    image: "/src/assets/images/project_dashboard_1779682807931.png",
  },
  {
    id: "landing-page",
    title: "Landing Page",
    description: "Optimized conversion-driven landing pages designed around client action and smooth visual experiences.",
    icon: "lucide:Grid",
    image: "/src/assets/images/project_landing_1779682832874.png",
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "Cognizant, Mumbai",
    date: "Sep 2016- July 2020",
    title: "Experience Designer",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales. Led visual architectural workshops and set foundational system styling guidelines.",
  },
  {
    id: "exp-2",
    company: "Sugee Pvt limited, Mumbai",
    date: "Sep 2020- July 2023",
    title: "UI/UX Designer",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales. Developed high-fidelity mobile prototypes and validated features through continuous usability runs.",
  },
  {
    id: "exp-3",
    company: "Cinetstox, Mumbai",
    date: "Sep 2023- Present",
    title: "Lead UX Designer",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales. Driving high frequency interaction updates and orchestrating visual design teams.",
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Lirante - Food Delivery Solution",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis.",
    category: "Product Design",
    image: "/src/assets/images/project_mobile_1779682783238.png",
    tags: ["Product Design", "Mobile App", "Interaction"],
  },
  {
    id: "proj-2",
    title: "Sugee - Loan Management Dashboard",
    description: "An intuitive loan origination and client tracking dashboard engineered to simplify rural credit assessments and micro-lending workflows.",
    category: "Landing Page",
    image: "/src/assets/images/project_dashboard_1779682807931.png",
    tags: ["Landing Page", "Dashboard", "Business System"],
  },
  {
    id: "proj-3",
    title: "Cinetrade - Digital Media Asset Marketplace",
    description: "A secure and elegant web application interface designed for media licensing, royalty metrics tracking, and content acquisition actions.",
    category: "Animation",
    image: "/src/assets/images/project_landing_1779682832874.png",
    tags: ["Animation", "Web App", "Marketplace"],
  },
  {
    id: "proj-4",
    title: "Glassmorphic FinTech System UX",
    description: "Innovative clean visual interfaces designed around ambient translucency, multi-layered card components, and smart data filters.",
    category: "Glassmorphism",
    image: "/src/assets/images/project_dashboard_1779682807931.png",
    tags: ["Glassmorphism", "FinTech", "Card System"],
  },
  {
    id: "proj-5",
    title: "Luxury E-Commerce Core Flow",
    description: "Responsive web layouts featuring minimalist product cards, micro-interactions, and conversion-optimized payment stages.",
    category: "Cards",
    image: "/src/assets/images/project_landing_1779682832874.png",
    tags: ["Cards", "E-Commerce", "Web Design"],
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "test-1",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis. Sed lobortis orci elementum egestas lobortis.",
    author: "Jayesh Patil",
    role: "CEO",
    company: "Lirante",
    rating: 5.0,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "test-2",
    quote: "Jenny has a pristine design sensibility that combined aesthetic excellence with absolute ease-of-use. Her delivery is punctual, communication transparent, and UX recommendations highly effective.",
    author: "Rohan Deshmukh",
    role: "Product Head",
    company: "Sugee Pvt Ltd",
    rating: 5.0,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "test-3",
    quote: "Working with Jenny was a delight. She brought visual clarity and high-fidelity prototypes that completely accelerated our developmental cycle. Highly recommended to any team seeking design excellence.",
    author: "Sneha Nair",
    role: "Operations VP",
    company: "Cinetstox",
    rating: 5.0,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
];

export const blogPostsData: BlogPostItem[] = [
  {
    id: "blog-1",
    title: "Design Unraveled: Behind the Scenes of UI/UX Magic",
    category: "UI/UX Design",
    date: "14 Nov, 2023",
    author: "Jayesh Patil",
    image: "/src/assets/images/project_landing_1779682832874.png",
    readTime: "5 min",
    description: "Exploring the delicate balance of brand identity, high contrast typography pairing, and user action.",
  },
  {
    id: "blog-2",
    title: "Sugee: Loan Management System for Rural Sector.",
    category: "App Design",
    date: "09 Oct, 2023",
    author: "Jayesh Patil",
    image: "/src/assets/images/project_dashboard_1779682807931.png",
    readTime: "8 min",
    description: "How we conducted localized research to ship an accessible mobile-first loan application dashboard.",
  },
  {
    id: "blog-3",
    title: "Cinetrade: Innovative way to invest in Digital Media",
    category: "App Design",
    date: "13 Aug, 2023",
    author: "Jayesh Patil",
    image: "/src/assets/images/project_mobile_1779682783238.png",
    readTime: "6 min",
    description: "Deep dive into visual storytelling, interactive trading charts, and secure account synchronization.",
  },
];
