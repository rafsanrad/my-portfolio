
"use client";

import { motion } from "motion/react";

import SectionHeading from "@/components/shared/SectionHeading";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-background">
      <div className="section-container">

        <SectionHeading
          subtitle="My tech stack"
          title="Technical Skills"
          description="Technologies and tools I use to build modern, reliable and scalable web applications."
        />

        <div className="grid gap-6 lg:grid-cols-2">

          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h3 className="text-2xl font-bold text-card-foreground">
                {category.title}
              </h3>

              <p className="mt-2 leading-7 text-muted-foreground">
                {category.description}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">

                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex min-h-28 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-background p-4 transition-all duration-300 hover:-translate-y-1 hover:border-vista-blue hover:bg-vista-blue/5 hover:shadow-md"
                  >
                    <skill.icon
                      size={36}
                      style={{
                        color: skill.color || "var(--foreground)",
                      }}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />

                    <span className="text-center text-sm font-semibold text-foreground">
                      {skill.name}
                    </span>
                  </div>
                ))}

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
