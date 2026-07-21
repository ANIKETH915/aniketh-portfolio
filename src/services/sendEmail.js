import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * Send a contact form message via EmailJS.
 * Template variables: name, email, subject, message, time
 * Recipient is configured in the EmailJS template (anikethbhat2@gmail.com).
 *
 * @param {{ name: string, email: string, subject: string, message: string }} params
 * @returns {Promise<import("@emailjs/browser").EmailJSResponseStatus>}
 */
export async function sendEmail({ name, email, subject, message }) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error(
      "EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY."
    );
  }

  const trimmed = {
    name: name?.trim() ?? "",
    email: email?.trim() ?? "",
    subject: subject?.trim() ?? "",
    message: message?.trim() ?? "",
  };

  if (!trimmed.name || !trimmed.email || !trimmed.subject || !trimmed.message) {
    throw new Error("All fields are required.");
  }

  return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    {
      name: trimmed.name,
      email: trimmed.email,
      subject: trimmed.subject,
      message: trimmed.message,
      time: new Date().toLocaleString(),
      from_name: trimmed.name,
      reply_to: trimmed.email,
      to_email: "anikethbhat2@gmail.com",
    },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );
}
