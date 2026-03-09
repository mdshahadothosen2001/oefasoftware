export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: { name: string; role: string };
  excerpt: string;
  gradient: string;
  tags: string[];
  featured?: boolean;
};

export const blogCategories = [
  "All", "Development", "Mobile", "E-commerce", "ERP", "SaaS", "Design", "Business",
];

export const blogPosts: BlogPost[] = [
  {
    id: 0,
    slug: "why-every-business-needs-custom-erp-2025",
    title: "Why Every Business Needs a Custom ERP System in 2025",
    category: "ERP",
    readTime: "8 min",
    date: "Dec 15, 2025",
    author: { name: "Ahmed Al-Rashidi", role: "Lead Solutions Architect" },
    excerpt: "Discover why off-the-shelf solutions are falling short and how custom ERP systems are driving efficiency for modern enterprises.",
    gradient: "linear-gradient(135deg, hsl(270 70% 50%), hsl(221 83% 53%))",
    tags: ["ERP", "Business", "2025 Trends"],
    featured: true,
  },
  {
    id: 1,
    slug: "future-of-mobile-app-development-2025",
    title: "The Future of Mobile App Development: Trends to Watch in 2025",
    category: "Mobile",
    readTime: "5 min",
    date: "Nov 28, 2025",
    author: { name: "Sara Chen", role: "Mobile Lead" },
    excerpt: "From AI-powered apps to cross-platform breakthroughs, here are the mobile development trends shaping 2025.",
    gradient: "linear-gradient(135deg, hsl(160 84% 39%), hsl(187 92% 42%))",
    tags: ["Flutter", "Mobile Development", "2025 Trends"],
  },
  {
    id: 2,
    slug: "50000-sku-ecommerce-platform-12-weeks",
    title: "How We Built a 50,000-SKU E-commerce Platform in 12 Weeks",
    category: "Development",
    readTime: "10 min",
    date: "Nov 10, 2025",
    author: { name: "Omar El-Fassi", role: "CEO & Founder" },
    excerpt: "A behind-the-scenes look at how our team delivered a massive e-commerce platform under an aggressive timeline.",
    gradient: "linear-gradient(135deg, hsl(221 83% 53%), hsl(187 92% 42%))",
    tags: ["E-commerce", "React", "Case Study"],
  },
  {
    id: 3,
    slug: "erp-vs-off-the-shelf-software",
    title: "ERP vs Off-the-Shelf Software: What's Right for Your Business?",
    category: "ERP",
    readTime: "7 min",
    date: "Oct 22, 2025",
    author: { name: "Ahmed Al-Rashidi", role: "Lead Solutions Architect" },
    excerpt: "We compare custom ERP systems with popular off-the-shelf solutions to help you make the right decision.",
    gradient: "linear-gradient(135deg, hsl(45 93% 47%), hsl(20 90% 50%))",
    tags: ["ERP", "Business Strategy"],
  },
  {
    id: 4,
    slug: "building-scalable-saas-lessons",
    title: "Building Scalable SaaS: Lessons from 5 Years of Development",
    category: "SaaS",
    readTime: "12 min",
    date: "Oct 5, 2025",
    author: { name: "Elena Vasquez", role: "CTO" },
    excerpt: "Key architectural decisions, scaling strategies, and hard-won lessons from building SaaS products for global clients.",
    gradient: "linear-gradient(135deg, hsl(250 70% 55%), hsl(290 80% 55%))",
    tags: ["SaaS", "Architecture", "Scaling"],
  },
  {
    id: 5,
    slug: "react-native-vs-flutter-2025",
    title: "React Native vs Flutter in 2025: An Honest Comparison",
    category: "Mobile",
    readTime: "8 min",
    date: "Sep 18, 2025",
    author: { name: "Sara Chen", role: "Mobile Lead" },
    excerpt: "An unbiased, experience-driven comparison of the two dominant cross-platform frameworks.",
    gradient: "linear-gradient(135deg, hsl(200 80% 45%), hsl(230 70% 55%))",
    tags: ["React Native", "Flutter", "Mobile"],
  },
  {
    id: 6,
    slug: "10-ecommerce-features-increase-conversions",
    title: "10 E-commerce Features That Increase Conversions",
    category: "E-commerce",
    readTime: "6 min",
    date: "Sep 3, 2025",
    author: { name: "Priya Sharma", role: "Product Strategist" },
    excerpt: "From one-click checkout to AI recommendations — the features that actually move the needle for online stores.",
    gradient: "linear-gradient(135deg, hsl(340 80% 55%), hsl(20 90% 55%))",
    tags: ["E-commerce", "Conversions", "UX"],
  },
  {
    id: 7,
    slug: "hidden-costs-bad-software-architecture",
    title: "The Hidden Costs of Bad Software Architecture",
    category: "Development",
    readTime: "9 min",
    date: "Aug 20, 2025",
    author: { name: "Elena Vasquez", role: "CTO" },
    excerpt: "Technical debt doesn't show up on your balance sheet — but it's costing you more than you think.",
    gradient: "linear-gradient(135deg, hsl(0 70% 50%), hsl(30 80% 50%))",
    tags: ["Architecture", "Technical Debt"],
  },
  {
    id: 8,
    slug: "how-to-choose-software-development-agency",
    title: "How to Choose the Right Software Development Agency",
    category: "Business",
    readTime: "5 min",
    date: "Aug 5, 2025",
    author: { name: "Omar El-Fassi", role: "CEO & Founder" },
    excerpt: "A practical guide for founders and CTOs evaluating development partners for their next project.",
    gradient: "linear-gradient(135deg, hsl(150 70% 45%), hsl(180 80% 45%))",
    tags: ["Business", "Agency", "Guide"],
  },
  {
    id: 9,
    slug: "ui-ux-principles-drive-user-retention",
    title: "UI/UX Principles That Drive User Retention",
    category: "Design",
    readTime: "7 min",
    date: "Jul 15, 2025",
    author: { name: "Amir Khalil", role: "Lead Designer" },
    excerpt: "The design patterns and psychological principles that keep users coming back to your product.",
    gradient: "linear-gradient(135deg, hsl(280 70% 55%), hsl(320 80% 55%))",
    tags: ["UI/UX", "Design", "Retention"],
  },
];
