import emailjs from "@emailjs/browser";
import type { ContactFormData } from "@/schemas/contact.schema";

export async function sendContactEmail(data: ContactFormData) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS configuration is missing.");
  }

  const templateParams = {
    from_name: data.name,
    from_email: data.email,
    subject: data.subject,
    message: data.message,
  };

  return await emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
    limitRate: {
      id: "portfolio-contact",
      throttle: 10000,
    },
  });
}
