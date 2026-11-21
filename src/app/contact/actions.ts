"use server";

import { contactSchema, type ContactField, type ContactInput, type ContactState } from "./schema";

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

const readEnv = () => {
  const env = {
    serviceId: process.env.NEXT_EMAIL_SERVICE_ID,
    templateId: process.env.NEXT_EMAIL_TEMPLATE_ID,
    publicKey: process.env.NEXT_EMAIL_PUBLIC_KEY,
    privateKey: process.env.NEXT_EMAIL_PRIVATE_KEY,
  };
  const missing = Object.entries(env).filter(([, value]) => !value);
  if (missing.length > 0) {
    throw new Error(`Missing EmailJS configuration: ${missing.map(([key]) => key).join(", ")}`);
  }
  return env as Record<keyof typeof env, string>;
};

const sendEmail = async ({ name, email, message }: ContactInput) => {
  const { serviceId, templateId, publicKey, privateKey } = readEnv();

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      // Template variables kept compatible with the existing EmailJS template.
      template_params: { name, from: email, message },
    }),
  });

  if (!response.ok) {
    throw new Error(`EmailJS responded ${response.status}: ${await response.text()}`);
  }
};

export const submitContact = async (_previous: ContactState, formData: FormData): Promise<ContactState> => {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get("company")) {
    return { status: "success", message: "Thanks! Your message is on its way." };
  }

  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      fieldErrors[field] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  try {
    await sendEmail(parsed.data);
    return {
      status: "success",
      message: `Thanks, ${parsed.data.name.split(" ")[0]}! Your message is on its way — I'll get back to you soon.`,
    };
  } catch (error) {
    console.error("[contact] failed to send email", error);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please email me directly instead.",
      values,
    };
  }
};
