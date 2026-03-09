import { Smartphone, Globe, ShoppingCart, Database, Zap, Cloud, Link, Palette } from "lucide-react";

export const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications built with cutting-edge technology for iOS and Android.",
    features: ["React Native & Flutter", "iOS & Android Native", "App Store Optimization", "Push Notifications"],
  },
  {
    icon: Globe,
    title: "Custom Website Development",
    description: "High-performance, responsive websites tailored to your brand and business objectives.",
    features: ["React & Next.js", "Headless CMS", "Performance Optimized", "SEO Ready"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    description: "Scalable online stores with seamless checkout experiences and inventory management.",
    features: ["Shopify & WooCommerce", "Custom Storefronts", "Payment Integration", "Analytics Dashboard"],
  },
  {
    icon: Database,
    title: "ERP Systems",
    description: "Enterprise resource planning solutions that streamline operations and boost productivity.",
    features: ["Custom Modules", "Data Migration", "Real-time Reporting", "Role-based Access"],
  },
  {
    icon: Zap,
    title: "Business Automation",
    description: "Automate repetitive tasks and workflows to save time and reduce operational costs.",
    features: ["Workflow Automation", "CRM Integration", "Email Automation", "Custom Bots"],
  },
  {
    icon: Cloud,
    title: "SaaS Development",
    description: "Build scalable software-as-a-service products with multi-tenant architecture.",
    features: ["Multi-tenancy", "Subscription Billing", "API-first Design", "Cloud Infrastructure"],
  },
  {
    icon: Link,
    title: "API Integration",
    description: "Connect your systems and third-party services with robust API solutions.",
    features: ["RESTful APIs", "GraphQL", "Webhook Systems", "Third-party SDKs"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that creates intuitive, beautiful digital experiences.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
  },
];

export const stats = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const portfolioItems = [
  {
    id: 1,
    title: "FinTrack Pro",
    category: "SaaS",
    description: "A comprehensive financial tracking platform for enterprises with real-time analytics.",
    tags: ["React", "Node.js", "PostgreSQL"],
    image: "/placeholder.svg",
  },
  {
    id: 2,
    title: "ShopEase",
    category: "E-commerce",
    description: "Multi-vendor marketplace with AI-powered product recommendations.",
    tags: ["Next.js", "Stripe", "AWS"],
    image: "/placeholder.svg",
  },
  {
    id: 3,
    title: "HealthHub",
    category: "Mobile App",
    description: "Telemedicine app connecting patients with healthcare providers worldwide.",
    tags: ["React Native", "Firebase", "WebRTC"],
    image: "/placeholder.svg",
  },
  {
    id: 4,
    title: "LogiFlow ERP",
    category: "ERP",
    description: "End-to-end logistics management system with real-time fleet tracking.",
    tags: ["Angular", "Python", "MongoDB"],
    image: "/placeholder.svg",
  },
  {
    id: 5,
    title: "AutoMail",
    category: "Automation",
    description: "Intelligent email marketing automation platform with A/B testing.",
    tags: ["Vue.js", "Go", "Redis"],
    image: "/placeholder.svg",
  },
  {
    id: 6,
    title: "CloudDesk",
    category: "SaaS",
    description: "Remote team collaboration suite with video, chat, and project management.",
    tags: ["React", "WebSocket", "Kubernetes"],
    image: "/placeholder.svg",
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Discovery",
    description: "We dive deep into your business goals, target audience, and technical requirements to create a solid foundation.",
  },
  {
    step: 2,
    title: "Strategy & Planning",
    description: "We craft a detailed roadmap with timelines, milestones, and technical architecture that aligns with your vision.",
  },
  {
    step: 3,
    title: "Design",
    description: "Our designers create stunning, user-centered interfaces with interactive prototypes for your review.",
  },
  {
    step: 4,
    title: "Development",
    description: "Agile development with bi-weekly sprints, continuous integration, and regular demos to keep you in the loop.",
  },
  {
    step: 5,
    title: "Testing & QA",
    description: "Rigorous quality assurance including automated testing, performance audits, and security reviews.",
  },
  {
    step: 6,
    title: "Launch & Support",
    description: "Smooth deployment with monitoring, maintenance, and dedicated support to ensure long-term success.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "5,000",
    description: "Perfect for startups and small projects",
    features: [
      "Up to 5 pages / screens",
      "Responsive design",
      "Basic SEO setup",
      "1 month support",
      "Source code delivery",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "15,000",
    description: "Ideal for growing businesses",
    features: [
      "Up to 15 pages / screens",
      "Custom UI/UX design",
      "Advanced SEO & analytics",
      "API integrations",
      "3 months support",
      "Performance optimization",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For complex, large-scale projects",
    features: [
      "Unlimited pages / screens",
      "Full custom development",
      "Dedicated project team",
      "24/7 priority support",
      "SLA guarantee",
      "Scalable architecture",
    ],
    popular: false,
  },
];

export const teamMembers = [
  { name: "Omar El-Fassi", role: "CEO & Founder", image: "/placeholder.svg" },
  { name: "Elena Vasquez", role: "CTO", image: "/placeholder.svg" },
  { name: "Amir Khalil", role: "Lead Designer", image: "/placeholder.svg" },
  { name: "Sarah Chen", role: "Head of Engineering", image: "/placeholder.svg" },
];

export const blogPosts = [
  {
    id: 1,
    title: "The Future of Mobile App Development in 2026",
    excerpt: "Explore emerging trends in mobile development, from AI integration to cross-platform frameworks.",
    category: "Technology",
    date: "March 5, 2026",
    readTime: "6 min read",
    image: "/placeholder.svg",
  },
  {
    id: 2,
    title: "Why Your Business Needs a Custom ERP System",
    excerpt: "Discover how tailored ERP solutions can transform your operations and drive efficiency.",
    category: "Business",
    date: "February 28, 2026",
    readTime: "8 min read",
    image: "/placeholder.svg",
  },
  {
    id: 3,
    title: "Designing for Accessibility: A Complete Guide",
    excerpt: "Learn best practices for creating inclusive digital experiences that work for everyone.",
    category: "Design",
    date: "February 20, 2026",
    readTime: "5 min read",
    image: "/placeholder.svg",
  },
];

export const careers = [
  {
    id: 1,
    title: "Senior React Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    id: 2,
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
  },
  {
    id: 3,
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    id: 4,
    title: "Project Manager",
    department: "Operations",
    location: "Hybrid",
    type: "Full-time",
  },
];

export const testimonials = [
  {
    name: "James Mitchell",
    role: "CEO, TechVentures",
    content: "OEFA transformed our vision into a world-class product. Their attention to detail and technical expertise is unmatched.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Founder, GreenLeaf",
    content: "Working with OEFA was a game-changer. They delivered our e-commerce platform ahead of schedule with exceptional quality.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "CTO, DataFlow",
    content: "The team at OEFA understood our complex requirements and built a scalable SaaS solution that exceeded expectations.",
    rating: 5,
  },
];

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];
