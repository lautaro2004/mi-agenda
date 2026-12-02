"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

import { buildPlanFeatureLines, PLAN_SUBTITLE_BY_SLUG, type PublicPlan } from "@/lib/subscription-client";
import type { LandingNodoPlan } from "@/modules/billing/subscription";

type Tab = "elio" | "nodo" | "combo";

function money(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("es-AR", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${currency} ${new Intl.NumberFormat("es-AR").format(amount)}`;
  }
}

const CONSULT = "mailto:contacto@kodexa.ar?subject=Consulta%20comercial%20Elio%20%2B%20Nodo";

function nodoLines(p: LandingNodoPlan): string[] {
  return [
    `${p.users} usuario${p.users === 1 ? "" : "s"} incluido${p.users === 1 ? "" : "s"}`,
    ...(p.description ? [p.description] : []),
    ...(p.extraUserMonthlyPrice ? [`Usuario extra: ${money(p.extraUserMonthlyPrice, p.currency)} / mes`] : []),
    ...(p.trialDays ? [`${p.trialDays} días de prueba`] : []),
  ];
}

function Card({
  title,
  badge,
  price,
  period,
  alt,
  lines,
  cta,
  href,
  highlight,
}: {
  title: string;
  badge?: string;
  price: string;
  period?: string;
  alt?: string;
  lines: string[];
  cta: string;
  href: string;
  highlight?: boolean;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const className = `mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${
    highlight ? "bg-[#43D5BF] text-[#101827] hover:bg-[#5fe0cc]" : "bg-[#101827] text-white hover:bg-[#202B3C]"
  }`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col rounded-3xl p-7 ${
        highlight ? "bg-[#101827] text-white ring-1 ring-[#43D5BF]/40" : "bg-white ring-1 ring-slate-900/[0.07]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className={`text-lg font-semibold ${highlight ? "text-white" : "text-[#101827]"}`}>{title}</h3>
        {badge && (
          <span className="rounded-full bg-[#43D5BF]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#0d8b7b]">{badge}</span>
        )}
      </div>
      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="text-4xl font-semibold tracking-tight tabular-nums">{price}</span>
        {period && <span className={`text-sm ${highlight ? "text-white/50" : "text-slate-400"}`}>{period}</span>}
      </p>
      {alt && <p className={`mt-1 text-sm ${highlight ? "text-white/55" : "text-slate-500"}`}>{alt}</p>}
      <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-5 text-sm ${highlight ? "border-white/10 text-white/80" : "border-slate-100 text-slate-600"}`}>
        {lines.map((l) => (
          <li key={l} className="flex gap-2.5">
            <Check className={`mt-0.5 size-4 shrink-0 ${highlight ? "text-[#43D5BF]" : "text-[#0d8b7b]"}`} />
            {l}
          </li>
        ))}
      </ul>
      {external ? (
        <a href={href} className={className} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {cta} <ArrowRight className="size-4" />
        </a>
      ) : (
        <Link href={href} className={className}>
          {cta} <ArrowRight className="size-4" />
        </Link>
      )}
    </motion.div>
  );
}

export function EcosystemPricing({
  elio,
  nodo,
  packs,
  nodoUrl,
  comboDiscountPct,
}: {
  elio: PublicPlan[];
  nodo: LandingNodoPlan[];
  packs: LandingNodoPlan[];
  nodoUrl: string | null;
  comboDiscountPct: number;
}) {
  const [tab, setTab] = React.useState<Tab>("elio");
  const tabs: { id: Tab; label: string; sub: string }[] = [
    { id: "elio", label: "Elio", sub: "Asistente comercial" },
    { id: "nodo", label: "Nodo CRM", sub: "Complemento opcional" },
    { id: "combo", label: "Elio + Nodo", sub: "Ecosistema completo" },
  ];
  const nodoHref = nodoUrl ? `${nodoUrl}/registro` : CONSULT;

  return (
    <div>
      <div role="tablist" aria-label="Productos" className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2 rounded-2xl bg-slate-900/[0.05] p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-2 py-3 text-center transition sm:px-4 ${
              tab === t.id ? "bg-white shadow-sm ring-1 ring-slate-900/[0.06]" : "hover:bg-white/50"
            }`}
          >
            <span className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-900">
              {t.id === "elio" && <Image src="/brand/elio-mark.svg" alt="" width={18} height={18} className="size-[18px]" />}
              {t.id === "nodo" && <Image src="/brand/nodo-mark.svg" alt="" width={18} height={18} className="size-[18px]" />}
              {t.label}
            </span>
            <span className="mt-0.5 hidden text-xs text-slate-500 sm:block">{t.sub}</span>
          </button>
        ))}
      </div>

      <div className="mt-10" role="tabpanel">
        {tab === "elio" && (
          <>
            <p className="mx-auto max-w-2xl text-center text-sm text-slate-600">
              Los planes de Elio incluyen atención por WhatsApp con IA, conocimiento del negocio, leads y agenda. No incluyen Nodo.
            </p>
            {elio.length === 0 ? (
              <p className="mx-auto mt-8 max-w-md rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                Estamos terminando de definir los planes de Elio. Escribinos a contacto@kodexa.ar y te pasamos las opciones.
              </p>
            ) : (
              <div className={`mt-8 grid gap-5 ${elio.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : "mx-auto max-w-md"}`}>
                {elio.map((p, i) => (
                  <Card
                    key={p.id}
                    title={p.name}
                    badge={PLAN_SUBTITLE_BY_SLUG[p.slug]}
                    highlight={elio.length > 2 && i === 1}
                    price={p.monthlyPrice > 0 ? money(p.monthlyPrice, p.currency) : "Sin costo"}
                    period={p.monthlyPrice > 0 ? "/ mes" : undefined}
                    lines={buildPlanFeatureLines(p)}
                    cta="Probar Elio"
                    href="/registro"
                  />
                ))}
              </div>
            )}
          </>
        )}

        {tab === "nodo" && (
          <>
            <p className="mx-auto max-w-2xl text-center text-sm text-slate-600">
              Nodo es un producto aparte, para gestionar y hacer seguimiento de los leads que Elio identifica. Se contrata de forma independiente.
            </p>
            {nodo.length === 0 ? (
              <div className="mx-auto mt-8 max-w-md rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                Consultanos por Nodo y te pasamos las opciones.
                <a href={CONSULT} className="mt-4 block font-semibold text-slate-900 underline">Consultar</a>
              </div>
            ) : (
              <div className={`mt-8 grid gap-5 ${nodo.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-md"}`}>
                {nodo.map((p) => (
                  <Card
                    key={p.id}
                    title={`Nodo · ${p.name}`}
                    price={p.monthlyPrice ? money(p.monthlyPrice, p.currency) : p.yearlyPrice ? money(p.yearlyPrice, p.currency) : "Consultar"}
                    period={p.monthlyPrice ? "/ mes" : p.yearlyPrice ? "/ año" : undefined}
                    alt={p.monthlyPrice && p.yearlyPrice ? `o ${money(p.yearlyPrice, p.currency)} por año` : undefined}
                    lines={nodoLines(p)}
                    cta={nodoUrl ? "Ir a Nodo" : "Consultar por Nodo"}
                    href={nodoHref}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {tab === "combo" && (
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 rounded-3xl bg-[#101827] p-7 text-white ring-1 ring-[#43D5BF]/40 sm:p-10 md:grid-cols-[1.1fr_1fr]">
              <div>
                <p className="inline-flex items-center gap-2 text-lg font-semibold">
                  <Image src="/brand/elio-mark.svg" alt="" width={26} height={26} className="size-[26px]" />
                  Elio <span className="text-white/40">+</span>
                  <Image src="/brand/nodo-mark.svg" alt="" width={26} height={26} className="size-[26px]" />
                  Nodo
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-balance text-white">Todo tu proceso comercial, de la primera consulta al cierre.</h3>
                <p className="mt-3 text-white/70">
                  Elio atiende y califica. Nodo organiza y permite continuar el seguimiento. La información comercial fluye entre ambos cuando la integración está configurada.
                </p>
              </div>
              <ul className="space-y-3 self-center text-[15px] text-white/80">
                {[
                  "Contratás cada producto por separado",
                  "Los leads calificados de Elio pueden enviarse a Nodo",
                  `Si contratás ambos, el combo tiene ${comboDiscountPct}% de descuento sobre la suma de los dos planes`,
                  "Precio según el plan de Elio y de Nodo que elijas",
                ].map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-[#43D5BF]" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            {packs.length > 0 && (
              <div className={`mt-6 grid gap-5 ${packs.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-md"}`}>
                {packs.map((p) => (
                  <Card
                    key={p.id}
                    title={p.name}
                    badge="Pack"
                    price={p.monthlyPrice ? money(p.monthlyPrice, p.currency) : "Consultar"}
                    period={p.monthlyPrice ? "/ mes" : undefined}
                    lines={["Incluye Elio y Nodo", ...nodoLines(p)]}
                    cta="Consultar"
                    href={CONSULT}
                  />
                ))}
              </div>
            )}
            <div className="mt-8 text-center">
              <a
                href={CONSULT}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#43D5BF] px-7 text-sm font-semibold text-[#101827] transition hover:bg-[#5fe0cc]"
              >
                Consultar por Elio + Nodo <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
