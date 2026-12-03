import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-2 hover:border-vista-blue hover:shadow-xl">
      {/* Project Image */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-video overflow-hidden bg-muted"
      >
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* Project Content */}
      <div className="flex flex-1 flex-col p-6">
        <span className="text-sm font-semibold text-accent-text">
          {project.category}
        </span>

        <h3 className="mt-3 text-2xl font-extrabold text-card-foreground">
          {project.title}
        </h3>

        <p className="mt-4 leading-7 text-muted-foreground">
          {project.shortDescription}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-vista-blue/15 px-3 py-1.5 text-xs font-semibold text-accent-text"
            >
              {tech}
            </span>
          ))}

          {project.technologies.length > 4 && (
            <span className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto pt-7">
          <Link
            href={`/projects/${project.slug}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            View Details
            <ArrowUpRight size={18} />
          </Link>

          <div className="mt-4 flex items-center justify-center gap-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent-text"
              >
                <Globe size={17} />
                Live Demo
              </a>
            )}

            {(project.clientGithub || project.serverGithub) && (
              <a
                href={project.clientGithub || project.serverGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent-text"
              >
                <FaGithub size={17} />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
