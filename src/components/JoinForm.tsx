"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { departmentsData } from "@/data/site";
import { clubRepository } from "@/lib/repository";
import type { MainDepartment, MembershipApplicationPayload } from "@/types/club";

const mainDepartments: MainDepartment[] = ["Hardware", "Software"];

const skillAreas: Array<{
  value: MembershipApplicationPayload["technicalSkillArea"];
  label: string;
}> = [
  { value: "Programming", label: "Programming (Python, C, C++, Arduino, or similar)" },
  { value: "Robotics", label: "Robotics (robot building, automation, and control)" },
  { value: "Electronics", label: "Electronics (circuits, sensors, microcontrollers, wiring)" },
  { value: "Design", label: "Design (graphic design, CAD / 3D modelling, presentation)" },
];

export function JoinForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Sylhet");
  const [preferredDepartment, setPreferredDepartment] =
    useState<MainDepartment>("Hardware");
  const [preferredSubDepartment, setPreferredSubDepartment] = useState(
    departmentsData[0].subDepartments[0].name
  );
  const [institution, setInstitution] = useState("");
  const [relevantAchievement, setRelevantAchievement] = useState("");
  const [technicalSkillArea, setTechnicalSkillArea] =
    useState<MembershipApplicationPayload["technicalSkillArea"]>("Programming");
  const [motivation, setMotivation] = useState("");
  const [commitmentAgreed, setCommitmentAgreed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const currentSubTeams =
    departmentsData.find((d) => d.id === preferredDepartment)?.subDepartments ?? [];

  function handleMainDepartmentChange(nextDept: MainDepartment) {
    setPreferredDepartment(nextDept);
    const teams = departmentsData.find((d) => d.id === nextDept)?.subDepartments ?? [];
    if (teams.length > 0) {
      setPreferredSubDepartment(teams[0].name);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await clubRepository.submitMembershipApplication({
        fullName,
        email,
        phone,
        district,
        preferredDepartment,
        preferredSubDepartment,
        institution,
        relevantAchievement,
        technicalSkillArea,
        commitmentAgreed,
        motivation,
      });
      setSuccessMsg(res.message);
      setFullName("");
      setEmail("");
      setPhone("");
      setInstitution("");
      setRelevantAchievement("");
      setMotivation("");
      setCommitmentAgreed(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="sticky top-24 rounded-[6px] border border-hairline bg-surface-lowest p-6 sm:p-7">
      <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
        NO LOGIN REQUIRED
      </span>
      <h2 className="mt-1.5 font-display text-[22px] font-semibold text-ink">
        Membership Application
      </h2>
      <p className="mt-1 border-b border-hairline pb-4 text-[13.5px] text-ink-variant">
        All 4 eligibility sections are required. Submissions are emailed directly to our
        club review team.
      </p>

      {successMsg && (
        <div className="mt-5 flex items-start gap-2.5 rounded-[4px] border border-success/30 bg-success/10 p-3.5 text-[13.5px] text-success">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-[4px] border border-error/30 bg-error/10 p-3.5 text-[13.5px] text-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="join-name"
            className="block text-[12.5px] font-medium text-ink"
          >
            Full name
          </label>
          <input
            id="join-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Nafisa Chowdhury"
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="join-email"
              className="block text-[12.5px] font-medium text-ink"
            >
              Email
            </label>
            <input
              id="join-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="join-phone"
              className="block text-[12.5px] font-medium text-ink"
            >
              Phone (WhatsApp)
            </label>
            <input
              id="join-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01XXX-XXXXXX"
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="join-district"
              className="block text-[12.5px] font-medium text-ink"
            >
              District / City
            </label>
            <input
              id="join-district"
              type="text"
              required
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="e.g., Sylhet"
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="join-dept"
              className="block text-[12.5px] font-medium text-ink"
            >
              Main Department
            </label>
            <select
              id="join-dept"
              value={preferredDepartment}
              onChange={(e) =>
                handleMainDepartmentChange(e.target.value as MainDepartment)
              }
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink focus:border-ink focus:outline-none"
            >
              {mainDepartments.map((d) => (
                <option key={d} value={d}>
                  {d} Department
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="join-subteam"
            className="block text-[12.5px] font-medium text-ink"
          >
            Sub-Department / Team (under {preferredDepartment})
          </label>
          <select
            id="join-subteam"
            value={preferredSubDepartment}
            onChange={(e) => setPreferredSubDepartment(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[13.5px] text-ink focus:border-ink focus:outline-none"
          >
            {currentSubTeams.map((team) => (
              <option key={team.id} value={team.name}>
                {team.name} — {team.responsibility}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="join-inst"
            className="block text-[12.5px] font-medium text-ink"
          >
            Institution &amp; current level
          </label>
          <input
            id="join-inst"
            type="text"
            required
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            placeholder="e.g., SUST — B.Sc. EEE / Sylhet Govt. Pilot High School"
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="join-achievement"
            className="block text-[12.5px] font-medium text-ink"
          >
            01 · Relevant Achievement (Required)
          </label>
          <textarea
            id="join-achievement"
            rows={2}
            required
            value={relevantAchievement}
            onChange={(e) => setRelevantAchievement(e.target.value)}
            placeholder="List at least one achievement: Olympiad, coding contest, science fair, completed robotics/electronics project, or certificate/award."
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="join-skill"
            className="block text-[12.5px] font-medium text-ink"
          >
            02 · Primary Technical Skill Foundation (Required)
          </label>
          <select
            id="join-skill"
            required
            value={technicalSkillArea}
            onChange={(e) =>
              setTechnicalSkillArea(
                e.target.value as MembershipApplicationPayload["technicalSkillArea"]
              )
            }
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[13.5px] text-ink focus:border-ink focus:outline-none"
          >
            {skillAreas.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="join-motivation"
            className="block text-[12.5px] font-medium text-ink"
          >
            03 · Communication &amp; Goals — What do you want to build or contribute?
          </label>
          <textarea
            id="join-motivation"
            rows={3}
            required
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            placeholder="Share how you like to collaborate, solve problems, and what you want to build with the team."
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-[4px] border border-hairline bg-surface-low p-3 text-[12.5px] leading-snug text-ink-variant">
          <input
            type="checkbox"
            required
            checked={commitmentAgreed}
            onChange={(e) => setCommitmentAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#A43C25]"
          />
          <span>
            <strong className="font-semibold text-ink">
              04 · Member Commitment &amp; Soft Skills:
            </strong>{" "}
            I confirm that I will communicate respectfully, participate actively in club
            projects, support fellow members, and represent Sylhet Robotics Club honestly.
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2f3133] disabled:opacity-60"
        >
          <span>{submitting ? "Submitting..." : "Submit Application"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
