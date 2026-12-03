"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

import { ArrowRight, Download, MapPin, Mail } from "lucide-react";

import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

import { personalInfo } from "@/data/personal";
import MeteorBackground from "@/components/shared/MeteorBackground";

export default function Hero() {
  const [resumeMessage, setResumeMessage] = useState(false);

  const socialLinks = [
    {
      name: "GitHub",
      href: personalInfo.socials.github,
      icon: FaGithub,
    },
    {
      name: "LinkedIn",
      href: personalInfo.socials.linkedin,
      icon: FaLinkedinIn,
    },
    {
      name: "Facebook",
      href: personalInfo.socials.facebook,
      icon: FaFacebookF,
    },
  ];

  const primaryButton =
    "inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-1 hover:opacity-90";

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-96px)] items-center overflow-hidden py-10 lg:py-18"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 size-[500px] rounded-full bg-vista-blue/20 blur-[150px]"
      />

      {/* Meteor Shower Background */}
      <MeteorBackground />

      <div className="section-container relative z-10 grid items-center gap-14 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          {/* Availability */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent-text">
            <span className="size-2 rounded-full bg-green-500" />
            Open to opportunities
          </div>

          <p className="mb-3 text-lg font-medium text-muted-foreground">
            Hello, I am
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-5xl xl:text-6xl">
            {personalInfo.fullName}
            <span className="text-accent-text">.</span>
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-accent-text sm:text-3xl">
            {personalInfo.designation}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground lg:mx-0 lg:text-lg">
            {personalInfo.description}
          </p>

          {/* Location */}
          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start">
            <MapPin size={16} className="text-accent-text" />
            {personalInfo.location}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            {personalInfo.resume ? (
              <a href={personalInfo.resume} download className={primaryButton}>
                <Download size={18} />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setResumeMessage(true)}
                className={primaryButton}
              >
                <Download size={18} />
                Download Resume
              </button>
            )}

            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-primary/40 px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:-translate-y-1 hover:bg-muted"
            >
              View Projects
              <ArrowRight size={18} />
            </Link>
          </div>

          {resumeMessage && (
            <p role="status" className="mt-3 text-sm text-muted-foreground">
              My resume will be available soon.
            </p>
          )}

          {/* Social Links */}
          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            {socialLinks
              .filter((social) => social.href)
              .map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex size-11 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-all hover:-translate-y-1 hover:border-accent hover:text-accent-text"
                >
                  <social.icon size={20} />
                </a>
              ))}

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email"
              className="flex size-11 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-all hover:-translate-y-1 hover:border-accent hover:text-accent-text"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[420px]">
            <div className="absolute -inset-3 rounded-3xl border border-accent/50" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-accent/40 bg-muted">
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.fullName}
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 350px, 420px"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-oxford-blue/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-5 -right-3 rounded-xl border border-border bg-card px-5 py-3 shadow-xl sm:-right-6">
              <p className="font-mono text-sm font-semibold text-accent-text">
                {"<Developer />"}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Learn. Build. Improve.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
