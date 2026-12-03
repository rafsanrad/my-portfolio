"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

import { Code2, Menu, X, ArrowUpRight } from "lucide-react";

import ThemeToggle from "@/components/shared/ThemeToggle";
import useActiveSection from "@/hooks/useActiveSection";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Education", id: "education" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeSection = useActiveSection();
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="flex h-24 w-full items-center justify-between gap-5 px-5 md:px-8 xl:px-10"
      >
        {/* Logo */}
        <Link
          href="/#home"
          onClick={() => setIsMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6">
            <Code2 size={25} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Rafsan
            <span className="text-accent-text">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeSection === link.id;

            return (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative whitespace-nowrap py-3 text-base font-semibold transition-colors duration-300 2xl:text-lg ${
                  isActive
                    ? "text-accent-text"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}

                {isActive && (
                  <motion.span
                    layoutId="active-nav-link"
                    className="absolute inset-x-0 bottom-0 h-0.75 rounded-full bg-vista-blue"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle />

          {/* Desktop CTA */}
          <Link
            href="/#contact"
            className="group hidden items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-all duration-300 hover:opacity-90 xl:inline-flex"
          >
            Let us Talk
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="flex size-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-muted xl:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-background xl:hidden"
          >
            <div className="max-h-[calc(100dvh-96px)] overflow-y-auto px-5 py-6 md:px-8">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = isHomePage && activeSection === link.id;

                  return (
                    <Link
                      key={link.id}
                      href={`/#${link.id}`}
                      onClick={() => setIsMenuOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`rounded-xl px-5 py-3.5 text-base font-semibold transition-colors ${
                        isActive
                          ? "bg-vista-blue/15 text-accent-text"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/#contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 font-semibold text-primary-foreground"
              >
                Let us Talk
                <ArrowUpRight size={19} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
