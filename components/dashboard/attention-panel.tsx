"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, HandHelping, MessageSquare, Target } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { useWhatsApp } from "@/lib/whatsapp-store";
import type { Inquiry } from "@/lib/types";

// Qué requiere atención ahora: conversaciones que esperan a una persona y
// leads nuevos. Solo datos reales (conversaciones de WhatsApp y consultas);
// sin estadísticas decorativas.
export function AttentionPanel() {
  const { state: whatsapp, loading } = useWhatsApp();
  const [inquiries, setInquiries] = React.useState<Inquiry[] | null>(null);

  React.useEffect(() => {
    let alive = true;
    fetch("/api/business/inquiries")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { inquiries: Inquiry[] }) => alive && setInquiries(d.inquiries))
      .catch(() => alive && setInquiries([]));
    return () => {
      alive = false;
    };
  }, []);

  const needHuman = whatsapp.conversations.filter(
    (c) => c.status === "open" && (c.manualMode || c.labels.includes("human_required"))
  );
  const unread = whatsapp.conversations.filter((c) => c.unreadCount > 0).length;
  const newLeads = (inquiries ?? []).filter((i) => i.status === "NEW");
  const recent = (inquiries ?? []).slice(0, 4);

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Requiere atención</h2>
          <Link href="/dashboard/whatsapp/conversaciones" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
            Conversaciones <ArrowRight className="size-3" />
          </Link>
        </div>
        {loading ? (
          <div className="mt-4 space-y-2">
            <Skeleton className="h-12 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
          </div>
        ) : (
          <ul className="mt-4 space-y-2">
            <li className="flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3">
              <HandHelping className="size-4 text-amber-600" />
              <span className="flex-1 text-sm">Esperan a una persona</span>
              <span className="text-sm font-semibold tabular-nums">{needHuman.length}</span>
            </li>
            <li className="flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3">
              <MessageSquare className="size-4 text-muted-foreground" />
              <span className="flex-1 text-sm">Con mensajes sin leer</span>
              <span className="text-sm font-semibold tabular-nums">{unread}</span>
            </li>
            <li className="flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3">
              <Target className="size-4 text-muted-foreground" />
              <span className="flex-1 text-sm">Leads nuevos</span>
              <span className="text-sm font-semibold tabular-nums">{inquiries === null ? "…" : newLeads.length}</span>
            </li>
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Leads recientes</h2>
          <Link href="/dashboard/consultas" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
            Ver todos <ArrowRight className="size-3" />
          </Link>
        </div>
        {inquiries === null ? (
          <div className="mt-4 space-y-2">
            <Skeleton className="h-12 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
          </div>
        ) : recent.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">Todavía no hay leads. Cuando Elio identifique un interesado, aparece acá.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border">
            {recent.map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{i.customerName}</p>
                  <p className="truncate text-xs text-muted-foreground">{i.need || i.message}</p>
                </div>
                {i.qualificationStatus === "qualified" && (
                  <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">Calificado</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
