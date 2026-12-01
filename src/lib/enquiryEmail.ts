/**
 * The email the team receives for each "Plan Your Stay" enquiry.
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

const SAND = "#f3eee7";
const CREAM = "#fefaf0";
const BARK = "#332b25";
const MUTED = "#8a7f74";
const LINE = "#e4dccf";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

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

export function enquiryEmail(e: Enquiry, siteUrl: string) {
  const n = !e.undecided && e.arrival && e.departure ? nights(e.arrival, e.departure) : null;
  const dates = e.undecided
    ? "Not yet decided"
    : `${day(e.arrival)} – ${day(e.departure)}${n ? ` · ${n} night${n === 1 ? "" : "s"}` : ""}${e.flexible ? " · flexible" : ""}`;
  const kids = Number(e.children) || 0;
  const guests = `${e.adults} adult${e.adults === "1" ? "" : "s"}${kids ? `, ${kids} child${kids === 1 ? "" : "ren"}` : ""}`;

  const rows: [string, string, string?][] = [
    ["Email", e.email, `mailto:${e.email}`],
    ["Phone", e.phone, e.phone ? `tel:${e.phone.replace(/[^\d+]/g, "")}` : undefined],
    ["Enquiring as", e.enquiringAs],
    ["Agency", e.agency],
    ["Dates", dates],
    ["Guests", guests],
  ];
  const shown = rows.filter(([, v]) => v);

  const subject = `New enquiry · ${e.name} · ${e.undecided ? "dates open" : day(e.arrival, false)}`;
  const preheader = `${guests} · ${dates}`;

  const text = [
    "New enquiry from the website",
    "",
    ...shown.map(([k, v]) => `${k}: ${v}`),
    ...(e.message ? ["", "Message:", e.message] : []),
    "",
    "Reply to this email to answer the guest directly.",
  ].join("\n");

  const row = ([k, v, href]: [string, string, string?]) => `
            <tr>
              <td style="padding:12px 0;border-bottom:1px solid ${LINE};width:120px;padding-right:16px;vertical-align:top;font:12px/1.5 ${SANS};letter-spacing:0.08em;text-transform:uppercase;color:${MUTED}">${esc(k)}</td>
              <td style="padding:12px 0;border-bottom:1px solid ${LINE};vertical-align:top;font:16px/1.5 ${SERIF};color:${BARK}">${
                href ? `<a href="${esc(href)}" style="color:${BARK};text-decoration:underline">${esc(v)}</a>` : esc(v)
              }</td>
            </tr>`;

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${SAND}">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${SAND}">
    <tr><td align="center" style="padding:40px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
        <tr><td align="center" style="padding:0 0 28px">
          <img src="${siteUrl}/email/logo.png" width="103" height="24" alt="TAMA" style="display:block;border:0">
        </td></tr>
        <tr><td style="background:${CREAM};padding:36px 32px 32px">
          <p style="margin:0 0 10px;font:12px/1.5 ${SANS};letter-spacing:0.14em;text-transform:uppercase;color:${MUTED}">New enquiry</p>
          <h1 style="margin:0 0 28px;font:normal 28px/1.25 ${SERIF};color:${BARK}">${esc(e.name)}</h1>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE}">${shown.map(row).join("")}
          </table>${
            e.message
              ? `
          <p style="margin:28px 0 8px;font:12px/1.5 ${SANS};letter-spacing:0.08em;text-transform:uppercase;color:${MUTED}">Message</p>
          <p style="margin:0;font:16px/1.6 ${SERIF};color:${BARK};white-space:pre-wrap">${esc(e.message)}</p>`
              : ""
          }
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:32px"><tr>
            <td style="background:${BARK}"><a href="mailto:${esc(e.email)}?subject=${encodeURIComponent("Your stay at Villa Tama")}" style="display:inline-block;padding:13px 26px;font:13px/1 ${SANS};letter-spacing:0.12em;text-transform:uppercase;color:${CREAM};text-decoration:none">Reply to ${esc(e.name.split(" ")[0])}</a></td>
          </tr></table>
        </td></tr>
        <tr><td align="center" style="padding:24px 16px 0;font:12px/1.6 ${SANS};color:${MUTED}">
          Sent from the enquiry form on <a href="${siteUrl}" style="color:${MUTED}">${esc(siteUrl.replace(/^https?:\/\//, ""))}</a>.<br>
          Replying to this email answers the guest directly.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
