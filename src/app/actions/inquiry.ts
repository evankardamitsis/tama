"use server";

import { enquiryEmail, guestEmail, LOGO_CID, LOGO_PNG_BASE64, type Enquiry } from "@/lib/enquiryEmail";
import { getSiteSettings } from "@/lib/content";

/* Absolute links in the email (the logo, the site) need the live domain. */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://tamamykonos.com");

export type InquiryState = { status: "idle" | "success" | "error"; message?: string; note?: string };

const REQUIRED = ["Please add your full name.", "Please add an email address.", "Please choose how you are enquiring."];

const THANKS: InquiryState = {
  status: "success",
  message: "Thank you for your enquiry. Our team will be in touch to discuss your stay.",
  note: "Your enquiry does not confirm a reservation.",
};

type Mail = { to: string[]; replyTo: string; subject: string; text: string; html: string };

/**
 * Sends one email through Resend. Returns false when it is not configured
 * or Resend did not accept it.
 *
 * Set on Vercel (Settings → Environment Variables):
 *   RESEND_API_KEY  the Resend key (sending access is enough)
 *   ENQUIRY_TO      the team inbox, or several separated by commas
 *   ENQUIRY_FROM    optional; defaults to "Villa Tama <enquiries@tamamykonos.com>"
 *                   (its domain must be verified in Resend)
 */
async function send(mail: Mail, what: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !mail.to.length) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || "Villa Tama <enquiries@tamamykonos.com>",
        to: mail.to,
        reply_to: mail.replyTo,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        attachments: [{ filename: "tama.png", content: LOGO_PNG_BASE64, content_id: LOGO_CID }],
      }),
    });
    if (!res.ok) console.error(`[enquiry] Resend refused the ${what}:`, res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error(`[enquiry] could not reach Resend for the ${what}:`, err);
    return false;
  }
}

/** Handles the "Plan Your Stay" enquiry. */
export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const enquiringAs = get("enquiringAs");
  const agency = get("agency");
  const arrival = get("arrival");
  const departure = get("departure");
  const flexible = formData.get("flexible") === "on";
  const undecided = formData.get("undecided") === "on";
  const adults = get("adults");
  const children = get("children") || "0";
  const message = get("message");
  const human = formData.get("human") === "on";
  const honeypot = get("company");

  const fail = (m: string): InquiryState => ({ status: "error", message: m });

  if (!name) return fail(REQUIRED[0]);
  if (!email) return fail(REQUIRED[1]);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail("Please enter a valid email address.");
  if (!enquiringAs) return fail(REQUIRED[2]);
  if (enquiringAs === "Travel advisor / Agency" && !agency) return fail("Please add the agency name.");
  if (!undecided && (!arrival || !departure)) {
    return fail("Please add your arrival and departure dates, or tick “Dates not yet decided”.");
  }
  if (arrival && departure && departure < arrival) return fail("The departure date falls before the arrival date.");
  if (!adults) return fail("Please tell us how many adults will be staying.");
  if (!human) return fail("Please confirm you are not a robot.");
  // A filled honeypot means an automated submission; accept it silently so
  // the sender learns nothing, but do not pass it on.
  if (honeypot) return THANKS;

  const enquiry: Enquiry = {
    name, email, phone, enquiringAs, agency,
    arrival, departure, flexible, undecided,
    adults, children, message,
  };

  const team = process.env.ENQUIRY_TO?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  if (await send({ to: team, replyTo: email, ...enquiryEmail(enquiry, SITE_URL) }, "team email")) {
    // The enquiry has reached the team. The guest's copy is a courtesy:
    // if it fails, the enquiry still stands, so the guest is not told off.
    const { contact } = await getSiteSettings();
    const copied = await send({ to: [email], replyTo: contact.email, ...guestEmail(enquiry, contact) }, "guest confirmation");
    return copied ? { ...THANKS, note: `A confirmation has been sent to ${email}. ${THANKS.note}` } : THANKS;
  }

  // Not configured, or the send failed: keep it in the server log so it is
  // not lost outright, and tell the guest how to reach the team instead.
  console.info("[enquiry]", { ...enquiry, message: message.slice(0, 500) });
  if (process.env.RESEND_API_KEY) {
    return fail("Sorry, your enquiry could not be sent just now. Please try again in a moment, or email us at info@tamamykonos.com.");
  }
  return THANKS;
}
