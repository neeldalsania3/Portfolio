// Portfolio data - edit this file to update content

export const personalInfo = {
  name: "Neel Dalsania",
  title: "Software Engineer",
  location: "Ahmedabad, India",
  email: "neeldalsania333@gmail.com",
  linkedin: "https://linkedin.com/in/neel-dalsania-a96051225",
  github: "https://github.com/neeldalsania3",
  pitch: "I build scalable web applications with clean code, practical solutions, and better user experiences that solve real-world business problems.",
};

export const about = {
  description:
    "At Alvi Software, I worked on both sides of web applications. I built dashboards in React, Next.js and Vue, and wrote the Node.js APIs that power them.",
  extendedDescription:
    "One of my favorite problems is deciding what each person needs to see. On a food delivery platform, customers need to find a restaurant, restaurant staff need to manage orders, and administrators need to track activity across the platform.",
  highlights: [
    {
      title: "Store operations",
      description: "I built four modules that let store teams manage products, orders, inventory and receipts.",
      icon: "Store",
    },
    {
      title: "Real-time chat",
      description: "I connected customers and trainers through live chat and message notifications alongside their session bookings.",
      icon: "MessagesSquare",
    },
    {
      title: "Role-based access",
      description: "I separated customer, restaurant and admin permissions and implemented session renewal with refresh tokens.",
      icon: "ShieldCheck",
    },
    {
      title: "Live previews",
      description: "I built a preview that lets store teams see how ratings and reviews will appear as they change the widget settings.",
      icon: "PanelsTopLeft",
    },
  ],
};

export interface Experience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  technologies: string[];
  responsibilities: string[];
}

export const experience: Experience[] = [
  {
    company: "Alvi Software Pvt. Ltd.",
    position: "Software Engineer",
    duration: "October 2025 - Present",
    technologies: ["React.js", "Next.js", "Express.js", "Node.js"],
    responsibilities: [
      "Built customer engagement and real-time messaging features with React.js, Next.js, Express.js, Node.js and Vue.js.",
      "Delivered four e-commerce modules for products, orders, inventory and receipts, plus dashboards for three user roles.",
      "Built REST APIs with shared error handling and file uploads to Cloudinary.",
      "Set up role-based access and session renewal for customers, restaurant staff and administrators.",
    ],
  },
];

export interface Project {
  slug: string;
  category: string;
  title: string;
  description: string;
  detailedDescription?: string;
  features?: string[];
  technicalHighlights?: string[];
  impact?: string;
  technologies: string[];
}

export const projects: Project[] = [
  {
    slug: "food-delivery",
    category: "Food delivery",
    title: "Food Delivery Platform",
    description:
      "Customers find restaurants and track orders while staff manage deliveries from their own dashboards.",
    detailedDescription:
      "A customer needs to find a restaurant and follow an order. Restaurant staff need to see what to prepare next. I built separate dashboards for those jobs and a third for administrators overseeing the platform.",
    features: [
      "Built three separate dashboards (Customer, Restaurant, Admin) with distinct workflows and role-based permissions",
      "Implemented MongoDB Aggregation Pipelines for complex restaurant search queries with filters for cuisine, rating, and delivery time",
      "Integrated Redis caching for frequently accessed restaurant data to improve response times",
      "Developed real-time order status tracking and notifications",
    ],
    technicalHighlights: [
      "Role-Based Access Control (RBAC) with dual-token JWT authentication (access + HTTP-only refresh tokens)",
      "Designed the refresh token flow with Claude CLI and checked the implementation in code review.",
      "Password hashing with bcrypt for secure credential storage",
      "Redux Toolkit for centralized state management across dashboards",
      "React Router for navigation and protected routes",
      "MongoDB indexing on restaurant location and rating fields for optimized queries",
    ],
    impact:
      "The platform handles daily orders. Caching restaurant data and indexing location and rating fields improved search performance.",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "JWT",
    ],
  },
  {
    slug: "fitness-consultation",
    category: "Health & fitness",
    title: "Fitness Consultation Platform",
    description:
      "Customers compare trainers, book a session and chat with their trainer in one place.",
    detailedDescription:
      "I built a booking flow that connects trainer availability, appointment reminders and private chat. Customers can filter trainers by specialty and language before choosing a time.",
    features: [
      "Real-time chat system using Socket.io for instant messaging between customers and trainers",
      "Live consultation notifications for booking confirmations and reminders",
      "Advanced search and filtering for finding trainers by specialization, language, and rating",
      "Server-side pagination for efficiently loading large trainer directories",
      "Customer profile management with consultation history",
      "Trainer dashboard for managing availability and appointments",
    ],
    technicalHighlights: [
      "Modular Express.js architecture with separate routes for customers, trainers, bookings, and chats",
      "Used Codex to draft event handlers and tested the chat and notification flows before release.",
      "Socket.io rooms for private one-to-one chat sessions",
      "Rate limiting middleware to prevent API abuse",
      "Mongoose schema design with proper indexing for performance",
      "Custom error handling middleware for consistent API responses",
    ],
    impact:
      "Customers can find an available trainer, book a fitness session, and chat directly with their trainer in one place.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Socket.io"],
  },
  {
    slug: "onsite-manager",
    category: "E-commerce",
    title: "Onsite Manager",
    description:
      "Retail teams manage orders and inventory, track sales and preview customer reviews across stores.",
    detailedDescription:
      "I worked on a shared platform for online stores. Each team manages its own products, orders and inventory, and can preview how a reviews widget will look before it goes live.",
    features: [
      "Multi-tenant architecture supporting multiple enterprise clients with data isolation",
      "Built 4 e-commerce administration modules: Product Management, Order Processing, Inventory Tracking, and Receipt Generation",
      "Interactive Chart.js analytics dashboards displaying sales trends and customer insights",
      "Live preview system for ratings and reviews widget configuration",
      "Reusable Vue.js component library for consistent UI across modules",
      "Responsive design optimized for desktop workflows",
    ],
    technicalHighlights: [
      "Used GitHub Copilot to draft complex table logic and reviewed the generated code.",
      "Centralized Pinia state management for global app state and cross-module communication",
      "Vue.js Options API for maintainable component logic",
      "Dynamic theme system allowing clients to customize widget appearance",
      "Backend-generated JavaScript widgets for website embedding",
      "Lazy loading and code splitting for optimized initial page loads",
      "TypeScript for type-safe component props and store actions",
    ],
    impact:
      "Multiple retail clients use the platform to process daily orders. Shared modules let the team add new stores without rebuilding the dashboard.",
    technologies: ["Vue.js", "Pinia", "Chart.js", "TypeScript"],
  },
];

export interface Education {
  institution: string;
  degree: string;
  field?: string;
  duration: string;
  score: string;
  location?: string;
}

export const education: Education[] = [
  {
    institution: "RK University, Rajkot",
    degree: "B.Tech",
    field: "Computer Engineering",
    duration: "2021 - 2025",
    score: "CGPA 9.17/10",
  },
  {
    institution: "St. Mary's School, Porbandar",
    degree: "12th Board (GSHSEB)",
    duration: "2021",
    score: "87.7%",
  },
  {
    institution: "Atmiya Vidyapeeth, Gandhidham",
    degree: "10th Board (CBSE)",
    duration: "2019",
    score: "91.8%",
  },
];
