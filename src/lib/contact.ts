import { contact, contactSection } from "@/content/site";

export type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

/** The inquiry as a clear WhatsApp message to Masha (bold labels, one field per line). */
export function whatsappMessage(p: ContactPayload): string {
  const f = contactSection.fields;
  const lines = ["*פנייה חדשה מהאתר*", "", `*${f.name}:* ${p.name}`, `*${f.phone}:* ${p.phone}`];
  if (p.email) lines.push(`*${f.email}:* ${p.email}`);
  if (p.message) lines.push("", "*הודעה:*", p.message);
  return lines.join("\n");
}

export function whatsappUrl(p: ContactPayload): string {
  const phone = contact.whatsapp.match(/phone=(\d+)/)?.[1] ?? "972506769022";
  return `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage(p))}`;
}

/**
 * Sends a contact-form inquiry.
 * Right now: opens WhatsApp with the inquiry pre-filled to Masha's number (the visitor taps "send").
 * LOVABLE INTEGRATION: also call a backend function that
 * (1) saves the row to a `contact_submissions` table,
 * (2) emails it to masha.harry5@gmail.com (e.g. via Resend), and optionally
 * (3) pushes it to Masha's WhatsApp automatically (WhatsApp Business Cloud API / Twilio),
 *     so it arrives even if the visitor doesn't tap send.
 */
export async function submitContact(payload: ContactPayload): Promise<void> {
  console.info("contact submission", payload);
  await new Promise((r) => setTimeout(r, 400));
}
