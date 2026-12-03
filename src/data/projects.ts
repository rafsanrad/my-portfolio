import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "rentnest",
    title: "RentNest",
    category: "Rental Marketplace",
    image: "/images/projects/rentnest.png",

    shortDescription:
      "A full-stack rental marketplace connecting landlords and tenants through a streamlined property rental experience.",

    description:
      "RentNest is a full-stack property rental platform where landlords can list and manage properties, while tenants can explore available properties, submit rental requests and make payments. The platform provides role-based access and dedicated dashboards.",

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Stripe",
    ],

    features: [
      "User authentication and authorization",
      "Role-based access control",
      "Property listing and management",
      "Property search and filtering",
      "Rental request management",
      "Tenant and landlord dashboards",
      "Stripe payment integration",
    ],

    challenges: [
      "Managing authentication and role-based permissions.",
      "Handling relationships between users, properties and rental requests.",
      "Integrating Stripe checkout with the rental workflow.",
      "Deploying the frontend and backend separately.",
    ],

    futurePlans: [
      "Real-time messaging between landlords and tenants.",
      "Property reviews and ratings.",
      "Advanced location-based property search.",
      "Automated rental payment reminders.",
    ],

    liveUrl: "https://rentnext-frontend.vercel.app/",
    clientGithub: "https://github.com/rafsanrad/rentnext-frontend",
    serverGithub: "https://github.com/rafsanrad/rentnest-backend",
  },

  {
    slug: "gridguard",
    title: "GridGuard",
    category: "Load Shedding & Power Management",
    image: "/images/projects/gridguard.png",

    shortDescription:
      "A full-stack power management platform designed to simplify load shedding schedules, power outage reporting, service requests and digital payments.",

    description:
      "GridGuard is a full-stack web application designed to improve load shedding and power outage management. The platform connects customers, operators and administrators through dedicated role-based functionalities. It provides a centralized system for managing load shedding schedules, reporting power outages, assigning technicians, processing service requests and handling digital payments. The application uses a modular backend architecture, relational database management and modern frontend technologies to deliver an efficient and user-friendly experience.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Zod",
      "JWT",
      "Stripe",
      "bKash",
    ],

    features: [
      "Role-based access for customers, operators and administrators",
      "Secure authentication and authorization",
      "Load shedding schedule management",
      "Power outage reporting and tracking",
      "Customer service request management",
      "Technician assignment and management",
      "Stripe and bKash payment integration",
      "Payment verification and webhook handling",
      "Redis-based caching",
      "Analytics and reporting",
      "Responsive user interface",
    ],

    challenges: [
      "Implementing secure role-based access control for multiple user roles.",
      "Managing load shedding schedules and power outage workflows.",
      "Handling technician assignments and customer service requests.",
      "Integrating Stripe and bKash payment gateways.",
      "Maintaining payment consistency through webhooks and database transactions.",
      "Optimizing API performance using Redis caching.",
      "Managing server state and API synchronization using TanStack Query.",
      "Maintaining a scalable and modular backend architecture.",
    ],

    futurePlans: [
      "Real-time power outage notifications using WebSockets.",
      "Interactive maps for visualizing affected areas.",
      "AI-powered load shedding prediction.",
      "Automated technician assignment based on location and availability.",
      "Advanced electricity consumption analytics.",
      "Mobile application for customers and technicians.",
      "Automated testing and CI/CD integration.",
    ],

    liveUrl: "https://gridguard-frontend.vercel.app/",
    clientGithub: "https://github.com/rafsanrad/gridguard-frontend",
    serverGithub: "https://github.com/rafsanrad/gridguard-backend",
  },
];
