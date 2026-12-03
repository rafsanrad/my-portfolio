import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  CheckCircle2,
  Code2,
  Target,
  Rocket,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static project routes
export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Generate dynamic metadata
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Rafsan Rad`,
    description: project.shortDescription,
  };
}

// Parent Component
export default function ProjectDetailsPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectDetailsSkeleton />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}

// Project Details Component
async function ProjectDetails({ params }: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background py-12 lg:py-20">
      <div className="section-container">
        {/* Back Button */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-semibold text-muted-foreground transition-colors hover:text-accent-text"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>

        {/* Project Heading */}
        <div className="mt-10">
          <span className="rounded-full border border-vista-blue/30 bg-vista-blue/10 px-4 py-2 text-sm font-semibold text-accent-text">
            {project.category}
          </span>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-foreground md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
            {project.shortDescription}
          </p>
        </div>

        {/* Project Links */}
        <div className="mt-8 flex flex-wrap gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Globe size={19} />
              Live Website
              <ArrowUpRight size={17} />
            </a>
          )}

          {project.clientGithub && (
            <a
              href={project.clientGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 font-semibold text-foreground transition-colors hover:border-vista-blue"
            >
              <FaGithub size={19} />
              Client Repository
            </a>
          )}

          {project.serverGithub && (
            <a
              href={project.serverGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 font-semibold text-foreground transition-colors hover:border-vista-blue"
            >
              <FaGithub size={19} />
              Server Repository
            </a>
          )}
        </div>

        {/* Project Screenshot */}
        <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-border bg-muted shadow-lg">
          <Image
            src={project.image}
            alt={`${project.title} project screenshot`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 84vw"
            className="object-cover object-top"
          />
        </div>

        {/* Project Overview and Technology Stack */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[2fr_1fr]">
          {/* Overview */}
          <div className="rounded-2xl border border-border bg-card p-7 sm:p-9">
            <h2 className="text-3xl font-bold text-card-foreground">
              Project Overview
            </h2>

            <p className="mt-5 text-lg leading-9 text-muted-foreground">
              {project.description}
            </p>
          </div>

          {/* Technology Stack */}
          <div className="rounded-2xl border border-border bg-card p-7">
            <div className="flex items-center gap-3">
              <Code2 className="text-accent-text" size={25} />

              <h2 className="text-2xl font-bold text-card-foreground">
                Technology Stack
              </h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-vista-blue/30 bg-vista-blue/10 px-4 py-2 text-sm font-semibold text-accent-text"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Key Features */}
        <section className="mt-8 rounded-2xl border border-border bg-card p-7 sm:p-9">
          <h2 className="text-3xl font-bold text-card-foreground">
            Key Features
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {project.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-accent-text"
                />

                <p className="leading-7 text-muted-foreground">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges and Future Plans */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Challenges */}
          <section className="rounded-2xl border border-border bg-card p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <Target size={27} className="text-accent-text" />

              <h2 className="text-2xl font-bold text-card-foreground">
                Challenges Faced
              </h2>
            </div>

            <div className="mt-7 space-y-5">
              {project.challenges.map((challenge, index) => (
                <div key={challenge} className="flex items-start gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-vista-blue/15 text-sm font-bold text-accent-text">
                    {index + 1}
                  </span>

                  <p className="leading-7 text-muted-foreground">{challenge}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Future Improvements */}
          <section className="rounded-2xl border border-border bg-card p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <Rocket size={27} className="text-accent-text" />

              <h2 className="text-2xl font-bold text-card-foreground">
                Future Improvements
              </h2>
            </div>

            <div className="mt-7 space-y-5">
              {project.futurePlans.map((plan, index) => (
                <div key={plan} className="flex items-start gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-vista-blue/15 text-sm font-bold text-accent-text">
                    {index + 1}
                  </span>

                  <p className="leading-7 text-muted-foreground">{plan}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ArrowLeft size={20} />
            Explore More Projects
          </Link>
        </div>
      </div>
    </main>
  );
}

// Independent Loading Skeleton Component
function ProjectDetailsSkeleton() {
  return (
    <main
      className="min-h-screen bg-background py-12 lg:py-20"
      role="status"
      aria-label="Loading project details"
    >
      <div className="section-container animate-pulse">
        {/* Back Button */}
        <div className="h-6 w-40 rounded-md bg-muted" />

        {/* Category */}
        <div className="mt-10 h-8 w-40 rounded-full bg-muted" />

        {/* Project Title */}
        <div className="mt-6 h-14 w-2/3 rounded-lg bg-muted" />

        {/* Description */}
        <div className="mt-6 space-y-3">
          <div className="h-5 w-full rounded bg-muted" />
          <div className="h-5 w-3/4 rounded bg-muted" />
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">
          <div className="h-12 w-40 rounded-xl bg-muted" />
          <div className="h-12 w-40 rounded-xl bg-muted" />
        </div>

        {/* Project Image */}
        <div className="mt-10 aspect-video rounded-2xl bg-muted" />

        {/* Project Information */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="h-56 rounded-2xl bg-muted" />
          <div className="h-56 rounded-2xl bg-muted" />
        </div>
      </div>
    </main>
  );
}
