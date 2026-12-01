"use server";

export type InquiryState = { status: "idle" | "success" | "error"; message?: string; note?: string };

const REQUIRED = ["Please add your full name.", "Please add an email address.", "Please choose how you are enquiring."];

const THANKS: InquiryState = {
  status: "success",
  message: "Thank you for your enquiry. Our team will be in touch to discuss your stay.",
  note: "Your enquiry does not confirm a reservation.",
};

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Emails the enquiry to the villa's inbox through Resend, with the guest's
 * address as reply-to so the team can answer straight from their mail.
 *
 * Set on Vercel (Settings → Environment Variables):
 *   RESEND_API_KEY  the Resend key (sending access is enough)
 *   ENQUIRY_TO      the inbox, or several separated by commas
 *   ENQUIRY_FROM    optional; defaults to "Villa Tama <enquiries@tamamykonos.com>"
 *                   (its domain must be verified in Resend)
 *
 * Returns false when it is not configured or the send failed.
 */
async function sendEnquiry(rows: [string, string][], replyTo: string, guest: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO?.split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !to?.length) return false;

  const shown = rows.filter(([, v]) => v);
  const text = shown.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<table cellpadding="6" style="font-family:sans-serif;font-size:14px;border-collapse:collapse">` +
    shown
      .map(([k, v]) => `<tr><td style="color:#777;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("") +
    `</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || "Villa Tama <enquiries@tamamykonos.com>",
        to,
        reply_to: replyTo,
        subject: `New enquiry from ${guest}`,
        text,
        html,
      }),
    });
    if (!res.ok) console.error("[enquiry] Resend refused the email:", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("[enquiry] could not reach Resend:", err);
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

  const dates = undecided
    ? "Not yet decided"
    : `${arrival} to ${departure}${flexible ? " (flexible)" : ""}`;
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Enquiring as", enquiringAs],
    ["Agency", agency],
    ["Dates", dates],
    ["Adults", adults],
    ["Children", children],
    ["Message", message],
  ];

  if (await sendEnquiry(rows, email, name)) return THANKS;

  // Not configured, or the send failed: keep it in the server log so it is
  // not lost outright, and tell the guest how to reach the team instead.
  console.info("[enquiry]", Object.fromEntries(rows));
  if (process.env.RESEND_API_KEY) {
    return fail("Sorry, your enquiry could not be sent just now. Please try again in a moment, or email us at info@tamamykonos.com.");
  }
  return THANKS;
}
