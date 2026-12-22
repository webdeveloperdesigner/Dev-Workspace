"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/lib/data";
import { useLanguage } from "./language-provider";
import { ExternalLink, ArrowUpRight, ImageOff } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { language } = useLanguage();

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-border/70 bg-card/60 glass-card font-sans transition-colors duration-200 hover:border-border">
      {/* Project Preview Area */}
      <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-t-[18px] border-b border-border/50 bg-muted/40">
        {project.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted/40 text-muted-foreground">
            <ImageOff className="h-7 w-7 opacity-60" />
            <span className="font-mono text-[11px] font-medium tracking-widest uppercase">
              NO PREVIEW AVAILABLE
            </span>
          </div>
        )}

        {/* Floating Action Buttons */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050505] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-zinc-900"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Website</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050505] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-zinc-900"
            >
              <FaGithub className="h-3.5 w-3.5" />
              <span>Source</span>
            </a>
          )}
        </div>
      </div>

      {/* Project Information */}
      <div className="flex flex-1 flex-col justify-between gap-6 p-7">
        <div>
          <Link
            href={`/projects/${project.slug}`}
            className="flex items-start justify-between gap-3"
          >
            <h3 className="text-[18px] sm:text-[20px] font-bold leading-snug tracking-[-0.02em] text-foreground">
              {project.title}
            </h3>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </Link>

          {project.date && (
            <p className="mt-1 text-[13px] font-medium text-muted-foreground">
              {project.date}
            </p>
          )}

          <p className="mt-2.5 text-[13px] sm:text-[14px] leading-[1.55] text-muted-foreground">
            {project.description[language]}
          </p>
        </div>

        {/* Technology Stack */}
        <div className="mt-auto flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[10px] border border-border/70 bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
