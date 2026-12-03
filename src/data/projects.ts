
import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "rentnest",
    title: "RentNest",
    category: "Rental Marketplace",
    image: "/images/projects/rentnest.jpg",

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

    liveUrl: "",
    clientGithub: "",
    serverGithub: "",
  },

  {
    slug: "ph-healthcare",
    title: "PH Healthcare",
    category: "Healthcare Platform",
    image: "/images/projects/ph-healthcare.jpg",

    shortDescription:
      "A healthcare backend designed to manage doctors, patients, appointments and digital payments.",

    description:
      "PH Healthcare is a backend application that simplifies healthcare management through doctor registration, patient accounts, appointment booking, verification workflows and online payment integration. It uses a modular architecture with relational database management.",

    technologies: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Cloudinary",
      "bKash",
    ],

    features: [
      "Doctor and patient account management",
      "Doctor verification workflow",
      "Appointment booking",
      "Role-based authorization",
      "OTP verification",
      "Document and image uploads",
      "bKash payment integration",
    ],

    challenges: [
      "Managing appointment and payment workflows.",
      "Implementing OTP verification using Redis.",
      "Handling file uploads through Cloudinary.",
      "Maintaining consistent error handling across API modules.",
    ],

    futurePlans: [
      "Online video consultations.",
      "Electronic prescription management.",
      "Appointment reminder notifications.",
      "A complete patient-facing frontend.",
    ],

    liveUrl: "",
    clientGithub: "",
    serverGithub: "",
  },

  {
    slug: "apollo-gears",
    title: "Apollo Gears",
    category: "Car Rental Platform",
    image: "/images/projects/apollo-gears.jpg",

    shortDescription:
      "A modern car rental application designed to simplify vehicle discovery and the rental booking process.",

    description:
      "Apollo Gears is a full-stack car rental project built using modern web technologies. The application is designed to provide a convenient experience for users exploring rental vehicles, creating accounts and accessing rental services.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Prisma",
    ],

    features: [
      "User registration and login",
      "Vehicle browsing",
      "Responsive user interface",
      "Database integration",
      "Frontend and backend architecture",
    ],

    challenges: [
      "Connecting the frontend with backend services.",
      "Configuring Prisma and PostgreSQL.",
      "Resolving React hydration issues.",
      "Managing frontend and backend dependencies.",
    ],

    futurePlans: [
      "Advanced vehicle filtering.",
      "Complete rental booking management.",
      "Online payment processing.",
      "Customer reviews and ratings.",
    ],

    liveUrl: "",
    clientGithub: "",
    serverGithub: "",
  },
];
