"use client";

import { useState } from "react";

type Period = "mensual" | "trimestral";

type Plan = {
  id: string;
  name: string;
  sessions: number;
  monthly: number;
  quarterly: number;
  popular?: boolean;
};

/**
 * PayPal checkout on license-admin (`/comprar?plan=<id>&period=<mensual|trimestral>`). Unset = no
 * PayPal buttons (keep it unset in production until PayPal is live). Plan ids and prices must
 * match license-admin `src/lib/plans.ts`, which is what is actually charged (in USD).
 */
const CHECKOUT_URL = process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim() || "";

/** Price list in USD (base 5 USD per session a month; quarterly ≈ 15 % off). Binance: same amount in USDT. */
const PLANS: Plan[] = [
  { id: "individual", name: "Individual", sessions: 1, monthly: 5, quarterly: 13 },
  { id: "duo", name: "Dúo", sessions: 2, monthly: 9, quarterly: 23 },
  { id: "equipo", name: "Equipo", sessions: 5, monthly: 20, quarterly: 51, popular: true },
  { id: "clan", name: "Clan", sessions: 10, monthly: 35, quarterly: 89 },
  { id: "guild", name: "Guild", sessions: 20, monthly: 60, quarterly: 150 },
];

function fmt(n: number): string {
  return n.toLocaleString("es", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function Pricing() {
  const [period, setPeriod] = useState<Period>("mensual");
  const quarterly = period === "trimestral";

  return (
    <div>
      <div role="tablist" aria-label="Periodo de pago" className="inline-flex border border-[var(--line)] p-1">
        {(["mensual", "trimestral"] as const).map((p) => (
          <button
            key={p}
            role="tab"
            aria-selected={period === p}
            onClick={() => setPeriod(p)}
            className={`px-5 py-2 font-[family-name:var(--font-display)] text-sm tracking-wide transition ${
              period === p ? "bg-brass text-ink" : "text-mist hover:text-brass"
            }`}
          >
            {p === "mensual" ? "Mensual · 30 días" : "Trimestral · 90 días"}
            {p === "trimestral" && <span className={period === p ? " text-ink/70" : " text-emerald"}> −15 %</span>}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PLANS.map((plan) => {
          const price = quarterly ? plan.quarterly : plan.monthly;
          const perSession = plan.monthly / plan.sessions;
          const saved = plan.monthly * 3 - plan.quarterly;
          return (
            <li
              key={plan.name}
              className={`relative flex flex-col border p-5 ${
                plan.popular ? "border-brass bg-brass/[0.07]" : "border-[var(--line)] bg-ink-soft/60"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-5 bg-brass px-2 py-0.5 text-[11px] font-semibold tracking-wide text-ink uppercase">
                  Popular
                </span>
              )}
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-mist">
                {plan.sessions} {plan.sessions === 1 ? "sesión" : "sesiones"}
              </p>
              <p className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold text-brass tabular-nums">
                {price}
                <span className="ml-1 text-sm font-semibold text-brass-dim">USD</span>
              </p>
              <p className="mt-1 text-sm text-mist tabular-nums">
                {quarterly
                  ? `ahorras ${fmt(saved)} USD`
                  : plan.sessions === 1
                    ? "precio base"
                    : `${perSession.toLocaleString("es", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} por sesión`}
              </p>
              {CHECKOUT_URL && (
                <div className="mt-auto pt-5">
                  <a
                    href={`${CHECKOUT_URL}?plan=${plan.id}&period=${period}`}
                    className="block bg-[#ffc439] px-3 py-2 text-center text-sm font-semibold text-[#111] transition hover:brightness-95"
                  >
                    Pagar con PayPal · {price} USD
                  </a>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
