import { NextResponse } from "next/server";
import { escapeHtml, sendClubNotificationEmail } from "@/lib/email";
import { createPublicSupabaseClient } from "@/lib/supabase/client";
import type { ContactInquiryPayload, SubmissionResult } from "@/types/club";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactInquiryPayload>;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const enquiryType = body.enquiryType ?? "General Enquiry";
    const messageBody = body.message?.trim() ?? "";

    if (!name || !email || !messageBody) {
      return NextResponse.json(
        { ok: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const html = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #1A1C1E; max-width: 600px;">
        <p style="font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #A43C25; margin: 0 0 8px;">
          Contact Inquiry · ${escapeHtml(enquiryType)}
        </p>
        <h2 style="margin: 0 0 12px; font-size: 20px;">Message from ${escapeHtml(name)}</h2>
        <p style="margin: 0 0 16px; font-size: 14px; color: #44474A;">
          Reply to: <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
        </p>
        <div style="padding: 14px; background: #F5F3EF; border: 1px solid #C5C6CA; border-radius: 6px; white-space: pre-wrap;">
          ${escapeHtml(messageBody)}
        </div>
      </div>
    `;

    const text = [
      `Contact Inquiry (${enquiryType}) — Sylhet Robotics Club`,
      `From: ${name} <${email}>`,
      "",
      messageBody,
    ].join("\n");

    let resendEmailId: string | null = null;
    try {
      const sent = await sendClubNotificationEmail({
        subject: `[SRC Contact · ${enquiryType}] ${name}`,
        replyTo: email,
        html,
        text,
      });
      resendEmailId = sent.id;
    } catch (emailErr) {
      console.error("Resend contact email warning:", emailErr);
    }

    let dbSaved = false;
    const sb = createPublicSupabaseClient();
    if (sb) {
      const { error: dbErr } = await sb.from("contact_inquiries").insert({
        name,
        email,
        enquiry_type: enquiryType,
        message: messageBody,
        status: "unread",
        resend_email_id: resendEmailId,
      });
      if (!dbErr) {
        dbSaved = true;
      } else {
        console.error("Supabase contact insert error:", dbErr.message);
      }
    }

    if (!resendEmailId && !dbSaved) {
      return NextResponse.json(
        { ok: false, message: "Could not send your message right now. Please try again." },
        { status: 500 }
      );
    }

    const result: SubmissionResult = {
      ok: true,
      id: resendEmailId ?? `msg_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      message:
        "Message received! Our team has logged your inquiry and received a copy at sylhetroboticsclub65@gmail.com.",
    };

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not send contact message.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
