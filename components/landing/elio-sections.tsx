"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  Check,
  ClipboardList,
  Clock,
  Globe,
  HandHelping,
  MessageCircle,
  Search,
  Target,
  UserRound,
  Workflow,
} from "lucide-react";

import { Button } from "@/components/ui/button";

// Landing de Elio by Kodexa. Todo lo que afirma existe hoy en el producto
// (ver docs/architecture/elio-diagnostico-y-plan.md); lo que está en
// desarrollo se rotula como tal. Las conversaciones de las vistas son
// demostraciones ilustrativas y están identificadas como tal.

const fade = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

function SectionHead({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <motion.div {...fade} className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{kicker}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-muted-foreground">{text}</p>}
    </motion.div>
  );
}

function DemoTag({ dark }: { dark?: boolean }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
        dark ? "bg-white/10 text-white/70" : "bg-muted text-muted-foreground"
      }`}
    >
      Demostración
    </span>
  );
}

function Bubble({ from, children }: { from: "customer" | "elio"; children: React.ReactNode }) {
  return (
    <div className={`flex ${from === "customer" ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-sm ${
          from === "customer" ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* 1 · Hero ------------------------------------------------------------- */
export function ElioHero() {
  return (
    <section className="relative overflow-hidden bg-[#101827] px-4 pt-20 pb-20 text-white sm:px-6 sm:pt-28 sm:pb-28 lg:px-8">
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-[#43D5BF]/10 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/70"
          >
            <span className="size-1.5 rounded-full bg-[#43D5BF]" />
            Elio by Kodexa · Commercial Assistant
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 text-4xl font-semibold tracking-tight text-balance !text-white sm:text-5xl md:text-6xl"
          >
            Tu negocio,
            <br />
            siempre <span className="text-[#43D5BF]">atendido.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 max-w-xl text-base text-white/70 sm:text-lg"
          >
            Elio es un asistente comercial inteligente que conoce tu negocio, atiende a tus clientes, responde consultas,
            identifica oportunidades y ayuda a gestionar reuniones y reservas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <Button
              size="lg"
              className="h-11 bg-[#43D5BF] px-6 text-base text-[#101827] hover:bg-[#5be0cc]"
              render={<Link href="/registro" />}
              nativeButton={false}
            >
              Probar Elio gratis
              <ArrowRight className="ml-1 size-4" data-icon="inline-end" />
            </Button>
            <a href="#como-funciona" className="text-sm font-medium text-white/70 transition-colors hover:text-white">
              Ver cómo funciona
            </a>
          </motion.div>
        </div>

        {/* Vista de producto: bandeja + datos que reúne Elio */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white text-[#101827] shadow-2xl shadow-black/30"
        >
          <div className="flex items-center justify-between border-b border-[#e1e6ee] bg-[#f5f7fa] px-4 py-2.5">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#667488]">
              <MessageCircle className="size-3.5" /> Conversaciones
            </span>
            <DemoTag />
          </div>
          <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
            <div className="hidden border-r border-[#e1e6ee] p-3 sm:block">
              {[
                ["Martina R.", "¿Tienen turno el jueves?", true],
                ["Diego P.", "Quiero un presupuesto", false],
                ["Lucía G.", "Gracias, confirmado", false],
              ].map(([n, m, on]) => (
                <div key={String(n)} className={`rounded-lg px-3 py-2 ${on ? "bg-[#e3f8f4]" : ""}`}>
                  <p className="text-xs font-semibold">{n}</p>
                  <p className="truncate text-[11px] text-[#667488]">{m}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2.5 p-4">
              <Bubble from="customer">Hola, ¿tienen turno el jueves por la tarde?</Bubble>
              <Bubble from="elio">Sí. El jueves tengo 16:00 y 17:30. ¿Cuál te queda mejor?</Bubble>
              <div className="mt-1 rounded-xl border border-[#e1e6ee] bg-[#f5f7fa] p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#667488]">Elio registró</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["Necesidad: turno", "Día: jueves", "Franja: tarde"].map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium ring-1 ring-[#e1e6ee]">
                      <Check className="size-3 text-[#0d8b7b]" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* 2 · Qué es ----------------------------------------------------------- */
export function ElioExplain() {
  const items = [
    { icon: BookOpen, title: "Conoce tu empresa", text: "Aprende de tus servicios, precios, horarios y preguntas frecuentes. No improvisa: responde con tu información." },
    { icon: MessageCircle, title: "Conversa con tus clientes", text: "Atiende por WhatsApp y entiende lo que cada persona necesita, con el tono que vos definís." },
    { icon: HandHelping, title: "Sabe cuándo pasarte la posta", text: "Cuando una consulta necesita a una persona, te avisa y deja la conversación lista para que la tomes." },
  ];
  return (
    <section id="producto" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          kicker="Qué es Elio"
          title="Un asistente que conoce tu empresa y conversa con tus clientes"
          text="Cada consulta que llega a tu negocio recibe una respuesta, y cada oportunidad queda registrada."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.div key={it.title} {...fade} transition={{ duration: 0.45, delay: i * 0.06 }} className="rounded-2xl border border-border bg-card p-6">
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <it.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3 · Cómo funciona ---------------------------------------------------- */
export function ElioHowItWorks() {
  const steps = [
    { icon: MessageCircle, title: "Recibe consultas", text: "Un cliente escribe a tu WhatsApp o pide un turno desde tu página de reservas." },
    { icon: Search, title: "Entiende la necesidad", text: "Identifica qué busca y recopila los datos que hacen falta, conversando." },
    { icon: BookOpen, title: "Responde con tu información", text: "Contesta con tus servicios, precios y horarios reales. Si no sabe, no inventa: te deriva." },
    { icon: Target, title: "Califica la oportunidad", text: "Registra el interesado con su necesidad y su calificación, listo para el seguimiento." },
  ];
  return (
    <section id="como-funciona" className="border-y border-border bg-card px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Cómo funciona" title="De la consulta a la oportunidad, sin que tengas que estar" />
        <ol className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li key={s.title} {...fade} transition={{ duration: 0.45, delay: i * 0.07 }} className="relative rounded-2xl bg-background p-5">
              <span className="text-xs font-semibold tabular-nums text-muted-foreground">0{i + 1}</span>
              <span className="mt-3 flex size-9 items-center justify-center rounded-lg bg-[#101827] text-[#43D5BF]">
                <s.icon className="size-4.5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 4 · WhatsApp --------------------------------------------------------- */
export function ElioWhatsapp() {
  return (
    <section id="demo" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div {...fade}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Atención por WhatsApp</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Atiende en tu WhatsApp, a cualquier hora</h2>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {[
              "Se conecta a tu número de WhatsApp escaneando un código QR.",
              "Responde con la información de tu empresa, en tu tono.",
              "Si una conversación necesita a una persona, pasa a modo manual y te avisa.",
              "Podés tomar cualquier conversación y responder vos.",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...fade} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">WhatsApp</span>
            <DemoTag />
          </div>
          <div className="flex flex-col gap-2.5">
            <Bubble from="customer">Hola! ¿Hacen limpieza facial? ¿Cuánto sale?</Bubble>
            <Bubble from="elio">¡Hola! Sí, la limpieza facial dura 60 min y sale $28.000. ¿Querés que te busque un turno?</Bubble>
            <Bubble from="customer">Dale, el sábado a la mañana</Bubble>
            <Bubble from="elio">El sábado tengo 10:00 y 11:30. ¿Cuál preferís?</Bubble>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* 5 · Conocimiento ----------------------------------------------------- */
export function ElioKnowledge() {
  const rows = [
    "Datos de la empresa",
    "Servicios y precios",
    "Horarios y disponibilidad",
    "Preguntas frecuentes",
    "Documentos (PDF y Word)",
    "Instrucciones de atención",
  ];
  return (
    <section className="border-y border-border bg-card px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div {...fade} className="order-2 rounded-2xl border border-border bg-background p-5 lg:order-1">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Conocimiento del negocio</span>
            <DemoTag />
          </div>
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {rows.map((r) => (
              <li key={r} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="font-medium">{r}</span>
                <span className="inline-flex items-center gap-1 text-xs text-[#0d8b7b]">
                  <Check className="size-3.5" /> Elio lo usa
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...fade} className="order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Conocimiento empresarial</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Elio responde con lo que vos le enseñaste</h2>
          <p className="mt-4 text-muted-foreground">
            Cargás tu información o se la contás conversando: Elio te propone los cambios y vos los confirmás antes de que se
            apliquen. También podés probarlo en un simulador antes de que hable con clientes reales.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* 6 · Leads ------------------------------------------------------------ */
export function ElioLeads() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div {...fade}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Calificación y gestión de leads</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Cada interesado, registrado y calificado</h2>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {[
              "Registra nombre, contacto y canal de origen.",
              "Resume en una línea qué necesita y guarda el contexto de la conversación.",
              "Califica la oportunidad: las consultas que no corresponden quedan aparte.",
              "Podés ver el estado de seguimiento y volver al historial cuando quieras.",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...fade} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Leads</span>
            <DemoTag />
          </div>
          <div className="space-y-3">
            {[
              { n: "Diego Pérez", need: "Presupuesto para renovar la web del local", ch: "WhatsApp", q: "Calificado" },
              { n: "Sofía Ledesma", need: "Consulta por turno de coloración", ch: "Formulario web", q: "En análisis" },
            ].map((l) => (
              <div key={l.n} className="rounded-xl border border-border bg-background p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">{l.n}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{l.need}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground">{l.q}</span>
                </div>
                <p className="mt-3 text-[11px] text-muted-foreground">Origen: {l.ch}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* 7 · Agenda y reservas ------------------------------------------------ */
export function ElioAgenda() {
  const items = [
    { icon: Clock, title: "Disponibilidad real", text: "Calculada con tus horarios, cortes y turnos ya tomados." },
    { icon: CalendarCheck2, title: "Reserva de servicios", text: "Elio ofrece horarios y confirma el turno dentro de la conversación." },
    { icon: Globe, title: "Página pública de reservas", text: "Tus clientes reservan online, sin pasar por WhatsApp." },
    { icon: ClipboardList, title: "Confirmaciones y gestión", text: "Reprogramá, cancelá, pedí seña y revisá comprobantes desde un solo lugar." },
  ];
  return (
    <section className="border-y border-border bg-card px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Agenda y reservas" title="Reservas que se organizan solas" text="Para barberías, peluquerías, centros de estética, profesionales con turnos y negocios que necesitan gestionar reservas." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div key={it.title} {...fade} transition={{ duration: 0.45, delay: i * 0.06 }} className="rounded-2xl bg-background p-5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <it.icon className="size-4.5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold">{it.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 8 · Sitios web de Kodexa -------------------------------------------- */
export function ElioWebIntegration() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <motion.div {...fade} className="mx-auto max-w-6xl rounded-3xl border border-border bg-card p-8 sm:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
              <Clock className="size-3.5" /> En desarrollo
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Elio dentro de la web de tu empresa</h2>
            <p className="mt-4 text-muted-foreground">
              Para sitios institucionales, landing pages y plataformas desarrolladas por Kodexa, estamos preparando un widget de
              conversación que usa el conocimiento de tu negocio, captura leads y puede derivar a WhatsApp. Si tu empresa necesita
              una web, Kodexa la diseña y la desarrolla a medida.
            </p>
            <div className="mt-6">
              <Button variant="outline" render={<a href="https://kodexa.ar" target="_blank" rel="noreferrer" />} nativeButton={false}>
                Conocer los servicios de Kodexa
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <div className="flex items-center gap-1.5 border-b border-border pb-3">
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
              <span className="ml-3 rounded-md bg-muted px-3 py-0.5 text-[11px] text-muted-foreground">tuempresa.com</span>
            </div>
            <div className="relative h-40">
              <div className="mt-4 h-3 w-2/3 rounded bg-muted" />
              <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
              <div className="absolute bottom-0 right-0 flex w-44 items-center gap-2 rounded-xl bg-[#101827] p-3 text-white shadow-lg">
                <span className="flex size-7 items-center justify-center rounded-full bg-[#43D5BF] text-[#101827]">
                  <MessageCircle className="size-3.5" />
                </span>
                <span className="text-[11px] leading-tight">Hola, soy Elio. ¿En qué te ayudo?</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* 9 · Nodo CRM --------------------------------------------------------- */
export function ElioNodo() {
  const flow = [
    { icon: MessageCircle, label: "Elio atiende", sub: "Conversa y entiende" },
    { icon: Target, label: "Elio califica", sub: "Registra la oportunidad" },
    { icon: Workflow, label: "Nodo gestiona", sub: "Seguimiento comercial" },
  ];
  return (
    <section className="bg-[#101827] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#43D5BF]">Integración con Nodo CRM</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance !text-white sm:text-4xl">Elio conversa. Nodo organiza.</h2>
          <p className="mt-4 text-white/70">
            Si tu empresa usa Nodo, los interesados calificados por Elio se envían a Nodo, que crea o actualiza el contacto y
            registra la oportunidad para que tu equipo continúe desde ahí. Es opcional: cada producto funciona por separado.
          </p>
        </motion.div>
        <div className="mt-12 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {flow.map((f, i) => (
            <div key={f.label} className="contents">
              <motion.div {...fade} transition={{ duration: 0.45, delay: i * 0.08 }} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center">
                <span className="mx-auto flex size-10 items-center justify-center rounded-lg bg-[#43D5BF]/15 text-[#43D5BF]">
                  <f.icon className="size-5" />
                </span>
                <p className="mt-3 text-sm font-semibold">{f.label}</p>
                <p className="mt-1 text-xs text-white/60">{f.sub}</p>
              </motion.div>
              {i < flow.length - 1 && <ArrowRight className="mx-auto hidden size-5 text-white/30 md:block" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 10 · Casos de uso ---------------------------------------------------- */
export function ElioUseCases() {
  const cases = [
    { icon: UserRound, title: "Barberías y peluquerías", text: "Turnos por WhatsApp, precios al instante y agenda sin llamadas." },
    { icon: HandHelping, title: "Centros de estética y bienestar", text: "Consultas por tratamientos, reservas y seña con comprobante." },
    { icon: ClipboardList, title: "Profesionales con turnos", text: "Disponibilidad real y reprogramaciones ordenadas." },
    { icon: Target, title: "Negocios de servicios", text: "Califica consultas, agenda reuniones y deja cada oportunidad lista para seguimiento." },
  ];
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Casos de uso" title="Para negocios que viven de atender bien" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((c, i) => (
            <motion.div key={c.title} {...fade} transition={{ duration: 0.45, delay: i * 0.06 }} className="rounded-2xl border border-border bg-card p-5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <c.icon className="size-4.5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
