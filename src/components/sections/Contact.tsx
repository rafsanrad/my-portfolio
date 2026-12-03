"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "motion/react";

import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";

import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

import SectionHeading from "@/components/shared/SectionHeading";
import { personalInfo } from "@/data/personal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: "",
    },
  ];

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(formData.subject);

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`,
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setStatus(
      "Your message is ready. Please send it from your email application.",
    );
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-vista-blue focus:ring-2 focus:ring-vista-blue/20";

  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <SectionHeading
          subtitle="Get in touch"
          title="Let's Work Together"
          description="Have a project in mind, a job opportunity, or just want to say hello? I'd love to hear from you."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-foreground">
              Contact Information
            </h3>

            <p className="mt-4 max-w-lg text-lg leading-8 text-muted-foreground">
              I am open to discussing new projects, full-stack development
              opportunities, collaborations and innovative ideas.
            </p>

            <div className="mt-8 space-y-5">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center gap-5 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-vista-blue hover:shadow-md"
                >
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-vista-blue/15 text-accent-text">
                    <item.icon size={25} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {item.label}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block break-all font-semibold text-foreground transition-colors hover:text-accent-text"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-semibold text-foreground">
                        {item.value}
                      </p>
                    )}
                  </div>

                  {item.href && (
                    <ArrowUpRight
                      size={19}
                      className="shrink-0 text-muted-foreground transition-colors group-hover:text-accent-text"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-9">
              <h4 className="text-lg font-bold text-foreground">
                Connect with me
              </h4>

              <div className="mt-4 flex flex-wrap gap-4">
                {socialLinks
                  .filter((social) => social.href)
                  .map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex size-12 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-vista-blue hover:bg-vista-blue/10 hover:text-accent-text"
                    >
                      <social.icon size={21} />
                    </a>
                  ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-9"
          >
            <h3 className="text-3xl font-bold text-card-foreground">
              Send a Message
            </h3>

            <p className="mt-3 text-muted-foreground">
              Fill out the form below to get in touch.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  placeholder="Project opportunity"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      subject: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg"
              >
                <Send size={19} />
                Send Message
              </button>

              {status && (
                <p
                  role="status"
                  className="text-center text-sm text-accent-text"
                >
                  {status}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
