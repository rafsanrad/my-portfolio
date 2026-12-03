"use client";

import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Mail, Phone, MapPin, Send, Loader2, ArrowUpRight } from "lucide-react";

import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

import SectionHeading from "@/components/shared/SectionHeading";
import { personalInfo } from "@/data/personal";

import { contactSchema, type ContactFormData } from "@/schemas/contact.schema";

import { sendContactEmail } from "@/services/email.service";

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60";

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await sendContactEmail(data);

      toast.success("Message sent successfully!", {
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      reset();
    } catch (error) {
      console.error("EmailJS error:", error);

      toast.error("Failed to send message", {
        description: "Please try again later or contact me directly by email.",
      });
    }
  };

  const contactItems = [
    {
      title: "Email Address",
      value: personalInfo.email,
      icon: Mail,
      href: `mailto:${personalInfo.email}`,
    },
    {
      title: "Phone Number",
      value: personalInfo.phone,
      icon: Phone,
      href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    },
    {
      title: "Location",
      value: personalInfo.location,
      icon: MapPin,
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

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="section-container">
        <SectionHeading
          subtitle="Get in Touch"
          title="Let's Work Together"
          description="Have a project in mind, a job opportunity, or just want to say hello? I'd love to hear from you."
        />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-3xl font-bold text-foreground">
              Contact Information
            </h3>

            <p className="mt-4 max-w-lg text-lg leading-8 text-muted-foreground">
              I am open to discussing new projects, development opportunities,
              and collaborations. Feel free to reach out through any of the
              following channels.
            </p>

            <div className="mt-8 space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-vista-blue/15 text-accent-text">
                      <Icon size={24} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-muted-foreground">
                        {item.title}
                      </p>

                      <p className="mt-1 break-words font-semibold text-foreground">
                        {item.value}
                      </p>
                    </div>

                    {item.href && (
                      <ArrowUpRight
                        size={19}
                        className="shrink-0 text-muted-foreground transition-colors group-hover:text-accent-text"
                      />
                    )}
                  </>
                );

                const cardClass =
                  "group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-vista-blue";

                return item.href ? (
                  <a key={item.title} href={item.href} className={cardClass}>
                    {content}
                  </a>
                ) : (
                  <div key={item.title} className={cardClass}>
                    {content}
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <h4 className="text-xl font-bold text-foreground">
                Connect with Me
              </h4>

              <div className="mt-5 flex flex-wrap gap-3">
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
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10"
          >
            <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
              Send Me a Message
            </h3>

            <p className="mt-3 leading-7 text-muted-foreground">
              Fill out the form below and I will get back to you as soon as
              possible.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 space-y-6"
              noValidate
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`${inputClass} ${
                    errors.name ? "border-red-500" : ""
                  }`}
                  {...register("name")}
                />

                {errors.name && (
                  <p
                    id="name-error"
                    role="alert"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${inputClass} ${
                    errors.email ? "border-red-500" : ""
                  }`}
                  {...register("email")}
                />

                {errors.email && (
                  <p
                    id="email-error"
                    role="alert"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.email.message}
                  </p>
                )}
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
                  placeholder="What would you like to discuss?"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.subject}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className={`${inputClass} ${
                    errors.subject ? "border-red-500" : ""
                  }`}
                  {...register("subject")}
                />

                {errors.subject && (
                  <p
                    id="subject-error"
                    role="alert"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.subject.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me more about your project or opportunity..."
                  disabled={isSubmitting}
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={`${inputClass} resize-y ${
                    errors.message ? "border-red-500" : ""
                  }`}
                  {...register("message")}
                />

                {errors.message && (
                  <p
                    id="message-error"
                    role="alert"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={19} />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-6 text-muted-foreground">
                Your information will only be used to respond to your inquiry.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
