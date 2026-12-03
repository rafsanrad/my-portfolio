
"use client";

import { motion } from "motion/react";
import { Code2, CheckCircle2 } from "lucide-react";

import SectionHeading from "@/components/shared/SectionHeading";

const experiences = [
  {
    title: "Full Stack Web Development",
    organization: "Personal & Academic Projects",
    duration: "Ongoing",
    responsibilities: [
      "Developing responsive web applications using Next.js, React and TypeScript.",
      "Building RESTful APIs using Node.js and Express.js.",
      "Designing relational databases with PostgreSQL and Prisma ORM.",
      "Implementing authentication, authorization and role-based access control.",
      "Integrating payment gateways and third-party services.",
      "Deploying full-stack applications using Vercel and cloud services.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-background">
      <div className="section-container">

        <SectionHeading
          subtitle="Practical experience"
          title="Development Journey"
          description="Applying my technical knowledge through hands-on projects and real-world development challenges."
        />

        <div className="mx-auto max-w-4xl space-y-6">

          {experiences.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-vista-blue sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">

                <div className="flex items-start gap-4">

                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-vista-blue/15 text-accent-text">
                    <Code2 size={28} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-card-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-semibold text-accent-text">
                      {item.organization}
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground">
                  {item.duration}
                </span>

              </div>

              <div className="mt-7 space-y-4">

                {item.responsibilities.map((responsibility) => (
                  <div
                    key={responsibility}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-1 shrink-0 text-accent-text"
                    />

                    <p className="leading-7 text-muted-foreground">
                      {responsibility}
                    </p>
                  </div>
                ))}

              </div>

              <div className="mt-7 flex flex-wrap gap-2">

                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-vista-blue/30 bg-vista-blue/10 px-4 py-2 text-sm font-medium text-accent-text"
                  >
                    {technology}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
