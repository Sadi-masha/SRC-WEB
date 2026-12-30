"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";

export function VaultLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/src-vault/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        throw new Error(data?.message || "Invalid credentials.");
      }

      router.replace("/src-vault");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface lab-hairline-grid px-4 py-10">
      <div className="w-full max-w-md rounded-[8px] border border-hairline bg-surface-lowest p-7 sm:p-8">
        <div className="flex items-center gap-3.5 border-b border-hairline pb-5">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-hairline bg-surface-lowest">
            <Image
              src="/images/logo.png"
              alt="Sylhet Robotics Club emblem"
              fill
              sizes="48px"
              className="scale-[1.34] object-cover"
              priority
            />
          </div>
          <div>
            <div className="font-mono-tabular text-[10.5px] font-medium uppercase tracking-[0.14em] text-copper">
              RESTRICTED ACCESS · SRC VAULT
            </div>
            <h1 className="font-display text-[22px] font-semibold text-ink">
              Control Panel Sign In
            </h1>
          </div>
        </div>

        <p className="mt-4 text-[13.5px] leading-relaxed text-ink-variant">
          All three credentials—<strong>username</strong>, <strong>club email</strong>, and{" "}
          <strong>password</strong>—are required to access the Supabase admin panel.
        </p>

        {error && (
          <div className="mt-4 rounded-[4px] border border-error/30 bg-error/10 p-3 text-[13px] text-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="vault-username"
              className="block text-[12.5px] font-medium text-ink"
            >
              Username
            </label>
            <input
              id="vault-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="vault-email"
              className="block text-[12.5px] font-medium text-ink"
            >
              Club Email
            </label>
            <input
              id="vault-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="club-email@gmail.com"
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="vault-password"
              className="block text-[12.5px] font-medium text-ink"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="vault-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-[4px] border border-hairline bg-surface-lowest py-2.5 pr-10 pl-3.5 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
              <button
                type="button"
                data-no-magnetic
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-ink-muted hover:text-ink"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2f3133] disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            <span>{submitting ? "Verifying..." : "Unlock Control Panel"}</span>
          </button>
        </form>

        <div className="mt-6 border-t border-hairline pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-variant hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
