import type { ReactNode } from "react";

export function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="max-w-[840px]">
          <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
            {eyebrow}
          </span>
          <h1 className="mt-3 font-display text-[36px] leading-[1.12] font-semibold tracking-tight text-ink sm:text-[44px]">
            {title}
          </h1>
          <p className="font-mono-tabular mt-4 text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Last updated: {updated}
          </p>

          <div className="mt-8 rounded-[6px] border border-hairline bg-surface-lowest p-6 sm:p-8">
            <div className="space-y-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-[19px] font-semibold tracking-tight text-ink">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[14px] leading-relaxed text-ink-variant [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-hairline [&_a]:underline-offset-4 [&_a:hover]:text-copper [&_code]:rounded-[3px] [&_code]:bg-surface-low [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono-tabular [&_code]:text-[12.5px] [&_code]:text-ink [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
