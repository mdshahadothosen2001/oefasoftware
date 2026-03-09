export type Project = {
  id: number;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  gradient: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  results: { stat: string; label: string }[];
  testimonial: { quote: string; name: string; role: string };
};

export const categories = ["All", "Mobile Apps", "Web Apps", "E-commerce", "ERP Systems", "SaaS Products"];

export const projects: Project[] = [
  {
    id: 1,
    slug: "retailmax-ecommerce",
    title: "RetailMax E-commerce",
    category: "E-commerce",
    tags: ["React", "Node.js", "PostgreSQL"],
    description: "Full-featured online retail platform with 50,000+ products, AI recommendations, and Stripe integration.",
    gradient: "linear-gradient(135deg, hsl(221 83% 53%), hsl(187 92% 42%))",
    overview: "RetailMax needed a scalable e-commerce platform to replace their legacy system and support rapid growth.",
    problem: "Their existing WooCommerce store couldn't handle 50k+ SKUs, had slow load times, and lacked inventory automation.",
    solution: "We built a custom React + Node.js platform with microservices architecture, Redis caching, and automated inventory sync with their warehouse system.",
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "AWS", "Stripe"],
    results: [
      { stat: "3x", label: "Faster page loads" },
      { stat: "40%", label: "Increase in conversions" },
      { stat: "0", label: "Downtime in 18 months" },
    ],
    testimonial: {
      quote: "OEFA delivered our e-commerce platform 2 weeks ahead of schedule. Outstanding quality and the team was a pleasure to work with.",
      name: "Sarah Mitchell",
      role: "CEO at RetailMax",
    },
  },
  {
    id: 2,
    slug: "medicore-hospital-erp",
    title: "MediCore Hospital ERP",
    category: "ERP Systems",
    tags: ["Vue.js", "Laravel", "MySQL"],
    description: "Comprehensive hospital management system used by 12 clinics across 3 cities.",
    gradient: "linear-gradient(135deg, hsl(270 70% 50%), hsl(221 83% 53%))",
    overview: "MediCore required a unified system to manage patient records, billing, and staff scheduling across multiple branches.",
    problem: "Disjointed legacy systems caused data silos, billing errors, and scheduling conflicts across their 12 clinics.",
    solution: "We delivered a multi-branch ERP with unified patient records, automated billing, and intelligent staff rostering.",
    technologies: ["Vue.js", "Laravel", "MySQL", "Docker", "Redis", "AWS"],
    results: [
      { stat: "70%", label: "Reduction in admin tasks" },
      { stat: "12", label: "Clinics unified" },
      { stat: "99.9%", label: "System uptime" },
    ],
    testimonial: {
      quote: "Their ERP system transformed our operations. The team was professional and understood healthcare requirements deeply.",
      name: "Ahmed Khan",
      role: "CTO at MediCore",
    },
  },
  {
    id: 3,
    slug: "swiftdeliver-app",
    title: "SwiftDeliver App",
    category: "Mobile Apps",
    tags: ["Flutter", "Firebase"],
    description: "On-demand delivery mobile app with real-time tracking. 100k+ downloads on Play Store.",
    gradient: "linear-gradient(135deg, hsl(160 84% 39%), hsl(187 92% 42%))",
    overview: "SwiftDeliver wanted to launch a last-mile delivery app to compete in the on-demand logistics market.",
    problem: "Existing white-label solutions lacked real-time tracking, custom branding, and driver management features.",
    solution: "We built a Flutter app with real-time GPS tracking, route optimization, and a dedicated driver management panel.",
    technologies: ["Flutter", "Firebase", "Google Maps API", "Node.js", "Stripe"],
    results: [
      { stat: "100k+", label: "Downloads in 6 months" },
      { stat: "4.8★", label: "App Store rating" },
      { stat: "30%", label: "Faster deliveries" },
    ],
    testimonial: {
      quote: "Best mobile app development experience we've had. OEFA delivered exactly what we envisioned and more.",
      name: "Lisa Torres",
      role: "Founder at SwiftDeliver",
    },
  },
  {
    id: 4,
    slug: "financeflow-saas",
    title: "FinanceFlow SaaS",
    category: "SaaS Products",
    tags: ["Next.js", "Python", "AWS"],
    description: "B2B financial analytics platform serving 200+ SMEs.",
    gradient: "linear-gradient(135deg, hsl(45 93% 47%), hsl(20 90% 50%))",
    overview: "FinanceFlow needed a multi-tenant SaaS platform to deliver financial insights to small and medium businesses.",
    problem: "SMEs lacked affordable tools for cash-flow forecasting, expense tracking, and financial reporting.",
    solution: "We architected a scalable SaaS with real-time dashboards, automated reporting, and Stripe-powered subscription billing.",
    technologies: ["Next.js", "Python", "AWS", "PostgreSQL", "Stripe", "Docker"],
    results: [
      { stat: "200+", label: "Active businesses" },
      { stat: "50%", label: "Time saved on reporting" },
      { stat: "$2M", label: "ARR achieved" },
    ],
    testimonial: {
      quote: "OEFA helped us go from idea to a revenue-generating SaaS in just 5 months. Incredible execution.",
      name: "David Okoye",
      role: "CEO at FinanceFlow",
    },
  },
  {
    id: 5,
    slug: "edulearn-platform",
    title: "EduLearn Platform",
    category: "Web Apps",
    tags: ["React", "Django", "PostgreSQL"],
    description: "Online learning management system with video courses and certification.",
    gradient: "linear-gradient(135deg, hsl(280 70% 55%), hsl(320 80% 55%))",
    overview: "EduLearn wanted to build a comprehensive LMS to compete with established e-learning platforms.",
    problem: "They needed video hosting, progress tracking, certification, and payment — all in a custom-branded experience.",
    solution: "We delivered a React + Django LMS with adaptive video streaming, quiz engine, and automated certificate generation.",
    technologies: ["React", "Django", "PostgreSQL", "AWS S3", "Stripe", "FFmpeg"],
    results: [
      { stat: "10k+", label: "Students enrolled" },
      { stat: "500+", label: "Courses published" },
      { stat: "92%", label: "Course completion rate" },
    ],
    testimonial: {
      quote: "The platform exceeded our expectations. Students love the experience and instructors find it easy to use.",
      name: "Nina Patel",
      role: "Founder at EduLearn",
    },
  },
  {
    id: 6,
    slug: "fashionhub-store",
    title: "FashionHub Store",
    category: "E-commerce",
    tags: ["Shopify Plus", "Custom Theme"],
    description: "Premium fashion e-commerce with AR try-on feature.",
    gradient: "linear-gradient(135deg, hsl(340 80% 55%), hsl(20 90% 55%))",
    overview: "FashionHub sought a premium shopping experience with cutting-edge AR try-on to reduce return rates.",
    problem: "High return rates (35%) and a generic Shopify theme that didn't reflect their luxury brand positioning.",
    solution: "We built a custom Shopify Plus theme with WebAR try-on, AI size recommendations, and a loyalty program.",
    technologies: ["Shopify Plus", "React", "Three.js", "WebAR", "Klaviyo"],
    results: [
      { stat: "50%", label: "Reduction in returns" },
      { stat: "2.5x", label: "Average order value" },
      { stat: "85%", label: "Mobile conversion lift" },
    ],
    testimonial: {
      quote: "The AR feature alone paid for the entire project. Our customers love the virtual try-on experience.",
      name: "Sophie Laurent",
      role: "Creative Director at FashionHub",
    },
  },
  {
    id: 7,
    slug: "logitrack-fleet-erp",
    title: "LogiTrack Fleet ERP",
    category: "ERP Systems",
    tags: ["Angular", ".NET", "MSSQL"],
    description: "Fleet and logistics management ERP for 500-vehicle fleet company.",
    gradient: "linear-gradient(135deg, hsl(200 80% 45%), hsl(230 70% 55%))",
    overview: "LogiTrack needed to modernize fleet management across 500+ vehicles with real-time tracking and automated dispatch.",
    problem: "Paper-based dispatch, no real-time visibility, and maintenance scheduling done manually on spreadsheets.",
    solution: "We delivered an Angular + .NET ERP with GPS integration, predictive maintenance alerts, and automated dispatch.",
    technologies: ["Angular", ".NET", "MSSQL", "Azure", "SignalR", "Power BI"],
    results: [
      { stat: "25%", label: "Fuel cost reduction" },
      { stat: "500+", label: "Vehicles managed" },
      { stat: "60%", label: "Fewer breakdowns" },
    ],
    testimonial: {
      quote: "The ERP completely transformed our logistics operations. We can now manage our entire fleet from one dashboard.",
      name: "Robert Chen",
      role: "Operations Director at LogiTrack",
    },
  },
  {
    id: 8,
    slug: "healthmate-app",
    title: "HealthMate App",
    category: "Mobile Apps",
    tags: ["React Native", "Node.js"],
    description: "Health & wellness tracking app with wearable integration.",
    gradient: "linear-gradient(135deg, hsl(150 70% 45%), hsl(180 80% 45%))",
    overview: "HealthMate wanted a consumer health app that integrates with popular wearables and provides actionable insights.",
    problem: "Existing health apps were fragmented — users needed multiple apps for sleep, fitness, nutrition, and mental health.",
    solution: "We built a unified React Native app with Apple Health/Google Fit integration, AI coaching, and social challenges.",
    technologies: ["React Native", "Node.js", "MongoDB", "Apple HealthKit", "Google Fit"],
    results: [
      { stat: "75k+", label: "Active users" },
      { stat: "4.7★", label: "App Store rating" },
      { stat: "45min", label: "Avg daily engagement" },
    ],
    testimonial: {
      quote: "OEFA understood our vision for holistic health tracking. The wearable integration is seamless.",
      name: "Dr. Maria Santos",
      role: "Founder at HealthMate",
    },
  },
  {
    id: 9,
    slug: "clouddesk-saas",
    title: "CloudDesk SaaS",
    category: "SaaS Products",
    tags: ["Next.js", "Go", "Kubernetes"],
    description: "Multi-tenant help desk SaaS platform, 1000+ businesses.",
    gradient: "linear-gradient(135deg, hsl(250 70% 55%), hsl(290 80% 55%))",
    overview: "CloudDesk needed a scalable help desk platform that could serve thousands of businesses with isolated data.",
    problem: "Existing solutions were expensive, lacked customization, and couldn't scale beyond a few hundred tenants.",
    solution: "We built a Go + Next.js platform with per-tenant isolation, custom branding, AI ticket routing, and real-time chat.",
    technologies: ["Next.js", "Go", "Kubernetes", "PostgreSQL", "Redis", "OpenAI"],
    results: [
      { stat: "1000+", label: "Businesses onboarded" },
      { stat: "99.99%", label: "Platform uptime" },
      { stat: "5x", label: "Faster ticket resolution" },
    ],
    testimonial: {
      quote: "CloudDesk scaled from 10 to 1000 tenants without a hiccup. The architecture OEFA built is rock-solid.",
      name: "James Wright",
      role: "CTO at CloudDesk",
    },
  },
];
