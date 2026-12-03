
"use client";

import { motion } from "motion/react";
import {
  GraduationCap,
  CalendarDays,
  MapPin,
} from "lucide-react";

import SectionHeading from "@/components/shared/SectionHeading";

const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution:
      "American International University-Bangladesh (AIUB)",
    duration: "studying in 2nd year",
    location: "Dhaka, Bangladesh",
    description:
      "Developing a strong foundation in programming, data structures, algorithms, database management, object-oriented programming and software engineering.",
    subjects: [
      "Data Structures",
      "Algorithms",
      "Database Systems",
      "OOP",
      "Software Engineering",
    ],
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding bg-muted/40">
      <div className="section-container">

        <SectionHeading
          subtitle="Academic journey"
          title="Education"
          description="My academic background and foundation in computer science."
        />

        <div className="mx-auto max-w-4xl space-y-8">

          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative border-l-2 border-vista-blue/50 pl-7 sm:pl-10"
            >
              <div className="absolute -left-2 top-8 size-3.5 rounded-full border-2 border-background bg-vista-blue" />

              <div className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-vista-blue sm:p-8">

                <div className="mb-5 flex size-14 items-center justify-center rounded-xl bg-vista-blue/15 text-accent-text">
                  <GraduationCap size={30} />
                </div>

                <h3 className="text-2xl font-bold text-card-foreground">
                  {item.degree}
                </h3>

                <h4 className="mt-3 text-lg font-semibold text-accent-text">
                  {item.institution}
                </h4>

                <div className="mt-4 flex flex-wrap gap-5 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={17} />
                    {item.duration}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={17} />
                    {item.location}
                  </div>
                </div>

                <p className="mt-5 text-base leading-8 text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="rounded-full border border-vista-blue/30 bg-vista-blue/10 px-4 py-2 text-sm font-medium text-accent-text"
                    >
                      {subject}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
