import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const CONTACT_LIMITS = {
  name: 100,
  email: 150,
  subject: 150,
  message: 2500,
};

/**
 * Send a contact form message via EmailJS.
 * Recipient address is managed in the EmailJS template settings.
 *
 * @param {{ name: string, email: string, subject: string, message: string, honeypot?: string }} params
 * @returns {Promise<import("@emailjs/browser").EmailJSResponseStatus | { status: number, text: string }>}
 */
export async function sendEmail({ name, email, subject, message, honeypot = "" }) {
  if (honeypot.trim()) {
    return { status: 200, text: "OK" };
  }

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error("Contact delivery service is not configured.");
  }

  const trimmed = {
    name: (name?.trim() ?? "").slice(0, CONTACT_LIMITS.name),
    email: (email?.trim() ?? "").slice(0, CONTACT_LIMITS.email),
    subject: (subject?.trim() ?? "").slice(0, CONTACT_LIMITS.subject),
    message: (message?.trim() ?? "").slice(0, CONTACT_LIMITS.message),
  };

  if (!trimmed.name || !trimmed.email || !trimmed.subject || !trimmed.message) {
    throw new Error("All fields are required.");
  }

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      name: trimmed.name,
      email: trimmed.email,
      subject: trimmed.subject,
      message: trimmed.message,
      time: new Date().toLocaleString(),
      from_name: trimmed.name,
      reply_to: trimmed.email,
    },
    PUBLIC_KEY
  );
}
