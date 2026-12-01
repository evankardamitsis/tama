/**
 * The two emails sent for each "Plan Your Stay" enquiry: one to the team
 * (enquiryEmail) and a confirmation to the guest (guestEmail).
 *
 * Built with tables and inline styles, which is what email clients
 * (Gmail, Outlook, Apple Mail) reliably render. Web fonts are not loaded
 * by most of them, so it uses Georgia / Helvetica in the site's colours.
 */

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  enquiringAs: string;
  agency: string;
  arrival: string;
  departure: string;
  flexible: boolean;
  undecided: boolean;
  adults: string;
  children: string;
  message: string;
};

export type Contact = { email: string; phone: string; whatsapp: string };

const SAND = "#f3eee7";
const CREAM = "#fefaf0";
const BARK = "#332b25";
const MUTED = "#8a7f74";
const LINE = "#e4dccf";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

/* The TAMA logo (public/email/logo.png), sent inside the email as an inline
   attachment rather than linked: a linked image breaks whenever the site's
   domain does not serve it, and many inboxes block linked images anyway. */
export const LOGO_CID = "tama-logo";
export const LOGO_PNG_BASE64 = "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";

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** "2027-07-01" → "Thu, 1 July 2027" (or "1 July 2027" without the weekday) */
function day(iso: string, weekday = true): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { ...(weekday && { weekday: "short" }), day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function nights(a: string, b: string): number | null {
  const n = Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Dates and party size, written out for people. */
function summary(e: Enquiry) {
  const n = !e.undecided && e.arrival && e.departure ? nights(e.arrival, e.departure) : null;
  const dates = e.undecided
    ? "Not yet decided"
    : `${day(e.arrival)} – ${day(e.departure)}${n ? ` · ${n} night${n === 1 ? "" : "s"}` : ""}${e.flexible ? " · flexible" : ""}`;
  const kids = Number(e.children) || 0;
  const guests = `${e.adults} adult${e.adults === "1" ? "" : "s"}${kids ? `, ${kids} child${kids === 1 ? "" : "ren"}` : ""}`;
  return { dates, guests };
}

type Row = [label: string, value: string, href?: string];

const label = (t: string, top = 0) =>
  `<p style="margin:${top}px 0 8px;font:12px/1.5 ${SANS};letter-spacing:0.08em;text-transform:uppercase;color:${MUTED}">${esc(t)}</p>`;

function table(rows: Row[]): string {
  const row = ([k, v, href]: Row) => `
            <tr>
              <td style="padding:12px 16px 12px 0;border-bottom:1px solid ${LINE};width:120px;vertical-align:top;font:12px/1.5 ${SANS};letter-spacing:0.08em;text-transform:uppercase;color:${MUTED}">${esc(k)}</td>
              <td style="padding:12px 0;border-bottom:1px solid ${LINE};vertical-align:top;font:16px/1.5 ${SERIF};color:${BARK}">${
                href ? `<a href="${esc(href)}" style="color:${BARK};text-decoration:underline">${esc(v)}</a>` : esc(v)
              }</td>
            </tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE}">${rows
    .filter(([, v]) => v)
    .map(row)
    .join("")}
          </table>`;
}

const message = (e: Enquiry, title: string) =>
  e.message
    ? `${label(title, 28)}<p style="margin:0;font:16px/1.6 ${SERIF};color:${BARK};white-space:pre-wrap">${esc(e.message)}</p>`
    : "";

function button(href: string, text: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:32px"><tr>
            <td style="background:${BARK}"><a href="${esc(href)}" style="display:inline-block;padding:13px 26px;font:13px/1 ${SANS};letter-spacing:0.12em;text-transform:uppercase;color:${CREAM};text-decoration:none">${esc(text)}</a></td>
          </tr></table>`;
}

/** The page around each email: sand background, logo, cream card, small print. */
function shell(o: { title: string; preheader: string; body: string; footer: string }): string {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(o.title)}</title></head>
<body style="margin:0;padding:0;background:${SAND}">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(o.preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${SAND}">
    <tr><td align="center" style="padding:40px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
        <tr><td align="center" style="padding:0 0 28px">
          <img src="cid:${LOGO_CID}" width="103" height="24" alt="TAMA" style="display:block;border:0">
        </td></tr>
        <tr><td style="background:${CREAM};padding:36px 32px 32px">${o.body}
        </td></tr>
        <tr><td align="center" style="padding:24px 16px 0;font:12px/1.6 ${SANS};color:${MUTED}">${o.footer}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/** To the team: everything the guest entered, with a reply button. */
export function enquiryEmail(e: Enquiry, siteUrl: string) {
  const { dates, guests } = summary(e);
  const rows: Row[] = [
    ["Email", e.email, `mailto:${e.email}`],
    ["Phone", e.phone, e.phone ? `tel:${e.phone.replace(/[^\d+]/g, "")}` : undefined],
    ["Enquiring as", e.enquiringAs],
    ["Agency", e.agency],
    ["Dates", dates],
    ["Guests", guests],
  ];
  const subject = `New enquiry · ${e.name} · ${e.undecided ? "dates open" : day(e.arrival, false)}`;

  const text = [
    "New enquiry from the website",
    "",
    `Name: ${e.name}`,
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ...(e.message ? ["", "Message:", e.message] : []),
    "",
    "Reply to this email to answer the guest directly.",
  ].join("\n");

  const html = shell({
    title: subject,
    preheader: `${guests} · ${dates}`,
    body: `
          ${label("New enquiry")}
          <h1 style="margin:0 0 28px;font:normal 28px/1.25 ${SERIF};color:${BARK}">${esc(e.name)}</h1>
          ${table(rows)}
          ${message(e, "Message")}
          ${button(`mailto:${e.email}?subject=${encodeURIComponent("Your stay at Villa Tama")}`, `Reply to ${e.name.split(" ")[0]}`)}`,
    footer: `Sent from the enquiry form on <a href="${siteUrl}" style="color:${MUTED}">${esc(siteUrl.replace(/^https?:\/\//, ""))}</a>.<br>
          Replying to this email answers the guest directly.`,
  });

  return { subject, text, html };
}

/** To the guest: a thank-you and a copy of what they sent. */
export function guestEmail(e: Enquiry, contact: Contact) {
  const { dates, guests } = summary(e);
  const first = e.name.split(" ")[0];
  const rows: Row[] = [
    ["Dates", dates],
    ["Guests", guests],
    ["Phone", e.phone],
  ];
  const subject = "Thank you for your enquiry · Villa Tama";
  const phone = contact.phone.replace(/^\+30/, "+30 ");

  const text = [
    `Dear ${first},`,
    "",
    "Thank you for your enquiry about Villa Tama. We have received your details and our team will be in touch shortly to discuss your stay.",
    "",
    "Your enquiry",
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ...(e.message ? ["", "Your message:", e.message] : []),
    "",
    "Your enquiry does not confirm a reservation.",
    "",
    `If anything changes, simply reply to this email, or reach us at ${contact.email}, on ${phone} or WhatsApp.`,
    "",
    "Warm regards,",
    "The Tama team",
  ].join("\n");

  const html = shell({
    title: subject,
    preheader: "We have received your enquiry and will be in touch shortly.",
    body: `
          ${label("Thank you")}
          <h1 style="margin:0 0 20px;font:normal 28px/1.25 ${SERIF};color:${BARK}">Dear ${esc(first)},</h1>
          <p style="margin:0 0 28px;font:16px/1.6 ${SERIF};color:${BARK}">Thank you for your enquiry about Villa Tama. We have received your details and our team will be in touch shortly to discuss your stay.</p>
          ${label("Your enquiry")}
          ${table(rows)}
          ${message(e, "Your message")}
          <p style="margin:28px 0 0;font:14px/1.6 ${SERIF};font-style:italic;color:${MUTED}">Your enquiry does not confirm a reservation.</p>
          ${button(contact.whatsapp, "Message us on WhatsApp")}
          <p style="margin:32px 0 0;font:16px/1.6 ${SERIF};color:${BARK}">Warm regards,<br>The Tama team</p>`,
    footer: `If anything changes, simply reply to this email,<br>
          or reach us at <a href="mailto:${esc(contact.email)}" style="color:${MUTED}">${esc(contact.email)}</a> · <a href="tel:${esc(contact.phone)}" style="color:${MUTED}">${esc(phone)}</a>`,
  });

  return { subject, text, html };
}
