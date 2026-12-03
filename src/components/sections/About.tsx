"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Code2, Server, Lightbulb, BookOpen, ArrowRight } from "lucide-react";

import SectionHeading from "@/components/shared/SectionHeading";

const interests = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing readable, maintainable and reusable code.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Building REST APIs, databases and reliable server-side systems.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Finding practical solutions to complex technical problems.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Exploring new technologies and improving my development skills.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-muted/40">
      <div className="section-container">
        <SectionHeading
          subtitle="Get to know me"
          title="About Me"
          description="A little about my journey, interests and passion for development."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">
              Passionate about building
              <span className="text-accent-text">
                {" "}
                meaningful digital experiences.
              </span>
            </h3>

            <div className="mt-6 space-y-5 text-lg leading-8 text-muted-foreground">
              <p>
                My journey into programming started with a curiosity about how
                software and websites work. Over time, that curiosity developed
                into a passion for full-stack web development.
              </p>

              <p>
                I enjoy building modern web applications using Next.js,
                TypeScript, Node.js, Express.js, PostgreSQL and Prisma. I am
                particularly interested in backend development, database design,
                authentication and API development.
              </p>

              <p>
                I believe that learning never stops. I enjoy exploring new
                technologies, solving challenging problems and improving my
                skills through hands-on projects.
              </p>

              <p>
                Outside of programming, I enjoy spending time with friends and
                exploring new interests.
              </p>
            </div>

            <Link
              href="/#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-all hover:-translate-y-1 hover:opacity-90"
            >
              Let us Connect
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          {/* Interest Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {interests.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-vista-blue hover:shadow-lg"
              >
                <div className="mb-5 flex size-14 items-center justify-center rounded-xl bg-vista-blue/15 text-accent-text">
                  <item.icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-card-foreground">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
