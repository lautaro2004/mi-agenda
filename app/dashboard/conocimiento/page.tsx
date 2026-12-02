"use client";

import Link from "next/link";
import {
  Brain,
  CalendarClock,
  CheckCircle2,
  CircleDashed,
  FlaskConical,
  GraduationCap,
  ListChecks,
  MessageCircleQuestion,
  Store,
  UserCog,
  type LucideIcon,
} from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useOnboarding } from "@/lib/onboarding-store";

interface Area {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  // undefined = no se puede medir desde acá (se muestra solo el acceso).
  status?: { done: boolean; label: string };
}

// El conocimiento de Elio es todo lo que sabe del negocio. Esta página lo
// junta en un solo lugar y muestra qué está cargado; no duplica los editores,
// cada tarjeta lleva al editor existente.
export default function ConocimientoPage() {
  const { state, hydrated } = useOnboarding();
  const { business, services, faqs, schedule } = state;

  if (!hydrated) {
    return (
      <div>
        <PageHeader title="Conocimiento del negocio" description="Lo que Elio sabe para atender por vos." />
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const days = schedule.filter((d) => d.enabled).length;

  const base: Area[] = [
    {
      href: "/dashboard/negocio",
      title: "Datos de la empresa",
      description: "Nombre, rubro, dirección y datos de contacto.",
      icon: Store,
      status: business.name && business.category ? { done: true, label: business.name } : { done: false, label: "Falta completar" },
    },
    {
      href: "/dashboard/servicios",
      title: "Servicios y precios",
      description: "Qué ofrecés, cuánto dura y cuánto cuesta.",
      icon: ListChecks,
      status: { done: services.length > 0, label: services.length > 0 ? `${services.length} cargados` : "Ninguno todavía" },
    },
    {
      href: "/dashboard/horarios",
      title: "Horarios",
      description: "Cuándo atendés. Elio los usa para ofrecer turnos.",
      icon: CalendarClock,
      status: { done: days > 0, label: days > 0 ? `${days} de 7 días activos` : "Sin horarios" },
    },
    {
      href: "/dashboard/preguntas-frecuentes",
      title: "Preguntas frecuentes",
      description: "Respuestas a lo que más te preguntan.",
      icon: MessageCircleQuestion,
      status: { done: faqs.length > 0, label: faqs.length > 0 ? `${faqs.length} cargadas` : "Ninguna todavía" },
    },
    {
      href: "/dashboard/ai-studio/memory",
      title: "Documentos y memoria",
      description: "Información extra: políticas, catálogos, aclaraciones.",
      icon: Brain,
    },
    {
      href: "/dashboard/ai-studio/employee",
      title: "Instrucciones de atención",
      description: "Tono, límites y cuándo derivar a una persona.",
      icon: UserCog,
    },
  ];

  const loaded = base.filter((a) => a.status?.done).length;
  const measurable = base.filter((a) => a.status).length;

  return (
    <div>
      <PageHeader
        title="Conocimiento del negocio"
        description="Todo lo que Elio sabe para responder, calificar interesados y agendar. Cuanto más completo, mejores respuestas."
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">
            {loaded} de {measurable}
          </span>{" "}
          áreas básicas cargadas.
        </p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" render={<Link href="/dashboard/ai-studio/training" />} nativeButton={false}>
            <GraduationCap className="size-4" data-icon="inline-start" />
            Entrenar a Elio
          </Button>
          <Button size="sm" render={<Link href="/dashboard/ai-studio/simulator" />} nativeButton={false}>
            <FlaskConical className="size-4" data-icon="inline-start" />
            Probar a Elio
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {base.map((area) => {
          const Icon = area.icon;
          return (
            <Link
              key={area.href}
              href={area.href}
              className="group rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/40"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4" />
                </span>
                {area.status && (
                  <span
                    className={
                      area.status.done
                        ? "inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground"
                        : "inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                    }
                  >
                    {area.status.done ? <CheckCircle2 className="size-3" /> : <CircleDashed className="size-3" />}
                    {area.status.label}
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-sm font-semibold">{area.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{area.description}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
