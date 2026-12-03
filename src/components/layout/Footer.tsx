import Link from "next/link";

import { Code2, Mail, Phone, MapPin, ArrowUp } from "lucide-react";

import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

import { personalInfo } from "@/data/personal";

const quickLinks = [
  { name: "Home", href: "/#home" },
  { name: "About Me", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Education", href: "/#education" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  const currentYear = 2026;

  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      href: personalInfo.socials.github,
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      href: personalInfo.socials.linkedin,
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      href: personalInfo.socials.facebook,
    },
  ];

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="section-container py-14 lg:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link href="/#home" className="inline-flex items-center gap-3">
              <Code2 size={30} className="text-accent-text" />

              <span className="text-3xl font-extrabold tracking-tight text-foreground">
                Rafsan
                <span className="text-accent-text">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-lg leading-8 text-muted-foreground">
              Full Stack Developer passionate about building modern, scalable
              and meaningful digital experiences.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks
                .filter((social) => social.href)
                .map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex size-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-vista-blue hover:bg-vista-blue/10 hover:text-accent-text"
                  >
                    <social.icon size={19} />
                  </a>
                ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-foreground">Quick Links</h3>

            <div className="mt-6 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="w-fit text-muted-foreground transition-colors hover:text-accent-text"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-bold text-foreground">Get in Touch</h3>

            <div className="mt-6 space-y-5">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-start gap-3 text-muted-foreground transition-colors hover:text-accent-text"
              >
                <Mail size={19} className="mt-0.5 shrink-0 text-accent-text" />

                <span className="break-all">{personalInfo.email}</span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-accent-text"
              >
                <Phone size={19} className="shrink-0 text-accent-text" />

                {personalInfo.phone}
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin size={19} className="shrink-0 text-accent-text" />

                {personalInfo.location}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-border pt-7 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm text-muted-foreground">
              © {currentYear} {personalInfo.name}. All rights reserved.
            </p>

            <p className="mt-2 text-xs text-accent-text">
              Built with Next.js & TypeScript.
            </p>
          </div>

          {/* Back to Top */}
          <Link
            href="/#home"
            aria-label="Back to top"
            className="group flex items-center gap-3 text-sm font-medium text-muted-foreground transition-colors hover:text-accent-text"
          >
            Back to top
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:-translate-y-1">
              <ArrowUp size={21} />
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
