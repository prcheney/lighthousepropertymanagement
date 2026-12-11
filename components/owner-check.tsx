"use client";

import { trackEvent } from "@/lib/track";

// Stephanie's auto-booked site visits kept going to renters (Dec 2026). The Facebook
// forms ask this first; a renter never submits, so no contact, no report and no booking.
export const RENTALS_URL = "https://www.jaxpm.com/jacksonville-homes-for-rent";

export type Owner = "" | "yes" | "no";

export function OwnerCheck({
  value,
  onChange,
  formName,
  dark = false,
}: {
  value: Owner;
  onChange: (v: Owner) => void;
  formName: string;
  dark?: boolean;
}) {
  const pick = (v: Owner) => {
    onChange(v);
    if (v === "no") trackEvent("renter_screened", { form_name: formName });
  };
  const base = "flex-1 rounded-lg border px-4 py-3 text-sm font-medium transition-colors";
  const on = "border-gold bg-gold text-navy";
  const off = dark
    ? "border-white/10 bg-white/5 text-white hover:border-gold"
    : "border-navy/15 bg-white text-navy hover:border-gold";
  return (
    <div className="flex flex-col gap-1.5" role="radiogroup" aria-label="Do you own this property?">
      <p className={`text-xs font-medium ${dark ? "text-white/60" : "text-navy/60"}`}>
        Do you own this property?
      </p>
      <div className="flex gap-3">
        {(
          [
            ["yes", "Yes, I own it"],
            ["no", "No, I'm a renter"],
          ] as const
        ).map(([v, label]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={value === v}
            onClick={() => pick(v)}
            data-track="owner_check"
            data-track-form={formName}
            data-track-variant={v}
            className={`${base} ${value === v ? on : off}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function RenterMessage({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`rounded-lg px-4 py-5 text-center text-sm ${dark ? "bg-white/5 text-white/80" : "bg-navy/5 text-navy/80"}`}>
      <p>This report is for property owners.</p>
      <p className="mt-2">
        Looking for a home to rent?{" "}
        <a
          href={RENTALS_URL}
          data-track="renter_redirect"
          className={`font-semibold underline ${dark ? "text-gold" : "text-navy"}`}
        >
          See available rentals
        </a>
        .
      </p>
    </div>
  );
}
