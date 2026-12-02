"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarCheck2,
  Check,
  ChevronRight,
  HandHelping,
  MessageSquare,
  Send,
  Sparkles,
  Target,
  UserRound,
  Workflow,
} from "lucide-react";

// Landing de Elio by Kodexa — segunda iteración. Toda la información que se
// afirma existe hoy en el producto (ver docs/architecture/elio-diagnostico-y-plan.md).
// Las pantallas son composiciones ilustrativas con datos de ejemplo y están
// rotuladas "Demostración"; lo que todavía no existe se rotula "En desarrollo".

const MINT = "#43D5BF";

const rise = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function Kicker({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-[#43D5BF]" : "text-[#0d8b7b]"}`}>
      {children}
    </p>
  );
}

function Demo({ dark }: { dark?: boolean }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
        dark ? "bg-white/10 text-white/60" : "bg-slate-900/[0.06] text-slate-500"
      }`}
    >
      Demostración
    </span>
  );
}

function Bullets({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-7 space-y-3">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-3 text-[15px] ${dark ? "text-white/75" : "text-slate-600"}`}>
          <span
            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
              dark ? "bg-[#43D5BF]/15 text-[#43D5BF]" : "bg-[#43D5BF]/20 text-[#0d8b7b]"
            }`}
          >
            <Check className="size-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Bubble({ from, children, dark }: { from: "customer" | "elio"; children: React.ReactNode; dark?: boolean }) {
  const customer = from === "customer";
  return (
    <div className={`flex ${customer ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[84%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
          customer
            ? dark
              ? "rounded-bl-md bg-white/10 text-white"
              : "rounded-bl-md bg-white text-slate-800 shadow-sm ring-1 ring-slate-900/5"
            : "rounded-br-md bg-[#43D5BF] text-[#101827]"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Frame({ title, children, dark, tag = true }: { title: string; children: React.ReactNode; dark?: boolean; tag?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl ${
        dark
          ? "bg-[#202B3C] ring-1 ring-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]"
          : "bg-white ring-1 ring-slate-900/[0.07] shadow-[0_30px_70px_-30px_rgba(16,24,39,0.25)]"
      }`}
    >
      <div className={`flex items-center justify-between px-4 py-2.5 ${dark ? "border-b border-white/10" : "border-b border-slate-900/[0.06]"}`}>
        <div className="flex items-center gap-2">
          <span className="flex gap-1">
            <i className={`size-2 rounded-full ${dark ? "bg-white/20" : "bg-slate-300"}`} />
            <i className={`size-2 rounded-full ${dark ? "bg-white/20" : "bg-slate-300"}`} />
            <i className={`size-2 rounded-full ${dark ? "bg-white/20" : "bg-slate-300"}`} />
          </span>
          <span className={`text-xs font-medium ${dark ? "text-white/60" : "text-slate-500"}`}>{title}</span>
        </div>
        {tag && <Demo dark={dark} />}
      </div>
      {children}
    </div>
  );
}

/* ───────────────────────────── Hero ───────────────────────────── */

export function V2Hero() {
  return (
    <section className="relative overflow-hidden bg-[#101827] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full opacity-[0.16]"
        style={{ background: `radial-gradient(closest-side, ${MINT}, transparent)` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 70% 30%, #000 20%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 sm:pb-48 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8">
        <motion.div {...rise}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
            <span className="size-1.5 rounded-full bg-[#43D5BF]" />
            Elio by Kodexa · Commercial Assistant
          </span>
          <h1 className="mt-6 text-[2.6rem] text-white font-semibold leading-[1.04] tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]">
            Tu negocio, siempre <span className="text-[#43D5BF]">atendido.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 text-pretty">
            Un asistente que conoce tu empresa, conversa con tus clientes y transforma consultas en oportunidades.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/registro"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#43D5BF] px-6 text-sm font-semibold text-[#101827] transition hover:bg-[#5fe0cc]"
            >
              Empezar con Elio <ArrowRight className="size-4" />
            </Link>
            <a
              href="#ecosistema"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Ver cómo se conecta con Nodo
            </a>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6 text-sm">
            {[
              ["Atiende", "por WhatsApp"],
              ["Califica", "cada interesado"],
              ["Agenda", "con disponibilidad real"],
            ].map(([a, b]) => (
              <div key={a}>
                <dt className="font-semibold text-white">{a}</dt>
                <dd className="mt-0.5 text-white/55">{b}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Composición del producto */}
        <motion.div {...rise} transition={{ ...rise.transition, delay: 0.12 }} className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div className="relative">
            <Frame title="WhatsApp · Clínica Aurora" dark>
              <div className="space-y-2.5 p-4">
                <Bubble from="customer" dark>Hola, ¿tienen turno para una limpieza dental esta semana?</Bubble>
                <Bubble from="elio">¡Hola! Sí. Tengo jueves 10:30 o viernes 16:00. ¿Cuál te sirve?</Bubble>
                <Bubble from="customer" dark>El viernes. ¿Cuánto sale?</Bubble>
                <Bubble from="elio">La limpieza dental es $28.000 y dura 45 min. Te reservo el viernes 16:00.</Bubble>
              </div>
            </Frame>

            <motion.div
              {...rise}
              transition={{ ...rise.transition, delay: 0.35 }}
              className="mt-4 rounded-2xl bg-white p-4 text-slate-900 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)] sm:absolute sm:-bottom-40 sm:-left-10 sm:mt-0 sm:w-[300px]"
            >
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Contacto</p>
                <Demo />
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-[#101827] text-sm font-semibold text-[#43D5BF]">MP</span>
                <div>
                  <p className="text-sm font-semibold">María Pérez</p>
                  <p className="text-xs text-slate-500">+54 9 11 5555-0148</p>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-[#43D5BF]/15 p-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0d8b7b]">
                  <Target className="size-3.5" /> Oportunidad identificada
                </p>
                <p className="mt-1 text-[13px] text-slate-700">Quiere limpieza dental · viernes 16:00</p>
              </div>
            </motion.div>

            <motion.div
              {...rise}
              transition={{ ...rise.transition, delay: 0.5 }}
              className="mt-3 flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#101827]/90 px-3.5 py-2.5 backdrop-blur sm:absolute sm:-bottom-6 sm:-right-3 sm:mt-0"
            >
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#43D5BF] opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#43D5BF]" />
              </span>
              <span className="text-xs font-medium text-white/85">Atendida por Elio</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────── Atención por WhatsApp (claro) ───────────────────── */

export function V2Whatsapp() {
  return (
    <section id="producto" className="bg-[#F5F7FA] py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div {...rise} className="order-2 lg:order-1">
          <div className="relative mx-auto w-[290px]">
            <div className="rounded-[2.4rem] bg-[#101827] p-2.5 shadow-[0_40px_80px_-30px_rgba(16,24,39,0.55)]">
              <div className="overflow-hidden rounded-[1.9rem] bg-[#e9efe9]">
                <div className="flex items-center gap-2.5 bg-[#101827] px-4 py-3 text-white">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#43D5BF] text-xs font-bold text-[#101827]">A</span>
                  <div>
                    <p className="text-sm font-semibold leading-none">Clínica Aurora</p>
                    <p className="mt-1 text-[10px] text-white/60">en línea</p>
                  </div>
                </div>
                <div className="space-y-2 px-3 py-4">
                  <Bubble from="customer">Buenas noches, ¿atienden los sábados?</Bubble>
                  <Bubble from="elio">¡Buenas noches! Sí, los sábados de 9 a 13 hs.</Bubble>
                  <Bubble from="customer">¿Y aceptan obra social?</Bubble>
                  <Bubble from="elio">Trabajamos con las que figuran en nuestra web. Si me decís cuál tenés, te confirmo.</Bubble>
                  <div className="pt-1 text-center">
                    <Demo />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -left-28 top-28 hidden rounded-xl bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-lg ring-1 ring-slate-900/5 lg:block">
              Fuera de horario, igual responde
            </div>
          </div>
        </motion.div>

        <motion.div {...rise} className="order-1 lg:order-2">
          <Kicker>Atención por WhatsApp</Kicker>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-[#101827] sm:text-[2.6rem] sm:leading-[1.1]">
            Cada mensaje tiene respuesta, a cualquier hora.
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Elio responde en el WhatsApp de tu negocio con lo que sabe de tu empresa. Cuando algo necesita a una persona, te lo pasa.
          </p>
          <Bullets
            items={[
              "Conecta tu número escaneando un QR",
              "Responde dudas sobre servicios, precios y horarios",
              "Deriva a una persona cuando la consulta lo requiere",
            ]}
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── Conocimiento + respuestas basadas en info (oscuro) ───────────── */

export function V2Knowledge() {
  const rows = [
    ["Servicios y precios", "12 cargados"],
    ["Horarios", "Lun a sáb"],
    ["Preguntas frecuentes", "18 cargadas"],
    ["Documentos y memoria", "4 documentos"],
  ];
  return (
    <section className="bg-[#101827] py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:px-8">
        <motion.div {...rise}>
          <Kicker dark>Conocimiento del negocio</Kicker>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-[2.6rem] sm:leading-[1.1]">
            Responde con lo que vos le enseñaste.
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Cargás tus servicios, precios, horarios y preguntas frecuentes una vez. Elio responde con esa información y la puede probar antes de atender a un cliente.
          </p>
          <Bullets
            dark
            items={[
              "Una sola base de conocimiento para todas las conversaciones",
              "Probás a Elio en un simulador antes de salir",
              "Si no tiene la respuesta, no inventa: te avisa",
            ]}
          />
        </motion.div>

        <motion.div {...rise} className="grid gap-4 sm:grid-cols-2">
          <Frame title="Conocimiento" dark>
            <ul className="divide-y divide-white/[0.07] p-1.5">
              {rows.map(([a, b]) => (
                <li key={a} className="px-3 py-3 text-sm">
                  <span className="flex items-center gap-2 text-white/90">
                    <BookOpen className="size-3.5 shrink-0 text-[#43D5BF]" /> {a}
                  </span>
                  <span className="mt-0.5 block pl-[22px] text-xs text-white/45">{b}</span>
                </li>
              ))}
            </ul>
          </Frame>
          <div className="space-y-3 sm:pt-10">
            <div className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <p className="text-xs text-white/50">Cliente</p>
              <p className="mt-1 text-sm">¿Cuánto cuesta el blanqueamiento?</p>
            </div>
            <div className="rounded-2xl bg-[#43D5BF] p-4 text-[#101827]">
              <p className="text-xs font-semibold opacity-70">Elio</p>
              <p className="mt-1 text-sm font-medium">El blanqueamiento es $95.000 e incluye dos sesiones.</p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#101827]/10 px-2.5 py-1 text-[11px] font-semibold">
                <BadgeCheck className="size-3" /> Fuente: Servicios y precios
              </p>
            </div>
            <div className="text-right">
              <Demo dark />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── Leads + gestión de conversaciones (claro, bento) ───────────── */

export function V2Leads() {
  const inbox = [
    { n: "Lucía Gómez", m: "¿Pueden pasarme un presupuesto?", t: "hace 2 min", hot: true },
    { n: "Martín R.", m: "Gracias, quedó confirmado", t: "hace 18 min" },
    { n: "Sofía Peralta", m: "Quiero hablar con una persona", t: "hace 31 min", hot: true },
    { n: "Diego A.", m: "¿Tienen estacionamiento?", t: "hace 1 h" },
  ];
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...rise} className="mx-auto max-w-2xl text-center">
          <Kicker>Leads y conversaciones</Kicker>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-[#101827] sm:text-[2.6rem] sm:leading-[1.1]">
            Cada interesado, registrado y calificado.
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Elio identifica quién quiere comprar, qué necesita y qué conversaciones necesitan a una persona.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <motion.div {...rise} className="min-w-0 rounded-3xl bg-[#F5F7FA] p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#101827]">Bandeja de conversaciones</h3>
              <Demo />
            </div>
            <p className="mt-1 text-sm text-slate-500">Primero lo que necesita a una persona.</p>
            <div className="mt-5 space-y-2">
              {inbox.map((c) => (
                <div key={c.n} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-900/[0.05]">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#101827] text-xs font-semibold text-[#43D5BF]">
                    {c.n[0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">{c.n}</p>
                    <p className="truncate text-xs text-slate-500">{c.m}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="text-[11px] text-slate-400">{c.t}</span>
                    {c.hot && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                        <HandHelping className="size-3" /> Requiere persona
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...rise} transition={{ ...rise.transition, delay: 0.1 }} className="min-w-0 rounded-3xl bg-[#101827] p-5 text-white sm:p-7">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Lead calificado</h3>
              <Demo dark />
            </div>
            <div className="mt-5 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Lucía Gómez</p>
                <span className="rounded-full bg-[#43D5BF] px-2.5 py-0.5 text-[11px] font-semibold text-[#101827]">Calificado</span>
              </div>
              <p className="mt-3 text-sm text-white/80">
                <span className="text-white/45">Necesita: </span>presupuesto para 3 sesiones de blanqueamiento
              </p>
              <p className="mt-2 rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-white/60">
                Resumen: consultó precios, pidió presupuesto y dejó su WhatsApp.
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/50">
                <span className="flex items-center gap-1.5">
                  <MessageSquare className="size-3.5" /> Ver conversación
                </span>
                <span>Sitio web · WhatsApp</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3 text-xs text-white/60 ring-1 ring-white/10">
              <span>Estado en Nodo</span>
              <span className="font-medium text-white/80">Pendiente de envío</span>
            </div>
            <p className="mt-5 text-sm text-white/60">
              Los leads llegan de WhatsApp y del formulario de tu sitio. Podés calificarlos o descartarlos a mano.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Agenda y reservas (oscuro) ───────────────────────── */

export function V2Agenda() {
  const slots = [
    ["09:00", "Disponible", false],
    ["10:30", "Ana Ríos · Consulta", true],
    ["12:00", "Disponible", false],
    ["16:00", "María Pérez · Limpieza", true],
  ] as const;
  return (
    <section className="bg-[#202B3C] py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:px-8">
        <motion.div {...rise}>
          <Frame title="Agenda · viernes" dark>
            <div className="grid sm:grid-cols-[1.2fr_1fr]">
              <ul className="space-y-2 p-4">
                {slots.map(([time, label, taken]) => (
                  <li
                    key={time}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm ${
                      taken ? "bg-[#43D5BF] text-[#101827]" : "border border-dashed border-white/15 text-white/50"
                    }`}
                  >
                    <span className="w-11 font-semibold tabular-nums">{time}</span>
                    <span className="truncate">{label}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-white/10 p-4 sm:border-l sm:border-t-0">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#43D5BF]">
                  <CalendarCheck2 className="size-3.5" /> Reserva confirmada
                </p>
                <p className="mt-3 text-sm font-semibold">María Pérez</p>
                <p className="text-xs text-white/55">Limpieza dental · 45 min</p>
                <p className="mt-3 rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-white/60">
                  Elio ofreció solo horarios libres de tu agenda.
                </p>
              </div>
            </div>
          </Frame>
        </motion.div>

        <motion.div {...rise}>
          <Kicker dark>Agenda y reservas</Kicker>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-[2.6rem] sm:leading-[1.1]">
            Reservas que se organizan solas.
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Elio ofrece los horarios que realmente tenés libres y confirma la reserva en la conversación. Sin vueltas ni dobles turnos.
          </p>
          <Bullets
            dark
            items={["Disponibilidad real según tus horarios", "Reprogramaciones y cancelaciones ordenadas", "Reserva online simple también desde tu web"]}
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────── Integración en sitios web (claro) ───────────────── */

export function V2Web() {
  return (
    <section className="bg-[#F5F7FA] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...rise} className="mx-auto max-w-3xl text-center">
          <Kicker>Elio en tu sitio web</Kicker>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-[#101827] sm:text-[2.6rem] sm:leading-[1.1]">
            Acompaña a cada visitante y convierte consultas en oportunidades.
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            En un sitio institucional o comercial desarrollado por Kodexa, Elio recibe al visitante, responde sobre tu empresa y registra a quien está interesado.
          </p>
        </motion.div>

        <motion.div {...rise} className="relative mx-auto mt-14 max-w-4xl">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_-35px_rgba(16,24,39,0.35)] ring-1 ring-slate-900/[0.07]">
            <div className="flex items-center gap-3 border-b border-slate-900/[0.06] px-4 py-2.5">
              <span className="flex gap-1">
                <i className="size-2 rounded-full bg-slate-300" />
                <i className="size-2 rounded-full bg-slate-300" />
                <i className="size-2 rounded-full bg-slate-300" />
              </span>
              <span className="flex-1 rounded-md bg-slate-100 px-3 py-1 text-center text-[11px] text-slate-400">tuempresa.com.ar</span>
              <Demo />
            </div>
            <div className="relative grid min-h-[420px] gap-0 sm:grid-cols-[1.1fr_1fr]">
              <div className="p-7 sm:p-10">
                <div className="h-2.5 w-20 rounded-full bg-slate-200" />
                <p className="mt-8 text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl">Soluciones a medida para tu empresa</p>
                <div className="mt-4 space-y-2">
                  <div className="h-2 w-full rounded-full bg-slate-100" />
                  <div className="h-2 w-5/6 rounded-full bg-slate-100" />
                  <div className="h-2 w-2/3 rounded-full bg-slate-100" />
                </div>
                <div className="mt-7 h-9 w-32 rounded-lg bg-[#315FE8]" />
              </div>
              <div className="relative flex items-end justify-center bg-gradient-to-b from-slate-50 to-slate-100 p-4 sm:justify-end sm:p-6">
                <div className="w-full max-w-[300px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-15px_rgba(16,24,39,0.35)] ring-1 ring-slate-900/[0.08]">
                  <div className="flex items-center gap-2.5 bg-[#101827] px-4 py-3 text-white">
                    <Image src="/brand/elio-mark.svg" alt="" width={24} height={24} className="size-6" />
                    <div>
                      <p className="text-sm font-semibold leading-none">Elio</p>
                      <p className="mt-1 text-[10px] text-white/60">Asistente de tu empresa</p>
                    </div>
                  </div>
                  <div className="space-y-2 bg-slate-50 p-3.5">
                    <Bubble from="customer">¿Hacen desarrollos a medida?</Bubble>
                    <Bubble from="elio">Sí. ¿Me dejás tu nombre y un teléfono para que te contacten?</Bubble>
                    <div className="flex items-center gap-1.5 rounded-lg bg-[#43D5BF]/20 px-3 py-2 text-[11px] font-semibold text-[#0d8b7b]">
                      <Target className="size-3.5" /> Oportunidad identificada
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border-t border-slate-100 px-3.5 py-2.5 text-xs text-slate-400">
                    <span className="flex-1">Escribí tu mensaje…</span>
                    <Send className="size-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            ["Sitios creados con Elio", "El asistente de turnos con IA ya funciona en tu página pública de reservas.", "Disponible"],
            ["Widget para sitios Kodexa", "Elio embebido en la web institucional o comercial que desarrollamos.", "En desarrollo"],
            ["Una sola base de conocimiento", "Lo que Elio sabe para WhatsApp es lo que sabrá en tu web.", "Misma configuración"],
          ].map(([t, d, tag]) => (
            <div key={t} className="rounded-2xl bg-white p-5 ring-1 ring-slate-900/[0.06]">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  tag === "En desarrollo" ? "bg-amber-100 text-amber-700" : "bg-[#43D5BF]/20 text-[#0d8b7b]"
                }`}
              >
                {tag}
              </span>
              <p className="mt-3 text-sm font-semibold text-slate-900">{t}</p>
              <p className="mt-1 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Ecosistema Elio + Nodo (oscuro) ───────────────────── */

function ProductPill({ kind }: { kind: "elio" | "nodo" }) {
  return kind === "elio" ? (
    <span className="inline-flex items-center gap-2">
      <Image src="/brand/elio-mark.svg" alt="" width={28} height={28} className="size-7" />
      <span className="text-lg font-semibold">Elio</span>
    </span>
  ) : (
    <span className="inline-flex items-center gap-2">
      <Image src="/brand/nodo-mark.svg" alt="" width={28} height={28} className="size-7" />
      <span className="text-lg font-semibold">Nodo</span>
    </span>
  );
}

export function V2Ecosystem() {
  const flow = [
    { icon: UserRound, t: "Visitante", d: "Escribe por WhatsApp o desde tu web" },
    { icon: Sparkles, t: "Elio", d: "Conversa, entiende y califica", accent: true },
    { icon: Target, t: "Lead calificado", d: "Con necesidad y resumen" },
    { icon: Workflow, t: "Nodo CRM", d: "Organiza contactos y oportunidades", nodo: true },
    { icon: ChevronRight, t: "Seguimiento comercial", d: "Tu equipo continúa la venta", last: true },
  ];
  return (
    <section id="ecosistema" className="relative overflow-hidden bg-[#101827] py-20 text-white sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.10]"
        style={{ background: `radial-gradient(closest-side, ${MINT}, transparent)` }}
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...rise} className="mx-auto max-w-3xl text-center">
          <Kicker dark>Ecosistema Kodexa</Kicker>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-[2.8rem] sm:leading-[1.08]">
            Elio atiende. Nodo organiza.
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Son dos productos independientes. Cada uno se contrata por separado y, cuando la integración está configurada, la información comercial fluye entre ambos.
          </p>
        </motion.div>

        <motion.ol {...rise} className="mt-14 grid gap-3 lg:grid-cols-5 lg:gap-0">
          {flow.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.t} className="relative lg:px-2">
                <div
                  className={`h-full rounded-2xl p-5 ring-1 ${
                    s.accent
                      ? "bg-[#43D5BF] text-[#101827] ring-[#43D5BF]"
                      : s.nodo
                        ? "bg-[#315FE8] text-white ring-[#315FE8]"
                        : "bg-white/[0.05] ring-white/10"
                  }`}
                >
                  <Icon className={`size-5 ${s.accent ? "" : s.nodo ? "" : "text-[#43D5BF]"}`} />
                  <p className="mt-4 text-[15px] font-semibold">{s.t}</p>
                  <p className={`mt-1 text-[13px] leading-snug ${s.accent ? "text-[#101827]/75" : s.nodo ? "text-white/80" : "text-white/55"}`}>{s.d}</p>
                </div>
                {i < flow.length - 1 && (
                  <ArrowRight className="mx-auto my-1.5 size-4 rotate-90 text-white/30 lg:absolute lg:-right-2.5 lg:top-1/2 lg:z-10 lg:my-0 lg:-translate-y-1/2 lg:rotate-0" />
                )}
              </li>
            );
          })}
        </motion.ol>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <motion.div {...rise} className="rounded-3xl bg-white/[0.05] p-7 ring-1 ring-white/10">
            <ProductPill kind="elio" />
            <p className="mt-1 text-sm text-white/50">Commercial Assistant</p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-white/80">
              {["Atiende por WhatsApp y responde con tu información", "Entiende qué necesita cada persona", "Califica el interés y agenda reservas"].map((x) => (
                <li key={x} className="flex gap-2.5">
                  <Check className="mt-1 size-4 shrink-0 text-[#43D5BF]" /> {x}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div {...rise} transition={{ ...rise.transition, delay: 0.1 }} className="rounded-3xl bg-white/[0.05] p-7 ring-1 ring-white/10">
            <ProductPill kind="nodo" />
            <p className="mt-1 text-sm text-white/50">CRM de Kodexa</p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-white/80">
              {["Organiza contactos, empresas y oportunidades", "Pipeline y tareas para tu equipo", "Seguimiento comercial hasta el cierre"].map((x) => (
                <li key={x} className="flex gap-2.5">
                  <Check className="mt-1 size-4 shrink-0 text-[#6f92ff]" /> {x}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <p className="mt-6 text-center text-xs text-white/40">
          Sin Nodo, Elio funciona igual. La conexión con Nodo es opcional y se configura desde Integraciones.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────────── CTA final ───────────────────────────── */

export function V2Cta() {
  return (
    <section className="bg-[#F5F7FA] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <motion.div
        {...rise}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#101827] px-6 py-16 text-center text-white sm:px-14 sm:py-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-1/2 size-[520px] -translate-x-1/2 rounded-full opacity-[0.18]"
          style={{ background: `radial-gradient(closest-side, ${MINT}, transparent)` }}
        />
        <div className="relative">
          <Image src="/brand/elio-mark.svg" alt="" width={44} height={44} className="mx-auto size-11" />
          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl">Tu negocio puede atender mejor.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">Empezá con Elio y conectá tu gestión comercial con Nodo.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/registro"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#43D5BF] px-7 text-sm font-semibold text-[#101827] transition hover:bg-[#5fe0cc]"
            >
              Conocer Elio <ArrowRight className="size-4" />
            </Link>
            <a
              href="mailto:contacto@kodexa.ar?subject=Consulta%20por%20el%20ecosistema%20Kodexa"
              className="inline-flex h-12 items-center rounded-xl border border-white/20 px-7 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Consultar por el ecosistema Kodexa
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
