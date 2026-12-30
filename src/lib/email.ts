import { Resend } from "resend";

const DEFAULT_CLUB_EMAIL = "sylhetroboticsclub65@gmail.com";
const DEFAULT_FROM_EMAIL = "Sylhet Robotics Club <onboarding@resend.dev>";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

interface SendClubEmailParams {
  subject: string;
  replyTo: string;
  html: string;
  text: string;
}

export async function sendClubNotificationEmail({
  subject,
  replyTo,
  html,
  text,
}: SendClubEmailParams): Promise<{ id: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY is not configured in .env.local yet. Add your Resend key to enable automatic email delivery."
    );
  }

  const toEmail = process.env.CLUB_NOTIFICATION_EMAIL?.trim() || DEFAULT_CLUB_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo,
    subject,
    html,
    text,
  });

  if (error || !data?.id) {
    throw new Error(error?.message || "Failed to send email via Resend.");
  }

  return { id: data.id };
}
