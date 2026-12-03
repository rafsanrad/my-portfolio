import { FaMobileAlt } from "react-icons/fa";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiRedis,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiStripe,
  SiJsonwebtokens,
} from "react-icons/si";
import {
  SiZod,
  SiReactquery,
  SiReacthookform,
  SiFramer,
  SiCloudinary,
} from "react-icons/si";

import { TbApi, TbWebhook, TbUsersGroup, TbMail } from "react-icons/tb";

export const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#663399" },
      { name: "JavaScript", icon: SiJavascript, color: "#EAB308" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#149ECA" },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "shadcn/ui", icon: SiShadcnui },
      {
        name: "TanStack Query",
        icon: SiReactquery,
        color: "#FF4154",
      },
      {
        name: "React Hook Form",
        icon: SiReacthookform,
        color: "#EC5990",
      },
      {
        name: "Motion",
        icon: SiFramer,
        color: "#0055FF",
      },
    ],
  },
  {
    title: "Backend Development",
    description: "Developing secure APIs and server-side applications.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Stripe", icon: SiStripe, color: "#635BFF" },
      {
        name: "bKash Payment",
        icon: FaMobileAlt,
        color: "#E2136E",
      },
      {
        name: "REST API",
        icon: TbApi,
        color: "#7C9ED9",
      },
      {
        name: "RBAC",
        icon: TbUsersGroup,
        color: "#10B981",
      },
      {
        name: "Zod",
        icon: SiZod,
        color: "#3E67B1",
      },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        color: "#3448C5",
      },
      {
        name: "Webhooks",
        icon: TbWebhook,
        color: "#7C9ED9",
      },
    ],
  },
  {
    title: "Database & ORM",
    description: "Managing structured data and database operations.",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Prisma", icon: SiPrisma },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
    ],
  },
  {
    title: "Tools & Deployment",
    description: "Tools for development, collaboration and deployment.",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel },
      {
        name: "EmailJS",
        icon: TbMail,
        color: "#F59E0B",
      },
    ],
  },
];
