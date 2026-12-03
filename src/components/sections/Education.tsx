"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import {
  GraduationCap,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import SectionHeading from "@/components/shared/SectionHeading";

const education = {
  institution: "American International University-Bangladesh",
  degree: "B.Sc. in Computer Science & Engineering",
  location: "Dhaka, Bangladesh",
  duration: "Feb 2025 - Dec 2028",
  cgpa: "3.86/4.00",
  logo: "/images/aiub-logo.svg",
  website: "https://www.aiub.edu/",
  description:
    "Building a strong academic foundation in computer science, software engineering, problem solving and modern application development.",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Software Engineering",
  ],
};

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="section-padding relative overflow-hidden bg-muted/40"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 size-[400px] rounded-full bg-vista-blue/10 blur-[120px]"
      />

      <div className="section-container relative">
        <SectionHeading
          subtitle="My academic journey"
          title="Education"
          description="The academic foundation behind my passion for technology and software development."
        />

        {/* Timeline Container */}
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
            }}
            className="relative pl-0 sm:pl-16"
          >
            {/* Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-5 top-5 hidden w-0.5 bg-linear-to-b from-vista-blue to-vista-blue/10 sm:block"
            />

            {/* Timeline Icon */}
            <div className="absolute left-0 top-0 hidden size-11 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-md sm:flex">
              <GraduationCap size={21} />
            </div>

            {/* Education Card */}
            <article className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-vista-blue hover:shadow-lg sm:p-8 lg:p-10">
              {/* Decorative Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-vista-blue/10 blur-3xl"
              />

              {/* University Information */}
              <div className="relative flex flex-col items-start gap-6 sm:flex-row">
                {/* University Logo */}
                <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-border bg-white p-3 sm:size-28">
                  <Image
                    src={education.logo}
                    alt="AIUB university logo"
                    fill
                    sizes="112px"
                    className="object-contain p-3"
                  />
                </div>

                <div className="flex-1">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent-text">
                    <GraduationCap size={15} />
                    Undergraduate Degree
                  </div>

                  <h3 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                    {education.institution}
                  </h3>

                  <p className="mt-3 text-lg font-semibold text-accent-text sm:text-xl">
                    {education.degree}
                  </p>

                  {/* Location and Duration */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <MapPin size={17} className="text-accent-text" />
                      {education.location}
                    </span>

                    <span className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-accent-text" />
                      {education.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-border" />

              {/* Description */}
              <p className="text-justify text-base leading-8 text-muted-foreground lg:text-lg">
                {education.description}
              </p>

              {/* CGPA */}
              {education.cgpa && (
                <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-3">
                  <GraduationCap size={22} className="text-accent-text" />

                  <span className="text-sm font-medium text-muted-foreground">
                    CGPA
                  </span>

                  <span className="text-xl font-bold text-accent-text">
                    {education.cgpa}
                  </span>
                </div>
              )}

              {/* Relevant Coursework */}
              <div className="mt-8">
                <h4 className="flex items-center gap-2 text-lg font-bold text-foreground">
                  <BookOpen size={20} className="text-accent-text" />
                  Relevant Coursework
                </h4>

                <div className="mt-4 flex flex-wrap gap-3">
                  {education.coursework.map((subject) => (
                    <span
                      key={subject}
                      className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-vista-blue hover:bg-vista-blue/10 hover:text-accent-text"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-border" />

              {/* University Website */}
              <div className="flex justify-center sm:justify-end">
                <a
                  href={education.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:border-vista-blue hover:text-accent-text"
                >
                  University Website
                  <ArrowUpRight
                    size={17}
                    className="text-accent-text transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              </div>

              {/* Animated Bottom Border */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.75 origin-left scale-x-0 bg-vista-blue transition-transform duration-500 group-hover:scale-x-100"
              />
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
