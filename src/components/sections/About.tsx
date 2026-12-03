"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  Code2,
  Server,
  Lightbulb,
  BookOpen,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import SectionHeading from "@/components/shared/SectionHeading";
import { personalInfo } from "@/data/personal";

const strengths = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing readable, reusable and maintainable code with a focus on quality.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Building secure APIs, scalable architectures and efficient database systems.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Breaking down complex problems and turning them into practical solutions.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Exploring modern technologies and improving my skills every day.",
  },
];

const highlights = [
  {
    value: "Full Stack",
    label: "Development Focus",
  },
  {
    value: "3+",
    label: "Major Projects",
  },
  {
    value: "Always",
    label: "Learning & Growing",
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden bg-muted/40"
    >
      {/* Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 size-[400px] rounded-full bg-vista-blue/10 blur-[120px]"
      />

      <div className="section-container relative">
        <SectionHeading
          subtitle="Get to know me"
          title="About Me"
          description="A little about my journey, interests and passion for development."
        />

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
            }}
          >
            {/* Small Label */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent-text">
              <Sparkles size={16} />A passionate developer
            </div>

            {/* Main Heading */}
            <h3 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl xl:text-5xl">
              Turning ideas into{" "}
              <span className="text-accent-text">digital experiences.</span>
            </h3>

            {/* Introduction */}
            <div className="mt-7 space-y-5 text-justify text-base leading-8 text-muted-foreground lg:text-lg">
              <p>
                Hello! I am{" "}
                <span className="font-semibold text-foreground">
                  {personalInfo.fullName}
                </span>
                , a passionate Full Stack Developer who enjoys building modern,
                functional and user-friendly web applications.
              </p>

              <p>
                My programming journey started with curiosity about how software
                works. Over time, that curiosity developed into a passion for
                building complete web applications, from designing interactive
                interfaces to developing backend systems.
              </p>

              <p>
                I enjoy working with technologies such as{" "}
                <span className="font-semibold text-accent-text">
                  Next.js, TypeScript, Node.js, Express.js, PostgreSQL and
                  Prisma.
                </span>{" "}
                I am particularly interested in backend architecture, API
                development, authentication and database management.
              </p>

              <p>
                Beyond coding, I enjoy exploring new technologies, learning new
                concepts and challenging myself to become a better developer. I
                believe that continuous learning and consistency are essential
                for long-term growth.
              </p>
            </div>

            {/* Contact Button */}
            <Link
              href="/#contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:opacity-90"
            >
              Say Hello
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>

          {/* Right Content - Strength Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {strengths.map((strength, index) => {
              const Icon = strength.icon;

              return (
                <motion.article
                  key={strength.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-vista-blue hover:shadow-lg xl:p-7"
                >
                  {/* Hover Background Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-vista-blue/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Icon */}
                  <div className="relative flex size-14 items-center justify-center rounded-xl bg-accent/15 text-accent-text transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon size={27} />
                  </div>

                  {/* Title */}
                  <h4 className="relative mt-6 text-lg font-bold text-foreground">
                    {strength.title}
                  </h4>

                  {/* Description */}
                  <p className="relative mt-3 text-sm leading-7 text-muted-foreground">
                    {strength.description}
                  </p>

                  {/* Bottom Accent Line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.75 origin-left scale-x-0 bg-vista-blue transition-transform duration-300 group-hover:scale-x-100"
                  />
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Highlights */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mt-16 grid divide-y divide-border rounded-2xl border border-border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-20"
        >
          {highlights.map((highlight) => (
            <div
              key={highlight.label}
              className="px-6 py-8 text-center lg:py-10"
            >
              <p className="text-3xl font-extrabold tracking-tight text-accent-text lg:text-4xl">
                {highlight.value}
              </p>

              <p className="mt-3 text-sm font-medium text-muted-foreground sm:text-base">
                {highlight.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
