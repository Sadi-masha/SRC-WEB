"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { ImageUploadField } from "@/components/vault/ImageUploadField";
import type { SiteSettings } from "@/types/club";

export default function VaultContentPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [tab, setTab] = useState<"home" | "about" | "contact">("home");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/src-vault/settings")
      .then((r) => r.json())
      .then((json) => {
        if (!json.ok) throw new Error(json.message);
        setSettings(json.settings);
      })
      .catch((err) => setStatus({ type: "err", text: err.message }));
  }, []);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/src-vault/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.message || "Save failed");
      setSettings(json.settings);
      setStatus({ type: "ok", text: "Saved to Supabase and live website refreshed." });
    } catch (err) {
      setStatus({ type: "err", text: err instanceof Error ? err.message : "Save failed" });
    } finally {
      setSaving(false);
    }
  }

  if (!settings) {
    return <p className="text-[14px] text-ink-muted">Loading site settings...</p>;
  }

  return (
    <form onSubmit={handleSave}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
            Site Content &amp; Settings
          </h1>
          <p className="mt-1 text-[14px] text-ink-variant">
            Edit Home hero copy, stats, motto, and Contact links directly in Supabase.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2f3133] disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{saving ? "Saving..." : "Save Changes"}</span>
        </button>
      </div>

      {status && (
        <div
          className={`mt-5 flex items-center gap-2 rounded-[6px] border p-3.5 text-[13.5px] ${
            status.type === "ok"
              ? "border-success/30 bg-success/10 text-success"
              : "border-error/30 bg-error/10 text-error"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 className="h-4 w-4" />}
          <span>{status.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 flex gap-6 border-b border-hairline">
        {[
          { id: "home", label: "Home Page" },
          { id: "about", label: "About & Identity" },
          { id: "contact", label: "Contact & Socials" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as "home" | "about" | "contact")}
            className={`cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium ${
              tab === item.id
                ? "border-ink text-ink"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-[6px] border border-hairline bg-surface-lowest p-6">
        {tab === "home" && (
          <div className="space-y-4">
            <div>
              <label className="block text-[12px] font-medium text-ink">
                Top Announcement Bar Text
              </label>
              <input
                type="text"
                value={settings.heroBadge}
                onChange={(e) => setSettings({ ...settings, heroBadge: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-ink">Hero Headline</label>
              <input
                type="text"
                value={settings.heroHeadline}
                onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-ink">Hero Subtitle</label>
              <textarea
                rows={3}
                value={settings.heroSubheadline}
                onChange={(e) => setSettings({ ...settings, heroSubheadline: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink"
              />
            </div>

            <ImageUploadField
              label="Hero Lab Photo"
              folder="site"
              value={settings.heroImage}
              onChange={(url) => setSettings({ ...settings, heroImage: url })}
            />

            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-5">
              <div>
                <label className="block text-[12px] font-medium text-ink">Projects</label>
                <input
                  type="number"
                  value={settings.stats.projectsCount}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      stats: { ...settings.stats, projectsCount: Number(e.target.value) },
                    })
                  }
                  className="font-mono-tabular mt-1.5 w-full rounded-[4px] border border-hairline px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-ink">Awards</label>
                <input
                  type="text"
                  value={settings.stats.awardsDisplay}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      stats: { ...settings.stats, awardsDisplay: e.target.value },
                    })
                  }
                  className="font-mono-tabular mt-1.5 w-full rounded-[4px] border border-hairline px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-ink">Seminars</label>
                <input
                  type="number"
                  value={settings.stats.seminarsCount}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      stats: { ...settings.stats, seminarsCount: Number(e.target.value) },
                    })
                  }
                  className="font-mono-tabular mt-1.5 w-full rounded-[4px] border border-hairline px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-ink">Olympiads</label>
                <input
                  type="number"
                  value={settings.stats.olympiadsCount}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      stats: { ...settings.stats, olympiadsCount: Number(e.target.value) },
                    })
                  }
                  className="font-mono-tabular mt-1.5 w-full rounded-[4px] border border-hairline px-3 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-ink">Members</label>
                <input
                  type="number"
                  value={settings.stats.activeMembersCount}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      stats: { ...settings.stats, activeMembersCount: Number(e.target.value) },
                    })
                  }
                  className="font-mono-tabular mt-1.5 w-full rounded-[4px] border border-hairline px-3 py-2 text-[14px]"
                />
              </div>
            </div>
          </div>
        )}

        {tab === "about" && (
          <div className="space-y-4">
            <div>
              <label className="block text-[12px] font-medium text-ink">Club Name</label>
              <input
                type="text"
                value={settings.clubName}
                onChange={(e) => setSettings({ ...settings, clubName: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Club Motto</label>
              <input
                type="text"
                value={settings.motto}
                onChange={(e) => setSettings({ ...settings, motto: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Vision Statement</label>
              <textarea
                rows={3}
                value={settings.vision}
                onChange={(e) => setSettings({ ...settings, vision: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
          </div>
        )}

        {tab === "contact" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[12px] font-medium text-ink">Email</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Office Address</label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Phone Number</label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">WhatsApp</label>
              <input
                type="text"
                value={settings.whatsapp}
                onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Facebook URL</label>
              <input
                type="url"
                value={settings.facebookUrl}
                onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Instagram URL</label>
              <input
                type="url"
                value={settings.instagramUrl}
                onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                className="mt-1.5 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[14px]"
              />
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
