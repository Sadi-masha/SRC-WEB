import { NextResponse } from "next/server";
import { escapeHtml, sendClubNotificationEmail } from "@/lib/email";
import { createPublicSupabaseClient } from "@/lib/supabase/client";
import type { MembershipApplicationPayload, SubmissionResult } from "@/types/club";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<MembershipApplicationPayload>;

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const district = body.district?.trim() || "Not specified";
    const preferredDepartment = body.preferredDepartment === "Software" ? "Software" : "Hardware";
    const preferredSubDepartment =
      body.preferredSubDepartment?.trim() || "Robotics Engineering Team";
    const institution = body.institution?.trim() || "Not specified";
    const relevantAchievement = body.relevantAchievement?.trim() ?? "";
    const technicalSkillArea = body.technicalSkillArea ?? "Programming";
    const commitmentAgreed = Boolean(body.commitmentAgreed);
    const motivation = body.motivation?.trim() || "No message provided";

    if (!fullName || !email || !phone || !relevantAchievement || !commitmentAgreed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please complete all required fields, including your achievement and member commitment confirmation.",
        },
        { status: 400 }
      );
    }

    const html = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #1A1C1E; max-width: 600px;">
        <p style="font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #A43C25; margin: 0 0 8px;">
          New Membership Application · Sylhet Robotics Club
        </p>
        <h2 style="margin: 0 0 16px; font-size: 20px;">${escapeHtml(fullName)}</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #44474A; width: 170px;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; color: #44474A;">Phone (WhatsApp)</td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #44474A;">District / City</td><td>${escapeHtml(district)}</td></tr>
          <tr><td style="padding: 6px 0; color: #44474A;">Main Department</td><td><strong>${escapeHtml(preferredDepartment)} Department</strong></td></tr>
          <tr><td style="padding: 6px 0; color: #44474A;">Sub-Team</td><td><strong>${escapeHtml(preferredSubDepartment)}</strong></td></tr>
          <tr><td style="padding: 6px 0; color: #44474A;">Institution</td><td>${escapeHtml(institution)}</td></tr>
          <tr><td style="padding: 6px 0; color: #44474A;">02 · Technical Skill</td><td><strong>${escapeHtml(technicalSkillArea)}</strong></td></tr>
          <tr><td style="padding: 6px 0; color: #44474A;">04 · Commitment Agreed</td><td>Yes (Confirmed)</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 12px; background: #F5F3EF; border: 1px solid #C5C6CA; border-radius: 6px;">
          <div style="font-size: 12px; color: #75777A; margin-bottom: 4px;">01 · Relevant Achievement</div>
          <div style="white-space: pre-wrap;">${escapeHtml(relevantAchievement)}</div>
        </div>
        <div style="margin-top: 12px; padding: 12px; background: #F5F3EF; border: 1px solid #C5C6CA; border-radius: 6px;">
          <div style="font-size: 12px; color: #75777A; margin-bottom: 4px;">03 · Communication &amp; Goals</div>
          <div style="white-space: pre-wrap;">${escapeHtml(motivation)}</div>
        </div>
      </div>
    `;

    const text = [
      "New Membership Application — Sylhet Robotics Club",
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone (WhatsApp): ${phone}`,
      `District / City: ${district}`,
      `Main Department: ${preferredDepartment} Department`,
      `Sub-Department / Team: ${preferredSubDepartment}`,
      `Institution: ${institution}`,
      `02 · Technical Skill Foundation: ${technicalSkillArea}`,
      `04 · Commitment Confirmed: Yes`,
      "",
      "01 · Relevant Achievement:",
      relevantAchievement,
      "",
      "03 · Communication & Goals:",
      motivation,
    ].join("\n");

    // 1. Send email via Resend (non-blocking if key is temporarily unavailable)
    let resendEmailId: string | null = null;
    try {
      const sent = await sendClubNotificationEmail({
        subject: `[SRC Join Us] ${fullName} — ${preferredDepartment} (${preferredSubDepartment})`,
        replyTo: email,
        html,
        text,
      });
      resendEmailId = sent.id;
    } catch (emailErr) {
      console.error("Resend membership email warning:", emailErr);
    }

    // 2. Persist application inside Supabase `membership_applications` table
    const savedId = resendEmailId ?? `app_${Date.now()}`;
    let dbSaved = false;
    const sb = createPublicSupabaseClient();
    if (sb) {
      const { error: dbErr } = await sb.from("membership_applications").insert({
        full_name: fullName,
        email,
        phone,
        district,
        preferred_department: preferredDepartment,
        preferred_sub_department: preferredSubDepartment,
        institution,
        relevant_achievement: relevantAchievement,
        technical_skill_area: technicalSkillArea,
        commitment_agreed: commitmentAgreed,
        motivation,
        status: "pending",
        resend_email_id: resendEmailId,
      });
      if (!dbErr) {
        dbSaved = true;
      } else {
        console.error("Supabase membership insert error:", dbErr.message);
      }
    }

    if (!resendEmailId && !dbSaved) {
      return NextResponse.json(
        { ok: false, message: "Could not save or email your application right now. Please try again." },
        { status: 500 }
      );
    }

    const result: SubmissionResult = {
      ok: true,
      id: savedId,
      submittedAt: new Date().toISOString(),
      message:
        "Application received! Your details have been logged in our club inbox and forwarded to our department leads for review.",
    };

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not submit membership application.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
